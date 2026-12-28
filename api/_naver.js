// 네이버 뉴스 검색 호출 공용 (파일 이름이 _로 시작해서 Vercel 주소로는 열리지 않음)
// 2027-01-25 16:00(한국 시간)부터 네이버 기준이 바뀜: 최신순(sort=date) 없음, 한 번에 20건, 검색어마다 200건, 하루 5,000건, 초당 20건
// - 그 시각 전에는 지금까지처럼 최신순으로 받고, 지나면 저절로 새 방식(정확도순으로 나눠 받아 날짜로 추림)으로 바뀜
// - 네이버가 예정보다 일찍 바꿔서 SE02·SE03·SE04 오류가 오면 그때부터 새 방식을 씀
// - 미리 시험하려면 환경변수 NAVER_SPEC=new (되돌리기 old)
import { createHash } from "node:crypto";
import { supabase } from "./_supabase.js";

const HUB = "https://naverapihub.apigw.ntruss.com/search/v1/news";
const LEGACY = "https://openapi.naver.com/v1/search/news.json";
export const CHANGE_AT = Date.parse("2027-01-25T16:00:00+09:00");
const HOUR = 3600e3, DAY = 24 * HOUR, KST = 9 * HOUR;

let switched = false;
export const isNew = () => process.env.NAVER_SPEC === "new" || (process.env.NAVER_SPEC !== "old" && (switched || Date.now() >= CHANGE_AT));

/* 초당 20건을 넘지 않게 60ms씩 띄워서 보냄 (초당 약 16건). 그래도 429가 오면 잠깐 쉬고 두 번까지 다시 */
const wait = (ms) => new Promise((ok) => setTimeout(ok, ms));
let slot = 0;
export async function call(query, { id, secret, legacy }, { display, start = 1, sort }) {
  const url = `${legacy ? LEGACY : HUB}?query=${encodeURIComponent(query)}&display=${display}&start=${start}&sort=${sort}`;
  const headers = legacy ? { "X-Naver-Client-Id": id, "X-Naver-Client-Secret": secret } : { "X-NCP-APIGW-API-KEY-ID": id, "X-NCP-APIGW-API-KEY": secret };
  for (let i = 0; ; i++) {
    const at = Math.max(Date.now(), slot); slot = at + 60;
    if (at > Date.now()) await wait(at - Date.now());
    const r = await fetch(url, { headers });
    if (r.status === 429 && i < 2) { await wait(700 * (i + 1)); continue; }
    if (!r.ok) {
      const text = (await r.text()).slice(0, 200), e = new Error(`naver ${r.status}: ${text}`);
      e.status = r.status;
      if (r.status === 400 && /SE0[234]/.test(text)) { e.spec = true; if (process.env.NAVER_SPEC !== "old") switched = true; }
      throw e;
    }
    return (await r.json()).items || [];
  }
}

export const linkOf = (it) => it.originallink || it.link;
export const timeOf = (it) => Date.parse(it.pubDate) || 0;
const slim = ({ title, description, originallink, link, pubDate }) => ({ title, description, originallink, link, pubDate });
/* 같은 기사(링크)는 한 번만, 최신순 */
export function merge(...lists) {
  const m = new Map();
  for (const it of lists.flat()) { const k = linkOf(it); if (k && !m.has(k)) m.set(k, slim(it)); }
  return [...m.values()].sort((a, b) => timeOf(b) - timeOf(a));
}
export const mdKo = (t) => { const d = new Date(t + KST); return `${d.getUTCMonth() + 1}월 ${d.getUTCDate()}일`; };

/* 새 방식: 정확도순으로 20건씩 pages쪽까지. 세 쪽씩 받다가 끝까지 받았거나 enough가 참이면 멈춤 */
export async function bySim(query, opt, { pages = 10, enough } = {}) {
  const out = [];
  for (let p = 0; p < pages; p += 3) {
    const got = await Promise.all([0, 1, 2].filter((i) => p + i < pages).map((i) => call(query, opt, { display: 20, start: (p + i) * 20 + 1, sort: "sim" })));
    got.forEach((g) => out.push(...g));
    if (got.some((g) => g.length < 20) || (enough && enough(out, got.flat()))) break;
  }
  return out;
}
const has = (it, words) => { const s = `${it.title} ${it.description}`.replace(/<[^>]+>/g, "").toLowerCase(); return words.every((w) => s.includes(w.toLowerCase())); };
export const only = (items, words) => items.filter((it) => has(it, words));

/* ── 쌓아 두는 곳: sync_profiles 표의 예약 코드(SYS-…) 줄. 새 표를 만들 필요 없음 (동기화 API는 DB-XXXX 형식만 받아서 이 줄은 읽거나 덮을 수 없음) ── */
const T = "sync_profiles";
async function readRow(sb, code) { return (await sb("GET", T, `?code=eq.${code}&select=data,updated_at`))[0] || null; }
/* 그사이 다른 실행이 저장했으면 다시 읽어 합친 뒤 저장 (서로 덮어써서 기사가 빠지지 않게) */
async function mergeRow(sb, code, items, keep) {
  for (let i = 0; i < 3; i++) {
    const row = await readRow(sb, code), all = keep(merge((row && row.data.items) || [], items)), now = new Date().toISOString();
    if (!row) { try { await sb("POST", T, "", { code, data: { items: all }, updated_at: now }); return all; } catch (e) { if (e.status === 409) continue; throw e; } }
    if ((await sb("PATCH", T, `?code=eq.${code}&updated_at=eq.${encodeURIComponent(row.updated_at)}&select=code`, { data: { items: all }, updated_at: now })).length) return all;
  }
  throw new Error("store conflict");
}

/* ── 분야별 뉴스: 검색어 하나의 최근 기사 ── */
const WORD_TTL = 30 * 60e3, WEEK = 7 * DAY, busy = new Map();
export async function recent(word, opt) {
  if (!isNew()) {
    try { return await call(word, opt, { display: 40, sort: "date" }); }
    catch (e) { if (!e.spec || !isNew()) throw e; } // 네이버가 먼저 바뀌었으면 바로 새 방식으로
  }
  if (!busy.has(word)) busy.set(word, recentNew(word, opt).finally(() => busy.delete(word)));
  return busy.get(word);
}
async function recentNew(word, opt) {
  // 검색어마다 결과를 30분 동안 모두 함께 쓰고(하루 5,000건 아끼기), 받을 때마다 지난 7일치에 보태서 쌓음(정확도순에서 밀려난 기사도 남게)
  const sb = supabase(), code = "SYS-WORD-" + createHash("sha256").update(word).digest("hex").slice(0, 24);
  const row = sb && await readRow(sb, code).catch(() => null), old = (row && row.data.items) || [];
  const show = (items) => items.filter((it) => Date.now() - timeOf(it) < WEEK).slice(0, 80);
  if (row && Date.now() - Date.parse(row.updated_at) < WORD_TTL) return show(old);
  const warm = row && Date.now() - Date.parse(row.updated_at) < 6 * HOUR; // 얼마 전에 쌓은 게 있으면 조금만 더 받음 (검색어당 최대 4번, 처음이면 7번)
  const fresh = (a) => a.filter((it) => Date.now() - timeOf(it) < 36 * HOUR).length;
  const res = await Promise.allSettled([
    bySim(word, opt, { pages: warm ? 3 : 6, enough: (all, last) => fresh(all) >= 20 || !fresh(last) }),
    bySim(`${word} ${mdKo(Date.now())}`, opt, { pages: 1 }).then((a) => only(a, word.split(" "))),
  ]);
  const ok = res.filter((r) => r.status === "fulfilled").map((r) => r.value);
  if (!ok.length) { if (old.length) return show(old); throw res[0].reason; } // 네이버가 안 되면 쌓아 둔 기사라도
  const keep = (all) => all.filter((it) => Date.now() - timeOf(it) < WEEK).slice(0, 150);
  if (sb) try { return show(await mergeRow(sb, code, ok.flat(), keep)); } catch (e) { console.error("word store", e.message); }
  return show(keep(merge(old, ok.flat())));
}

/* ── 농진청 기사: 날짜별로 쌓기 (통계·검색에서 씀) ── */
const dayOf = (t) => new Date(t + KST).toISOString().slice(0, 10);
const dayCode = (day) => `SYS-NEWS-${day}`;
export async function storeDays(items, { days = 10 } = {}) {
  const sb = supabase(); if (!sb) return false;
  const from = dayOf(Date.now() - (days - 1) * DAY), by = {};
  for (const it of items) { const t = timeOf(it), k = t && dayOf(t); if (k && k >= from) (by[k] ||= []).push(it); }
  for (const [k, list] of Object.entries(by)) await mergeRow(sb, dayCode(k), list, (a) => a.slice(0, 1000));
  return true;
}
export async function loadDays(from) {
  const sb = supabase(); if (!sb) return [];
  try { return (await sb("GET", T, `?code=like.SYS-NEWS-*&code=gte.${dayCode(from)}&select=data&order=code.desc&limit=100`)).flatMap((r) => r.data.items || []); }
  catch (e) { console.error("day store", e.message); return []; }
}
/* 예약 실행이 10분 안에 또 불리면 false (같은 저장소를 쓰는 배포가 여럿이면 겹치므로) */
export async function claimRun() {
  const sb = supabase(), code = "SYS-RUN-STATS", now = new Date().toISOString(); if (!sb) return true;
  const row = await readRow(sb, code);
  if (!row) { try { await sb("POST", T, "", { code, data: {}, updated_at: now }); return true; } catch (e) { if (e.status === 409) return false; throw e; } }
  if (Date.now() - Date.parse(row.updated_at) < 10 * 60e3) return false;
  return (await sb("PATCH", T, `?code=eq.${code}&updated_at=eq.${encodeURIComponent(row.updated_at)}&select=code`, { updated_at: now })).length > 0;
}
/* 오래된 줄 지우기: 농진청 기사 100일, 검색어 기사 7일 */
export async function prune() {
  const sb = supabase(); if (!sb) return;
  await sb("DELETE", T, `?code=like.SYS-NEWS-*&code=lt.${dayCode(dayOf(Date.now() - 100 * DAY))}&select=code`);
  await sb("DELETE", T, `?code=like.SYS-WORD-*&updated_at=lt.${encodeURIComponent(new Date(Date.now() - WEEK).toISOString())}&select=code`);
}
