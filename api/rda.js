// 오늘의 농진청 주요 소식
// GET /api/rda  → { today: [[제목, 대표 매체, 링크, 매체 수, 시각, 요약], …], around: […], yesterday: […], at }
// - today·yesterday: 농진청이 주인공인 소식 (제목에 이름이 있거나 '농촌진흥청은 …'으로 시작하는 기사가 묶음에 있음), 많이 다룬 순
// - around: 이름만 언급된 다른 기관 소식 중 여러 매체가 다룬 것 (예: 공공앱 평가, 화훼 경매)
// - 기사 수는 세지 않음 (네이버 새 규격에서는 모든 기사를 받을 수 없어 통계는 2026년 12월에 닫음)
// - 결과는 Vercel 캐시에 30분 보관. 새 규격에서 한 번에 최대 24회 부름 → 하루 종일 갱신해도 1,152회
import { search, pages, gather, group, dayKey, newSpec, clean } from "./news.js";

const NAMES = ["농촌진흥청", "농진청"];
const DAY = 86400000;
const NAME = /농촌진흥청|농진청/, SUBJ = /(?:농촌진흥청|농진청)(?:\s*\([^)]*\))?(?:\s*국립\S+원)?(?:\s*\([^)]*\))?(?:은|는)\s/;

/* 지금 규격: 최신순으로 어제 0시까지 거슬러 받음 (최대 500건) */
async function byDate(word, opt, since) {
  const out = [];
  for (let p = 0; p < 5; p++) {
    const page = await search(word, opt, { display: 100, start: p * 100 + 1 });
    out.push(...page);
    if (page.length < 100 || (Date.parse(page[page.length - 1].pubDate) || 0) < since) break;
  }
  return out;
}
/* 새 규격: 날짜와 자주 함께 나오는 말을 붙여 8가지로 나눠 찾음 (2026-12-28 비교 시험에서 많이 찾은 조합) */
function byWords(opt, since, now) {
  const d = (t) => new Date(t + 9 * 3600000).getUTCDate() + "일";
  const qs = [`농촌진흥청은 ${d(now)}`, `농촌진흥청 ${d(now)}`, `농촌진흥청 ${d(now - DAY)}`, "농진청", "농촌진흥청", "농촌진흥청 정부", "농촌진흥청 농가", "농촌진흥청 기술"];
  return gather(qs.map((q) => pages(q, opt, 3, since)));
}

export default async function handler(req, res) {
  const id = process.env.NAVER_CLIENT_ID, secret = process.env.NAVER_CLIENT_SECRET;
  if (!id || !secret) return res.status(500).json({ error: "not-configured" });
  // 주소 뒤에 아무 값이나 붙이면 캐시를 건너뛰고 네이버를 부르게 되므로, 붙은 값은 떼고 같은 주소로 보냄
  if (Object.keys(req.query || {}).length) { res.setHeader("Location", "/api/rda"); res.setHeader("Cache-Control", "public, s-maxage=86400"); return res.status(308).end(); }
  const opt = { id, secret, legacy: process.env.NAVER_API_MODE === "legacy" };
  try {
    const now = Date.now(), today = dayKey(now), yday = dayKey(now - DAY), since = Date.parse(yday + "T00:00:00+09:00");
    const all = newSpec() ? await byWords(opt, since, now) : await gather(NAMES.map((n) => byDate(n, opt, since)));
    const own = new Set(), named = all.filter((it) => {
      const title = clean(it.title), desc = clean(it.description);
      if (NAME.test(title) || SUBJ.test(desc)) own.add(it.originallink || it.link);
      return NAME.test(title + " " + desc);
    });
    const of = (day) => group(named.filter((it) => dayKey(Date.parse(it.pubDate) || 0) === day), [], Infinity)
      .sort((a, b) => b.media - a.media || b.t - a.t).map((g) => ({ own: g._links.some((l) => own.has(l)), media: g.media, row: [g.title, g.src, g.link, g.media, g.t, g.sum] }));
    const T = of(today), Y = of(yday), rows = (list, n) => list.slice(0, n).map((g) => g.row);
    res.setHeader("Cache-Control", "s-maxage=1800, stale-while-revalidate=3600");
    res.status(200).json({ day: today, today: rows(T.filter((g) => g.own), 10), around: rows(T.filter((g) => !g.own && g.media > 1), 5), yesterday: rows(Y.filter((g) => g.own), 5), at: now });
  } catch (e) {
    console.error("rda", e);
    res.setHeader("Cache-Control", "no-store");
    res.status(502).json({ error: "server" });
  }
}
