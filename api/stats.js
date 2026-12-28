// 통계용: '농촌진흥청'이 들어간 기사만 센다 (내 분야 검색어와 상관없이 모두 같은 기준)
// GET /api/stats
// - 네이버 검색은 지난 날짜별 기사 수를 따로 주지 않아서, 최신순으로 최대 1,000건(100건 × 10번)을 거슬러 받아 날짜별로 센다
// - 가장 오래된 날은 중간에 끊겼을 수 있어서 빼고, 그 다음 날부터를 '다 센 날'로 본다
// - 2027-01-25 16시부터는 네이버가 최신순을 없애고 검색어마다 200건만 줘서, 여러 검색어로 나눠 받아 날짜별로 쌓고 쌓인 것을 셈
//   한 번에 다 못 받으므로 기사 수가 전보다 적게 잡힐 수 있음. 이미 저장된 날의 수는 줄어들지 않게 함
// - 결과는 Vercel 캐시에 30분 보관
import { group, press } from "./news.js";
import { call, isNew, bySim, only, merge, mdKo, timeOf, storeDays, loadDays } from "./_naver.js";
import { supabase } from "./_supabase.js";

export const STAT_WORD = "농촌진흥청";
export const dayKey = (t) => new Date(t + 9 * 3600 * 1000).toISOString().slice(0, 10); // 한국 시간 기준 날짜

const search = (q, opt, { display, start }) => call(q, opt, { display, start, sort: "date" });
/* 통계 화면과 저장 둘 다 씀. full: 예약 실행 때 검색어를 더 넓혀서 받음 */
export async function collect(opt, { full = false } = {}) {
  if (!isNew()) {
    try { return await collectDate(opt); } catch (e) { if (!e.spec || !isNew()) throw e; }
  }
  return collectStore(opt, full);
}
/* 새 방식: '농촌진흥청' 200건 + 날짜·주제를 붙인 검색 → 날짜별로 쌓아 둔 기사와 합쳐서 셈 */
const TOPICS = ["기술", "농가", "개발", "품종", "스마트팜", "연구", "교육", "지원", "피해", "축산", "협약", "예산", "농업기술센터", "농업기술원", "국립농업과학원", "국립식량과학원", "국립원예특작과학원", "국립축산과학원"];
async function collectStore(opt, full) {
  const now = Date.now(), W = STAT_WORD, recent3 = (a) => a.some((it) => now - timeOf(it) < 3 * 86400000);
  const more = [`${W} ${mdKo(now)}`, `${W} ${mdKo(now - 86400000)}`, ...(full ? TOPICS.map((t) => `${W} ${t}`) : [])];
  const enough = (_, last) => !recent3(last); // 방금 받은 쪽에 최근 3일 기사가 없으면 그만
  const res = await Promise.allSettled([bySim(W, opt), ...more.map((q) => bySim(q, opt, { pages: 3, enough }).then((a) => only(a, [W])))]);
  const got = merge(...res.filter((r) => r.status === "fulfilled").map((r) => r.value)).filter((it) => now - timeOf(it) < 10 * 86400000);
  if (got.length) await storeDays(got).catch((e) => console.error("day store", e.message));
  const all = merge(await loadDays(dayKey(now - 9 * 86400000)), got);
  if (!all.length) throw (res.find((r) => r.status === "rejected") || {}).reason || new Error("naver empty");
  return { ...count(all), limited: true };
}
/* 지금까지의 방식: 네이버에서 최신 1,000건을 받아 날짜별로 셈 */
async function collectDate(opt) {
  // 첫 100건을 받은 뒤 나머지 900건은 3개씩 동시에 받음 (차례로 받으면 10번을 기다려서 느렸음)
  const all = await search(STAT_WORD, opt, { display: 100, start: 1 });
  if (all.length >= 100) {
    const starts = [101, 201, 301, 401, 501, 601, 701, 801, 901];
    for (let i = 0; i < starts.length; i += 3) {
      const pages = await Promise.all(starts.slice(i, i + 3).map((start) => search(STAT_WORD, opt, { display: 100, start })));
      pages.forEach((p) => all.push(...p));
      if (pages.some((p) => p.length < 100)) break;
    }
  }
  return { ...count(all, all.length >= 1000), limited: false };
}
function count(all, dropOldest) {
  const seen = new Set(), days = {}, raw = {};
  for (const it of all) {
    const link = it.originallink || it.link; if (seen.has(link)) continue; seen.add(link);
    const t = Date.parse(it.pubDate); if (!t) continue;
    const k = dayKey(t), src = press(link);
    const d = (days[k] ||= { n: 0, m: {} }); d.n++; d.m[src] = (d.m[src] || 0) + 1;
    (raw[k] ||= []).push(it);
  }
  const keys = Object.keys(days).sort();
  // 1,000건을 다 받았다면 가장 오래된 날은 일부만 셌으므로 뺀다
  const complete = dropOldest ? keys.slice(1) : keys;
  // 날마다 기사 목록: 같은 소식은 묶고, 여러 매체가 다룬 소식부터 최대 80개 [제목, 대표 매체, 링크, 매체 수, 시각]
  const listOf = (k) => group(raw[k] || [], [], Infinity).sort((a, b) => (b.media - a.media) || (b.t - a.t)).slice(0, 80).map((g) => [g.title, g.src, g.link, g.media, g.t]);
  const out = Object.fromEntries(complete.map((k) => [k, { ...days[k], list: listOf(k) }]));
  return { all, days, raw, out };
}

export default async function handler(req, res) {
  const id = process.env.NAVER_CLIENT_ID, secret = process.env.NAVER_CLIENT_SECRET;
  if (!id || !secret) return res.status(500).json({ error: "NAVER_CLIENT_ID / NAVER_CLIENT_SECRET 환경변수가 없어요" });
  // 주소 뒤에 아무 값이나 붙이면 캐시를 건너뛰고 네이버를 10번씩 부르게 되므로, 붙은 값은 떼고 같은 주소로 보냄
  if (Object.keys(req.query || {}).length) { res.setHeader("Location", "/api/stats"); res.setHeader("Cache-Control", "public, s-maxage=86400"); return res.status(308).end(); }
  const opt = { id, secret, legacy: process.env.NAVER_API_MODE === "legacy" };
  try {
    const [{ all, days, raw, out, limited }, saved] = await Promise.all([collect(opt), loadSaved()]);
    // 매일 저장해 둔 지난 날(stat_days)을 앞에 붙임 — 네이버 1,000건 범위 밖의 날도 3개월 그래프에 나오게. 겹치면 방금 받은 쪽이 우선
    // (새 방식은 일부만 받을 수 있어서, 저장된 수가 더 많으면 저장된 쪽을 씀)
    for (const r of saved) if (!out[r.day] || (limited && r.n > out[r.day].n)) out[r.day] = { n: r.n, m: r.media || {}, list: r.list || [] };
    const keys = Object.keys(out).sort();
    const sorted = Object.fromEntries(keys.map((k) => [k, out[k]]));
    const today = dayKey(Date.now());
    const issues = group(all.filter((it) => dayKey(Date.parse(it.pubDate) || 0) === today))
      .filter((g) => g.media > 1).sort((a, b) => b.media - a.media).slice(0, 5)
      .map((g) => [g.title, g.media, g.link]);
    // 오늘은 아직 집계 중이라, 어제 같은 시각까지의 기사 수와 비교할 수 있게 함께 보냄 [오늘 지금까지, 어제 이 시각까지]
    const tod = (t) => (t + 9 * 3600 * 1000) % 86400000, nowTod = tod(Date.now());
    const yk = dayKey(Date.now() - 86400000);
    const cmp = days[yk] ? [(raw[today] || []).length, (raw[yk] || []).filter((it) => tod(Date.parse(it.pubDate)) <= nowTod).length] : null;
    res.setHeader("Cache-Control", "s-maxage=1800, stale-while-revalidate=3600");
    res.status(200).json({ word: STAT_WORD, from: keys[0] || today, today, days: sorted, issues, cmp, limited, saved: saved.length, at: Date.now() });
  } catch (e) {
    console.error("stats", e);
    res.status(502).json({ error: "server" });
  }
}

/* 저장된 지난 통계 (최근 100일). 표가 없거나 Supabase가 없으면 빈 목록 — 통계 화면은 그대로 동작 */
async function loadSaved() {
  const sb = supabase(); if (!sb) return [];
  const from = dayKey(Date.now() - 100 * 86400000);
  try { return await sb("GET", "stat_days", `?day=gte.${from}&select=day,n,media,list&order=day.asc`); }
  catch (e) { console.error("stat_days read", e.message); return []; }
}
