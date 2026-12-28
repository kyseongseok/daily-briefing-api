import { group } from "./news.js";
import { only } from "./_naver.js";
// [미리보기 전용 · 배포 전에 지움] 2027-01-25 네이버 새 기준(정확도순 20건씩 최대 200건)이 지금 방식(최신순)과 얼마나 다른지 잰다
// 2차: 날짜 붙인 조합을 넓혀 비교. 운영 주소에서는 열리지 않음. 검색어는 고정이고 기사 제목·키는 돌려주지 않음 (숫자만)
const HUB = "https://naverapihub.apigw.ntruss.com/search/v1/news", LEGACY = "https://openapi.naver.com/v1/search/news.json";
const wait = (ms) => new Promise((ok) => setTimeout(ok, ms));
let next = 0, calls = 0;
async function call(query, display, start, sort) {
  const legacy = process.env.NAVER_API_MODE === "legacy", id = process.env.NAVER_CLIENT_ID, key = process.env.NAVER_CLIENT_SECRET;
  for (let i = 0; ; i++) {
    const at = Math.max(Date.now(), next); next = at + 32; await wait(at - Date.now()); calls++;
    const r = await fetch(`${legacy ? LEGACY : HUB}?query=${encodeURIComponent(query)}&display=${display}&start=${start}&sort=${sort}`,
      { headers: legacy ? { "X-Naver-Client-Id": id, "X-Naver-Client-Secret": key } : { "X-NCP-APIGW-API-KEY-ID": id, "X-NCP-APIGW-API-KEY": key } });
    if (r.status === 429 && i < 3) { await wait(1000); continue; }
    if (!r.ok) throw new Error(`naver ${r.status} ${(await r.text()).slice(0, 120)}`);
    return (await r.json()).items || [];
  }
}
const link = (it) => it.originallink || it.link, at = (it) => Date.parse(it.pubDate) || 0;
const day = (t) => new Date(t + 9 * 3600e3).toISOString().slice(0, 10);
const sim = async (q, n = 200) => (await Promise.all(Array.from({ length: n / 20 }, (_, i) => call(q, 20, i * 20 + 1, "sim")))).flat();
const W = "농촌진흥청", DAY = 86400e3;
// 최신순으로 받은 정답 (since 이후 전부, 최대 1,000건)
async function truthOf(q, since) {
  const out = [];
  for (let s = 1; s <= 901; s += 100) { const g = await call(q, 100, s, "date"); out.push(...g); if (g.length < 100 || at(g[g.length - 1]) < since) break; }
  return out.filter((it) => at(it) >= since);
}
const uniq = (a) => new Set(a.map(link));
const inter = (A, B) => { let n = 0; for (const x of A) if (B.has(x)) n++; return n; };
/* 여러 매체가 다룬 소식(3곳 이상) 가운데 하나라도 잡은 것 */
const issues = (truth, got) => { const g = group(truth, [], Infinity).filter((x) => x.media >= 3); return [g.filter((x) => x._links.some((l) => got.has(l))).length, g.length]; };
async function stats(now) {
  const dd = (k) => `${Number(day(now - k * DAY).slice(8))}일`, t0 = dd(0), t1 = dd(1), from = Date.parse(day(now - 2 * DAY) + "T00:00:00+09:00");
  const truth = await truthOf(W, from), days = [0, 1, 2].map((i) => day(now - i * DAY)), T = days.map((d) => uniq(truth.filter((it) => day(at(it)) === d))), all = uniq(truth);
  const topics = ["정부", "건강", "농가", "교육", "기술", "연구", "피해", "축산", "지역", "예산", "품종", "센터", "청장", "대표", "사업", "행사", "수상", "겨울"];
  const Q = [W, "농진청", `${W} ${t0}`, `${W} ${t1}`, `농진청 ${t0}`, `농진청 ${t1}`, `${W}은 ${t0}`, `${W} ${t0} 밝혔다`, `${W} ${t0} 오전`, `${W} ${t0} 오후`, `${W} 오늘`, `${W} 최근`, `${W} 올해`, `${W} 내년`, `${W} 2027년`, `${W} 2026년`, `${W} 12월`, `${W} 연말`,
    ...topics.map((w) => `${W} ${t0} ${w}`), ...topics.slice(0, 8).map((w) => `${W} ${t1} ${w}`), ...topics.map((w) => `${W} ${w}`)];
  const R = [], bad = new Set(), badF = new Set();
  for (const q of Q) {
    const raw = await sim(q), f = only(raw, [W]);
    raw.forEach((it) => { if (at(it) >= from && !all.has(link(it))) bad.add(link(it)); }); f.forEach((it) => { if (at(it) >= from && !all.has(link(it))) badF.add(link(it)); });
    R.push({ q, s: [uniq(raw.slice(0, 60)), uniq(raw)], f: uniq(f), old: day(at(raw[0] || {})) });
  }
  const hit = (S) => T.map((t) => inter(t, S));
  // 한 번 부를 때 가장 많이 늘려 주는 조합부터 고름 (60건=3번, 200건=10번)
  const pick = [], cum = new Set(); let c = 0;
  const opts = R.flatMap((r) => [{ q: r.q, n: 60, S: r.s[0], c: 3 }, { q: r.q, n: 200, S: r.s[1], c: 10 }]);
  for (let k = 0; k < 40; k++) {
    let best = null, bs = 0;
    for (const o of opts) { let g = 0; for (const l of o.S) if (!cum.has(l) && (T[0].has(l) || T[1].has(l))) g++; if (g / o.c > bs) { bs = g / o.c; best = o; } }
    if (!best) break; best.S.forEach((l) => cum.add(l)); c += best.c; pick.push([best.q, best.n, c, ...hit(cum)]);
  }
  const allF = new Set(R.flatMap((r) => [...r.f])), un = new Set(R.flatMap((r) => [...r.s[1]]));
  return { truth: T.map((t) => t.size), union: hit(un), unionFiltered: hit(allF), notInTruth: [bad.size, badF.size], issues: issues(truth, un), pick, v: Object.fromEntries(R.map((r) => [r.q, [hit(r.s[0]), hit(r.s[1]), hit(r.f)]])) };
}
async function news(now) {
  const t0 = `${Number(day(now).slice(8))}일`, t1 = `${Number(day(now - DAY).slice(8))}일`, out = {}, since = now - 36 * 3600e3;
  for (const w of ["농촌진흥청", "그린바이오", "생성형 AI", "인공지능", "디지털 전환", "스마트팜", "가축분뇨", "공무원"]) {
    const truth = await truthOf(w, since), T = uniq(truth), o = { truth: T.size }, acc = new Set();
    for (const [k, q, n] of [["base60", w, 60], ["d0_60", `${w} ${t0}`, 60], ["d1_60", `${w} ${t1}`, 60], ["today60", `${w} 오늘`, 60], ["base200", w, 200], ["d0_200", `${w} ${t0}`, 200]]) {
      const raw = (await sim(q, n)).filter((it) => at(it) >= since), f = only(raw, w.split(" "));
      raw.forEach((it) => acc.add(link(it))); o[k] = [uniq(raw).size, inter(uniq(raw), T), uniq(f).size, issues(truth, acc)[0]];
    }
    o.issues = issues(truth, acc); out[w] = o;
  }
  return out;
}
export default async function handler(req, res) {
  if (process.env.VERCEL_ENV === "production") return res.status(404).end();
  if (!process.env.NAVER_CLIENT_ID) return res.status(500).json({ error: "no-key" });
  calls = 0; const now = Date.now();
  const safe = (p) => p.catch((e) => ({ error: String(e.message).slice(0, 200) }));
  const s = await safe(stats(now)), n = await safe(news(now));
  res.setHeader("Cache-Control", "s-maxage=3600"); res.status(200).json({ ver: 2, at: new Date(now).toISOString(), ms: Date.now() - now, calls, stats: s, news: n });
}
