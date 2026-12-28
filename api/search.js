// 농진청 기사 검색: '농촌진흥청' 또는 '농진청'과 검색어가 함께 나오는 기사를 최근 3개월까지 찾는다
// GET /api/search?q=검색어  (띄어 쓰면 모든 단어가 들어간 기사만)
// - 하나도 없으면 검색어만으로 한 번 더 찾고 wide: true 로 알림 (농진청 이름 없이 쓴 기사)
// - 통계를 닫기 전까지 저장해 둔 날짜별 목록(stat_days)에서도 제목을 찾아 보탬
// - 같은 날 같은 소식은 하나로 묶음. 결과는 Vercel 캐시에 5분(새 규격부터는 30분) 보관
import { search, pages, gather, group, dayKey, newSpec, PAGE } from "./news.js";
import { supabase } from "./_supabase.js";

const DAYS = 90, PAGES = 3, NEW_PAGES = 6;
const NAMES = ["농촌진흥청", "농진청"];

/* 지금 규격: 최신순으로 최대 300건. 3개월을 다 못 거슬러 갔으면 cut = 받은 것 중 가장 오래된 시각
   새 규격: 정확도순으로 최대 120건 + 오늘 날짜를 붙인 20건. 다 못 받았으면 part = true */
async function pull(query, opt, since) {
  if (newSpec()) {
    const today = new Date(Date.now() + 9 * 3600000).getUTCDate() + "일";
    const main = pages(query, opt, NEW_PAGES);
    const items = await gather([main, pages(`${query} ${today}`, opt, 1)]);
    const n = await main.then((m) => m.length, () => 0);
    return { items, cut: 0, part: n >= NEW_PAGES * PAGE };
  }
  const items = [];
  for (let p = 0; p < PAGES; p++) {
    const page = await search(query, opt, { display: 100, start: p * 100 + 1 });
    items.push(...page);
    const last = page.length ? Date.parse(page[page.length - 1].pubDate) || 0 : 0;
    if (page.length < 100 || last < since) return { items, cut: 0 };
  }
  return { items, cut: Date.parse(items[items.length - 1].pubDate) || 0 };
}

const norm = (s) => String(s).toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
const toks = (t) => new Set(String(t).split(/[^\p{L}\p{N}]+/u).filter((w) => w.length > 1));
function same(a, b) {
  if (a[2] === b[2] || norm(a[0]) === norm(b[0])) return true;
  const x = toks(a[0]), y = toks(b[0]); let n = 0; x.forEach((w) => { if (y.has(w)) n++; });
  return n >= 3 && n / Math.min(x.size, y.size) >= 0.6;
}
/* 저장해 둔 목록 [제목, 매체, 링크, 매체 수, 시각] 에서 모든 단어가 제목에 있는 것 */
async function archived(rest, since) {
  const terms = rest.split(" ").map(norm).filter(Boolean), sb = supabase();
  if (!terms.length || !sb) return [];
  try {
    const rows = await sb("GET", "stat_days", `?day=gte.${dayKey(since)}&select=list`);
    return rows.flatMap((r) => r.list || []).filter((a) => a[4] >= since && terms.every((w) => norm(a[0]).includes(w)));
  } catch (e) { console.error("stat_days read", e.message); return []; }
}

export default async function handler(req, res) {
  const id = process.env.NAVER_CLIENT_ID, secret = process.env.NAVER_CLIENT_SECRET;
  if (!id || !secret) return res.status(500).json({ error: "not-configured" });
  const q = String((req.query || {}).q || "").replace(/\s+/g, " ").trim().slice(0, 40);
  if (q.length < 2) return res.status(400).json({ error: "검색어는 두 글자 이상이어야 해요" });
  const opt = { id, secret, legacy: process.env.NAVER_API_MODE === "legacy" };
  // 3개월 화면과 같은 기준: 오늘을 포함해 90일 전 날의 0시(한국 시간)부터
  const since = Date.parse(dayKey(Date.now() - (DAYS - 1) * 86400000) + "T00:00:00+09:00");
  const rest = q.split(" ").filter((w) => !NAMES.includes(w)).join(" ");
  try {
    const [first, old] = await Promise.all([Promise.all(NAMES.map((n) => pull(`${n} ${rest}`.trim(), opt, since))), archived(rest, since)]);
    let got = first, wide = false;
    const fresh = () => got.flatMap((g) => g.items).filter((it) => (Date.parse(it.pubDate) || 0) >= since);
    let items = fresh();
    if (!items.length && !old.length && rest) { got = [await pull(rest, opt, since)]; items = fresh(); wide = items.length > 0; }
    const byDay = {};
    for (const it of items) (byDay[dayKey(Date.parse(it.pubDate))] ||= []).push(it);
    const out = Object.values(byDay).flatMap((list) => group(list, [], Infinity)).map((g) => [g.title, g.src, g.link, g.media, g.t, g.sum]);
    for (const a of old) if (!out.some((b) => dayKey(b[4]) === dayKey(a[4]) && same(a, b))) out.push([...a.slice(0, 5), ""]);
    out.sort((a, b) => b[4] - a[4]);
    res.setHeader("Cache-Control", `s-maxage=${newSpec() ? 1800 : 300}, stale-while-revalidate=600`);
    res.status(200).json({ q, items: out, wide, cut: Math.max(...got.map((g) => g.cut)), part: got.some((g) => g.part), at: Date.now() });
  } catch (e) {
    console.error("search", e);
    res.setHeader("Cache-Control", "no-store");
    res.status(502).json({ error: "server" });
  }
}
