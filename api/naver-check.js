// [미리보기 전용 · 배포 전에 지움] 2027-01-25 네이버 새 기준(정확도순 20건씩 최대 200건)이 지금 방식(최신순)과 얼마나 다른지 잰다
// 운영 주소에서는 열리지 않음. 검색어는 고정이고 기사 제목·키는 돌려주지 않음 (숫자만)
const HUB = "https://naverapihub.apigw.ntruss.com/search/v1/news", LEGACY = "https://openapi.naver.com/v1/search/news.json";
const wait = (ms) => new Promise((ok) => setTimeout(ok, ms));
let next = 0, calls = 0;
async function call(query, display, start, sort) {
  const legacy = process.env.NAVER_API_MODE === "legacy", id = process.env.NAVER_CLIENT_ID, key = process.env.NAVER_CLIENT_SECRET;
  for (let i = 0; ; i++) {
    const at = Math.max(Date.now(), next); next = at + 70; await wait(at - Date.now()); calls++;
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
export default async function handler(req, res) {
  if (process.env.VERCEL_ENV === "production") return res.status(404).end();
  if (!process.env.NAVER_CLIENT_ID) return res.status(500).json({ error: "no-key", env: process.env.VERCEL_ENV });
  calls = 0;
  try {
    const now = Date.now(), part = String(req.query.part || "stats"), out = { mode: process.env.NAVER_API_MODE === "legacy" ? "legacy" : "hub", at: new Date(now).toISOString() };
    const md = (t) => { const [, m, d] = day(t).split("-").map(Number); return [`${m}월 ${d}일`, `${d}일`]; };
    if (part === "stats") {
      const truth = (await Promise.all([0, 1, 2, 3, 4, 5].map((i) => call("농촌진흥청", 100, i * 100 + 1, "date")))).flat();
      const days = [0, 1, 2, 3, 4, 5].map((i) => day(now - i * 86400e3)), T = {};
      truth.forEach((it) => (T[day(at(it))] ||= new Set()).add(link(it)));
      const V = { base: ["농촌진흥청"], date: [md(now)[0], md(now - 86400e3)[0]].map((d) => `농촌진흥청 ${d}`), dayOnly: [md(now)[1], md(now - 86400e3)[1]].map((d) => `농촌진흥청 ${d}`),
        short: ["농진청"], org: ["국립농업과학원", "국립식량과학원", "국립원예특작과학원", "국립축산과학원", "농진청장", "농업기술센터", "농업기술원"].map((w) => `농촌진흥청 ${w}`),
        topic: ["기술", "농가", "개발", "품종", "스마트팜", "연구", "교육", "지원", "피해", "축산", "협약", "예산", "지역", "정부", "건강"].map((w) => `농촌진흥청 ${w}`) };
      const all = new Set(); out.truth = Object.fromEntries(days.map((d) => [d, T[d] ? T[d].size : 0])); out.v = {};
      for (const [k, qs] of Object.entries(V)) for (const q of qs) {
        const got = new Set((await sim(q)).map(link)), before = days.map((d) => [...(T[d] || [])].filter((l) => all.has(l)).length);
        got.forEach((l) => all.add(l));
        out.v[q] = { got: got.size, hit: days.map((d) => [...(T[d] || [])].filter((l) => got.has(l)).length), cum: days.map((d) => [...(T[d] || [])].filter((l) => all.has(l)).length) };
      }
    } else {
      out.v = {};
      for (const q of ["스마트팜", "인공지능", "가축분뇨", "공무원", "연구개발", "기후변화", "농업", "반도체"]) {
        const truth = (await call(q, 40, 1, "date")), w36 = new Set(truth.filter((it) => now - at(it) < 36 * 3600e3).map(link));
        const s = await sim(q), d = await sim(`${q} ${md(now)[0]}`), n36 = (a) => new Set(a.filter((it) => now - at(it) < 36 * 3600e3).map(link)).size;
        const hit = (a) => a.filter((it) => w36.has(link(it))).length;
        out.v[q] = { newest: w36.size, sim20: [hit(s.slice(0, 20)), n36(s.slice(0, 20))], sim60: [hit(s.slice(0, 60)), n36(s.slice(0, 60))], sim200: [hit(s), n36(s)], date60: [hit(d.slice(0, 60)), n36(d.slice(0, 60))], date200: [hit(d), n36(d)] };
      }
    }
    out.calls = calls; res.setHeader("Cache-Control", "s-maxage=600"); res.status(200).json(out);
  } catch (e) { res.status(502).json({ error: String(e.message).slice(0, 200), calls }); }
}
