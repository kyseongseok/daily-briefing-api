// [미리보기 전용 · main 에 합치지 않음] 똑똑이 뉴스 모니터(news-watch)의 단독 기사가 네이버 새 기준(정확도순 20건씩)에서 얼마나 잡히는지 잰다
// 운영 주소에서는 열리지 않음. 검색어는 고정이고 숫자만 돌려줌
const HUB = "https://naverapihub.apigw.ntruss.com/search/v1/news", LEGACY = "https://openapi.naver.com/v1/search/news.json";
const wait = (ms) => new Promise((ok) => setTimeout(ok, ms));
let next = 0, calls = 0;
async function call(query, display, start, sort) {
  const legacy = process.env.NAVER_API_MODE === "legacy", id = process.env.NAVER_CLIENT_ID, key = process.env.NAVER_CLIENT_SECRET;
  for (let i = 0; ; i++) {
    const t = Math.max(Date.now(), next); next = t + 34; await wait(t - Date.now()); calls++;
    const r = await fetch(`${legacy ? LEGACY : HUB}?query=${encodeURIComponent(query)}&display=${display}&start=${start}&sort=${sort}`,
      { headers: legacy ? { "X-Naver-Client-Id": id, "X-Naver-Client-Secret": key } : { "X-NCP-APIGW-API-KEY-ID": id, "X-NCP-APIGW-API-KEY": key } });
    if (r.status === 429 && i < 3) { await wait(1000); continue; }
    if (!r.ok) throw new Error(`naver ${r.status} ${(await r.text()).slice(0, 120)}`);
    return (await r.json()).items || [];
  }
}
const KW = ["롯데", "CJ", "신세계", "이마트", "현대백화점", "롯데백화점", "다이소", "쿠팡", "백화점", "편의점", "마트", "이커머스", "뷰티", "패션", "호텔", "주류", "담배", "소비"];
const O = "\\[<\\(【「＜［（", C = "\\]>\\)】」＞］）", TAG = new RegExp(`[${O}][^${O}${C}]{0,6}단독[^${O}${C}]{0,6}[${C}]`);
const plain = (s = "") => s.replace(/<[^>]+>/g, "").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&amp;/g, "&");
const HOUR = 3600e3, at = (it) => Date.parse(it.pubDate) || 0, link = (it) => it.originallink || it.link;
const set = (a, since) => new Set(a.filter((it) => at(it) >= since && TAG.test(plain(it.title))).map(link)); // 앱과 같은 조건: 제목에 [단독] 꼴
const hit = (T, S) => [...T].filter((l) => S.has(l)).length;
const sim = async (q, n) => (await Promise.all(Array.from({ length: n / 20 }, (_, i) => call(q, 20, i * 20 + 1, "sim")))).flat();
export default async function handler(req, res) {
  if (process.env.VERCEL_ENV === "production") return res.status(404).end();
  if (!process.env.NAVER_CLIENT_ID) return res.status(500).json({ error: "no-key" });
  calls = 0; const now = Date.now(), d1 = now - 24 * HOUR, d3 = now - 72 * HOUR;
  const dd = (k) => `${new Date(now - k * 24 * HOUR + 9 * HOUR).getUTCDate()}일`;
  try {
    const V = { a: (k) => `"단독" ${k}`, b: (k) => `[단독] ${k}`, c: (k) => `단독 ${k} ${dd(0)}`, d: (k) => `단독 ${k} ${dd(1)}`, e: (k) => `${k} 단독 오늘`, f: (k) => `${k} ${dd(0)}` };
    const T1 = new Set(), T3 = new Set(), app = new Set(), U = {}, kw = {};
    for (const k of KW) {
      const t = []; // 정답: 최신순으로 3일치 (최대 500건)
      for (let s = 1; s <= 401; s += 100) { const g = await call(V.a(k), 100, s, "date"); t.push(...g); if (g.length < 100 || at(g[g.length - 1]) < d3) break; }
      const t1 = set(t, d1), t3 = set(t, d3), now30 = set(t.slice(0, 30), d1); t1.forEach((l) => T1.add(l)); t3.forEach((l) => T3.add(l)); now30.forEach((l) => app.add(l));
      const row = { t1: t1.size, t3: t3.size, now: now30.size };
      for (const [v, q] of Object.entries(V)) {
        const r = await sim(q(k), v === "a" || v === "b" ? 200 : 60);
        for (const n of v === "a" || v === "b" ? [20, 60, 200] : [20, 60]) { const S3 = set(r.slice(0, n), d3), key = v + n; row[key] = [hit(t1, S3), hit(t3, S3)]; S3.forEach((l) => (U[key] ||= new Set()).add(l)); }
      }
      kw[k] = row;
    }
    // 검색어 없이 단독 기사를 통째로 모아 앱에서 고르는 방식
    const wide = {};
    for (const q of ["[단독]", `[단독] ${dd(0)}`, `[단독] ${dd(1)}`, "[단독] 유통", "[단독] 업계", "[단독] 매출", "[단독] 브랜드", "[단독] 매장", "[단독] 출시"]) {
      const S = set(await sim(q, 200), d3); wide[q] = [S.size, hit(T1, S), hit(T3, S)]; S.forEach((l) => (U.wide ||= new Set()).add(l));
    }
    const un = (...ks) => { const S = new Set(ks.flatMap((k) => [...(U[k] || [])])); return [hit(T1, S), hit(T3, S), S.size]; };
    res.setHeader("Cache-Control", "s-maxage=3600");
    res.status(200).json({ at: new Date(now).toISOString(), ms: Date.now() - now, calls, truth: [T1.size, T3.size], nowApp: app.size,
      total: Object.fromEntries(Object.keys(U).map((k) => [k, un(k)])), mix: { a20c20: un("a20", "c20"), b20c20: un("b20", "c20"), a20c20d20: un("a20", "c20", "d20"), a60c60d60: un("a60", "c60", "d60"), all60: un("a60", "b60", "c60", "d60", "e60", "f60"), everything: un(...Object.keys(U)) }, wide, kw });
  } catch (e) { res.status(502).json({ error: String(e.message).slice(0, 200), calls }); }
}
