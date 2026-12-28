// 농진청 기사 검색: '농촌진흥청' 또는 '농진청'과 검색어가 함께 나오는 기사를 최근 3개월까지 찾는다
// GET /api/search?q=검색어  (띄어 쓰면 모든 단어가 들어간 기사만)
// - 통계 화면의 날짜별 목록은 하루 상위 80개 소식뿐이라, 거기 없는 기사도 찾도록 네이버를 직접 검색
// - 하나도 없으면 검색어만으로 한 번 더 찾고 wide: true 로 알림 (농진청 이름 없이 쓴 기사)
// - 2027-01-25 16시부터는 네이버가 정확도순 200건까지만 줘서, 그보다 많으면 날마다 쌓아 둔 농진청 기사에서도 찾아 보태고 part: true 로 알림
// - 같은 날 같은 소식은 하나로 묶음. 결과는 Vercel 캐시에 5분 보관
import { group } from "./news.js";
import { call, isNew, bySim, merge, only, loadDays } from "./_naver.js";
import { dayKey } from "./stats.js";

const DAYS = 90, PAGES = 3;
const NAMES = ["농촌진흥청", "농진청"];

/* 최신순으로 최대 300건. 3개월을 다 못 거슬러 갔으면 cut = 받은 것 중 가장 오래된 시각 */
async function pull(query, opt, since) {
  if (!isNew()) { try { return await pullDate(query, opt, since); } catch (e) { if (!e.spec || !isNew()) throw e; } }
  const items = await bySim(query, opt);
  return { items, cut: 0, full: items.length >= 200 };
}
async function pullDate(query, opt, since) {
  const items = [];
  for (let p = 0; p < PAGES; p++) {
    const page = await call(query, opt, { display: 100, start: p * 100 + 1, sort: "date" });
    items.push(...page);
    const last = page.length ? Date.parse(page[page.length - 1].pubDate) || 0 : 0;
    if (page.length < 100 || last < since) return { items, cut: 0 };
  }
  return { items, cut: Date.parse(items[items.length - 1].pubDate) || 0 };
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
    let got = await Promise.all(NAMES.map((n) => pull(`${n} ${rest}`.trim(), opt, since))), wide = false;
    const fresh = () => got.flatMap((g) => g.items).filter((it) => (Date.parse(it.pubDate) || 0) >= since);
    let items = fresh();
    if (!items.length && rest) { got = [await pull(rest, opt, since)]; items = fresh(); wide = items.length > 0; }
    const part = got.some((g) => g.full);
    if (part && !wide) items = [...items, ...only(await loadDays(dayKey(since)), rest.split(" ").filter(Boolean))].filter((it) => (Date.parse(it.pubDate) || 0) >= since);
    if (isNew()) items = merge(items);
    const byDay = {};
    for (const it of items) (byDay[dayKey(Date.parse(it.pubDate))] ||= []).push(it);
    const out = Object.values(byDay).flatMap((list) => group(list, [], Infinity)).sort((a, b) => b.t - a.t)
      .map((g) => [g.title, g.src, g.link, g.media, g.t, g.sum]);
    res.setHeader("Cache-Control", `s-maxage=${isNew() ? 1200 : 300}, stale-while-revalidate=600`);
    res.status(200).json({ q, items: out, wide, part, cut: Math.max(...got.map((g) => g.cut)), at: Date.now() });
  } catch (e) {
    console.error("search", e);
    res.setHeader("Cache-Control", "no-store");
    res.status(502).json({ error: "server" });
  }
}
