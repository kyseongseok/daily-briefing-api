// 오늘의 농진청 주요 소식
// GET /api/rda  → { today: [[제목, 대표 매체, 링크, 매체 수, 시각, 요약, 딱지, 원문 주소], …], around: […], yesterday: […], at }
// - today·yesterday: 농진청이 주인공인 소식 (제목에 이름이 있거나 '농촌진흥청은 …'으로 시작하는 기사가 묶음에 있음), 많이 다룬 순
// - around: 이름만 언급된 다른 기관 소식 중 여러 매체가 다룬 것 (예: 공공앱 평가, 화훼 경매)
// - 오늘·어제 소식은 개수 제한 없이 모두 보냄 (화면이 7건만 먼저 보이고 더보기로 펼침. 100은 안전장치). 제목이 달라도 요약까지 비슷하면 한 소식으로 묶음
// - 딱지(neg·dmg·pos·neu)는 _labels.js. 원문 주소는 2차에서 고칠 때 _fixes.js 에 적는 열쇠
// - 기사 수는 세지 않음 (네이버 새 규격에서는 모든 기사를 받을 수 없어 통계는 2026년 12월에 닫음)
// - 결과는 Vercel 캐시에 30분 보관. 새 규격에서 한 번에 최대 24회 부름 → 하루 종일 갱신해도 1,152회
import { search, pages, gather, group, dayKey, newSpec, clean, press, tier } from "./news.js";
import { labelOf } from "./_labels.js";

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

/* 제목이 서로 달라 group()이 못 묶은 같은 소식을 한 번 더 묶음 (예: 같은 수상 소식을 매체마다 다른 제목으로 쓴 기사)
   제목+요약을 두 글자씩 잘라, 그날 기사에 드문 말이 많이 겹칠수록 비슷하다고 봄. 묶음끼리는 평균으로 견줘서 줄줄이 엮이지 않게 함
   기준은 2026년 12월 기사로 시험해 정함: 낮추면 '토마토 바이러스'처럼 주제만 같은 다른 소식이나, 칭찬 기사 밑에 비판 기사가 섞여 숨음
   한 쌍이라도 FAR보다 멀면 묶지 않음 */
const SAME = 0.3, FAR = 0.12;
export function mergeSame(groups) {
  const grams = (text, w, m) => { for (const x of text.toLowerCase().replace(/농촌진흥청|농진청|이승돈|청장/g, " ").split(/[^\p{L}\p{N}]+/u)) for (let i = 0; i < x.length - 1; i++) { const k = x.slice(i, i + 2); m.set(k, (m.get(k) || 0) + w); } return m; };
  const docs = groups.map((g) => grams(g.sum, 1, grams(g.title, 2, new Map()))), df = new Map();
  docs.forEach((d) => d.forEach((_, k) => df.set(k, (df.get(k) || 0) + 1)));
  const vec = docs.map((d) => { let n = 0; const v = new Map(); d.forEach((c, k) => { const x = (1 + Math.log(c)) * Math.log(1 + docs.length / df.get(k)); v.set(k, x); n += x * x; }); return { v, n: Math.sqrt(n) || 1 }; });
  const cos = (a, b) => { let s = 0; a.v.forEach((x, k) => { const y = b.v.get(k); if (y) s += x * y; }); return s / a.n / b.n; };
  const sim = vec.map((a, i) => vec.map((b, j) => (j < i ? cos(a, b) : 0))), S = (i, j) => (i > j ? sim[i][j] : sim[j][i]);
  const sets = groups.map((_, i) => [i]);
  for (;;) {
    let best = SAME, at = null;
    for (let a = 0; a < sets.length; a++) for (let b = a + 1; b < sets.length; b++) {
      let s = 0, min = 1; for (const i of sets[a]) for (const j of sets[b]) { const x = S(i, j); s += x; if (x < min) min = x; }
      if (min < FAR) continue;
      s /= sets[a].length * sets[b].length; if (s >= best) { best = s; at = [a, b]; }
    }
    if (!at) break;
    sets[at[0]].push(...sets[at[1]]); sets.splice(at[1], 1);
  }
  return sets.map((ix) => {
    if (ix.length === 1) return groups[ix[0]];
    // 대표 기사: 주요 언론사, 많이 다룬 묶음, 먼저 나온 기사 순
    const gs = ix.map((i) => groups[i]).sort((a, b) => a.tier - b.tier || b.media - a.media || a.t - b.t), links = gs.flatMap((g) => g._links), n = new Set(links.map(press)).size;
    return { ...gs[0], t: Math.max(...gs.map((g) => g.t)), media: n > 1 ? n : 0, _links: links };
  });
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
    const of = (day) => mergeSame(group(named.filter((it) => dayKey(Date.parse(it.pubDate) || 0) === day), [], Infinity))
      .sort((a, b) => b.media - a.media || b.t - a.t).map((g) => ({ own: g._links.some((l) => own.has(l)), media: g.media, row: [g.title, g.src, g.link, g.media, g.t, g.sum, labelOf(g.title, [...g._links, g.link]), g._links[0]] }));
    const T = of(today), Y = of(yday), rows = (list, n) => list.slice(0, n).map((g) => g.row);
    res.setHeader("Cache-Control", "s-maxage=1800, stale-while-revalidate=3600");
    res.status(200).json({ day: today, today: rows(T.filter((g) => g.own), 100), around: rows(T.filter((g) => !g.own && g.media > 1), 5), yesterday: rows(Y.filter((g) => g.own), 100), at: now });
  } catch (e) {
    console.error("rda", e);
    res.setHeader("Cache-Control", "no-store");
    res.status(502).json({ error: "server" });
  }
}
