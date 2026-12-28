// 네이버 뉴스 검색을 대신 불러오는 서버 기능 (Vercel)
// GET /api/news?q=검색어1,검색어2&ex=빼는말1,빼는말2  (검색어 최대 10개, 빼는 말 최대 10개)
// - 키는 Vercel 환경변수 NAVER_CLIENT_ID, NAVER_CLIENT_SECRET 에만 둔다 (코드·브라우저에 노출하지 않음)
// - 기본은 NAVER API HUB 방식. 예전 개발자센터 키를 쓸 때만 NAVER_API_MODE=legacy
// - 같은 소식을 다룬 기사는 하나로 묶고 매체 수(media)와 관련 기사(rel)를 붙여 돌려준다
// - 결과는 Vercel 캐시에 10분(새 규격부터는 30분) 보관해서 여러 사람이 열어도 네이버 호출은 적게 나간다
//
// 네이버 새 규격 (2027-01-25 16:00부터): 한 번에 20건 · 검색어당 200건 · 최신순 정렬 없음 · 하루 5,000회 · 1초 20회
// - 그 전까지는 지금처럼 최신순으로 받고, 시각이 되면 자동으로 새 방식(정확도순 20건씩 + 검색어에 날짜 붙이기)으로 바뀜
// - 환경변수 NAVER_SPEC=new 를 넣으면 미리 새 방식으로 돌려 볼 수 있음

const HUB = "https://naverapihub.apigw.ntruss.com/search/v1/news";
const LEGACY = "https://openapi.naver.com/v1/search/news.json";

export const PRESS = {
  "chosun.com": "조선일보", "joongang.co.kr": "중앙일보", "donga.com": "동아일보", "hani.co.kr": "한겨레", "khan.co.kr": "경향신문",
  "hankookilbo.com": "한국일보", "kmib.co.kr": "국민일보", "seoul.co.kr": "서울신문", "segye.com": "세계일보", "munhwa.com": "문화일보",
  "mk.co.kr": "매일경제", "hankyung.com": "한국경제", "sedaily.com": "서울경제", "mt.co.kr": "머니투데이", "edaily.co.kr": "이데일리",
  "fnnews.com": "파이낸셜뉴스", "asiae.co.kr": "아시아경제", "heraldcorp.com": "헤럴드경제", "etnews.com": "전자신문", "zdnet.co.kr": "지디넷코리아",
  "ddaily.co.kr": "디지털데일리", "yna.co.kr": "연합뉴스", "yonhapnewstv.co.kr": "연합뉴스TV", "newsis.com": "뉴시스", "news1.kr": "뉴스1",
  "kbs.co.kr": "KBS", "imbc.com": "MBC", "sbs.co.kr": "SBS", "jtbc.co.kr": "JTBC", "ytn.co.kr": "YTN", "mbn.co.kr": "MBN", "ichannela.com": "채널A",
  "nongmin.com": "농민신문", "agrinet.co.kr": "한국농어민신문", "aflnews.co.kr": "농수축산신문", "farminsight.net": "팜인사이트",
  "korea.kr": "대한민국 정책브리핑", "dongascience.com": "동아사이언스", "hellodd.com": "헬로디디", "bosa.co.kr": "보안뉴스",
  "spotvnews.co.kr": "스포티비뉴스", "osen.co.kr": "OSEN", "sportschosun.com": "스포츠조선", "isplus.com": "일간스포츠", "xportsnews.com": "엑스포츠뉴스",
};

// 같은 소식이 여러 개면 대표 기사를 고르는 순서 (숫자가 작을수록 먼저)
// 1: 통신사·지상파·종합편성·종합일간지·주요 경제지  2: 농업·과학·IT 전문지와 정책브리핑  3: 그 밖의 매체
const TIER1 = ["연합뉴스", "뉴시스", "뉴스1", "KBS", "MBC", "SBS", "YTN", "JTBC", "MBN", "채널A", "연합뉴스TV",
  "조선일보", "중앙일보", "동아일보", "한겨레", "경향신문", "한국일보", "국민일보", "서울신문", "세계일보", "문화일보",
  "매일경제", "한국경제", "서울경제", "머니투데이", "이데일리", "파이낸셜뉴스", "아시아경제", "헤럴드경제"];
const TIER2 = ["농민신문", "한국농어민신문", "농수축산신문", "팜인사이트", "대한민국 정책브리핑", "동아사이언스", "헬로디디", "전자신문", "지디넷코리아", "디지털데일리"];
export const tier = (src) => (TIER1.includes(src) ? 1 : TIER2.includes(src) ? 2 : 3);

export const clean = (s = "") => s.replace(/<[^>]+>/g, "").replace(/&quot;/g, '"').replace(/&apos;|&#39;/g, "'").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").trim();
export function press(url = "") {
  try {
    const h = new URL(url).hostname.replace(/^www\.|^m\.|^news\.|^biz\.|^sports\./, "");
    const k = Object.keys(PRESS).find((d) => h === d || h.endsWith("." + d));
    return k ? PRESS[k] : h.split(".")[0];
  } catch { return "뉴스"; }
}
function hash(s) { let h = 2166136261; for (const ch of s) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); }
// 제목 단어 (조사 '은·는·이·가·을·를·의·에·도·와·과·로'는 떼고 비교: '농촌진흥청은' = '농촌진흥청이')
const JOSA = /(으로|에서|에게|까지|부터|은|는|이|가|을|를|의|에|도|와|과|로)$/;
const words = (t) => new Set(t.replace(/[^\p{L}\p{N}\s]/gu, " ").split(/\s+/).map((w) => (w.length >= 3 ? w.replace(JOSA, "") : w)).filter((w) => w.length >= 2));
// 제목 단어가 3개 이상 겹치고, 짧은 쪽 제목의 60% 이상이 같으면 같은 소식으로 본다
function similar(a, b) { let n = 0; for (const w of a) if (b.has(w)) n++; return n >= 3 ? n / Math.min(a.size, b.size || 1) : 0; }

const NEW_SPEC_AT = Date.parse("2027-01-25T15:30:00+09:00"); // 바뀌는 시각보다 30분 먼저
export const newSpec = () => process.env.NAVER_SPEC === "new" || Date.now() >= NEW_SPEC_AT;
export const PAGE = 20; // 새 규격에서 한 번에 받을 수 있는 최대 건수
const HOUR = 3600 * 1000;
export const dayKey = (t) => new Date(t + 9 * HOUR).toISOString().slice(0, 10); // 한국 시간 기준 날짜
const dayWord = (t) => new Date(t + 9 * HOUR).getUTCDate() + "일"; // "28일"
const at = (it) => Date.parse(it.pubDate) || 0;

// 1초 20회 한도를 넘지 않게 호출 사이를 60ms씩 띄움 (새 규격에서만)
let slot = 0;
async function turn() { const now = Date.now(); slot = Math.max(now, slot + 60); if (slot > now) await new Promise((ok) => setTimeout(ok, slot - now)); }

export async function search(query, { id, secret, legacy }, { display = 40, start = 1 } = {}) {
  const fresh = newSpec();
  const url = `${legacy ? LEGACY : HUB}?query=${encodeURIComponent(query)}&display=${fresh ? Math.min(display, PAGE) : display}&start=${start}${fresh ? "" : "&sort=date"}`;
  const headers = legacy ? { "X-Naver-Client-Id": id, "X-Naver-Client-Secret": secret } : { "X-NCP-APIGW-API-KEY-ID": id, "X-NCP-APIGW-API-KEY": secret };
  for (let retry = 0; ; retry++) {
    if (fresh) await turn();
    const r = await fetch(url, { headers });
    if (r.status === 429 && retry < 2) { await new Promise((ok) => setTimeout(ok, 500 * (retry + 1))); continue; } // 잠깐 몰렸으면 쉬었다 다시
    if (!r.ok) throw new Error(`naver ${r.status}: ${(await r.text()).slice(0, 200)}`);
    const j = await r.json();
    return j.items || [];
  }
}

/* 새 규격용: 정확도순으로 20건씩 여러 쪽. 한 쪽에 since 이후 기사가 하나도 없으면 멈춤 */
export async function pages(query, opt, n, since = 0) {
  const out = [];
  for (let p = 0; p < n; p++) {
    const page = await search(query, opt, { display: PAGE, start: p * PAGE + 1 });
    out.push(...page);
    if (page.length < PAGE || !page.some((it) => at(it) >= since)) break;
  }
  return out;
}
/* 여러 검색을 한꺼번에: 일부가 실패해도 나머지는 살리고, 모두 실패하면 오류 */
export async function gather(jobs) {
  const rs = await Promise.allSettled(jobs), ok = rs.filter((r) => r.status === "fulfilled");
  if (!ok.length) throw rs[0].reason;
  return ok.flatMap((r) => r.value);
}

/* 검색어 하나의 최근 기사. 새 규격에서는 최신순이 없어서 '검색어 28일'처럼 날짜를 붙여 오늘 기사를 끌어올림 */
async function latest(word, opt) {
  if (!newSpec()) return search(word, opt);
  const now = Date.now(), since = now - 36 * HOUR, morning = new Date(now + 9 * HOUR).getUTCHours() < 12;
  const jobs = [pages(`${word} ${dayWord(now)}`, opt, 3, since), pages(word, opt, 3, since)];
  if (morning) jobs.push(pages(`${word} ${dayWord(now - 24 * HOUR)}`, opt, 2, since)); // 오전에는 오늘 기사가 적어서 어제 날짜도
  return gather(jobs);
}
/* 같은 검색어를 여러 사람이 다른 분야 구성으로 써도 네이버는 한 번만 부르게, 검색어별로 잠시 보관 */
const kept = new Map();
export const keepMs = () => (newSpec() ? 30 : 10) * 60000;
function latestKept(word, opt) {
  const had = kept.get(word);
  if (had && Date.now() - had.t < keepMs()) return had.p;
  const p = latest(word, opt); kept.set(word, { t: Date.now(), p });
  p.catch(() => { if (kept.get(word)?.p === p) kept.delete(word); }); // 실패는 보관하지 않음
  if (kept.size > 300) kept.delete(kept.keys().next().value);
  return p;
}

export function group(items, ex = [], dayMs = 36 * 3600 * 1000, now = Date.now()) {
  const exl = ex.map((e) => e.toLowerCase()).filter(Boolean);
  const seen = new Set(), list = [];
  for (const it of items) {
    const title = clean(it.title), desc = clean(it.description), link = it.originallink || it.link;
    const t = Date.parse(it.pubDate) || now;
    if (now - t > dayMs) continue;
    const low = (title + " " + desc).toLowerCase();
    if (exl.some((e) => low.includes(e))) continue;
    const key = title.replace(/\s+/g, "");
    if (seen.has(key)) continue; seen.add(key);
    list.push({ id: "n" + hash(link || title), title, desc, link: it.link || link, raw: link, src: press(it.originallink || it.link), t, w: words(title) });
  }
  list.sort((a, b) => b.t - a.t);
  const groups = [];
  for (const a of list) {
    const g = groups.find((x) => similar(x.head.w, a.w) >= 0.6);
    if (g) g.more.push(a); else groups.push({ head: a, more: [] });
  }
  return groups.map(({ head: first, more: rest }) => {
    // 대표 기사: 주요 언론사 먼저, 같은 등급이면 먼저 보도한 기사
    const all = [first, ...rest].sort((a, b) => tier(a.src) - tier(b.src) || a.t - b.t);
    const head = all[0], more = all.slice(1);
    const srcs = new Set(all.map((m) => m.src));
    const earliest = all.reduce((a, b) => (b.t < a.t ? b : a)); // 묶음 id는 가장 먼저 나온 기사 기준 (대표 기사가 바뀌어도 스크랩·읽음 유지)
    return { id: earliest.id, title: head.title, sum: head.desc, link: head.link, src: head.src, tier: tier(head.src), t: Math.max(...all.map((m) => m.t)),
      media: srcs.size > 1 ? srcs.size : 0, rel: more.slice(0, 5).map((m) => [m.src, m.title, m.link]), _links: all.map((m) => m.raw) };
  });
}

export default async function handler(req, res) {
  const id = process.env.NAVER_CLIENT_ID, secret = process.env.NAVER_CLIENT_SECRET;
  if (!id || !secret) return res.status(500).json({ error: "NAVER_CLIENT_ID / NAVER_CLIENT_SECRET 환경변수가 없어요" });
  // 검색어는 10개, 한 단어 30자까지 (주소에 아무 말이나 길게 넣어 네이버 호출 한도를 써 버리지 못하게)
  const words = (v) => [...new Set(String(v || "").split(",").map((s) => s.replace(/\s+/g, " ").trim().slice(0, 30)).filter(Boolean))].slice(0, 10);
  const q = words(req.query.q), ex = words(req.query.ex);
  if (!q.length) return res.status(400).json({ error: "검색어(q)가 필요해요" });
  try {
    const opt = { id, secret, legacy: process.env.NAVER_API_MODE === "legacy" };
    const res1 = await Promise.allSettled(q.map((w) => latestKept(w, opt)));
    const ok = res1.filter((r) => r.status === "fulfilled");
    if (!ok.length) { res.setHeader("Cache-Control", "no-store"); return res.status(502).json({ error: "naver: " + String(res1[0].reason && res1[0].reason.message || "fail").slice(0, 200) }); }
    // 검색어마다 번갈아 골라서 한 검색어(예: 인공지능)가 30개를 다 차지하지 않게
    const per = res1.map((r) => (r.status === "fulfilled" ? r.value : []));
    const kwLinks = per.map((items) => new Set(items.map((it) => it.originallink || it.link)));
    const pick = (dayMs) => {
      const G = group(per.flat(), ex, dayMs); // 검색어가 달라도 같은 소식이면 하나로 묶임
      const buckets = per.map(() => []);
      G.forEach((g) => { const i = kwLinks.findIndex((set) => g._links.some((l) => set.has(l))); buckets[Math.max(0, i)].push(g); });
      const out = [];
      for (let i = 0; out.length < 30 && buckets.some((bk) => i < bk.length); i++) for (const bk of buckets) if (bk[i] && out.length < 30) out.push(bk[i]);
      return out.sort((x, y) => y.t - x.t).map(({ _links, ...g }) => g);
    };
    // 보통은 최근 36시간 기사. 기사가 드문 분야(예: 가축분뇨)라서 5건이 안 되면 최근 7일까지 넓혀서 보여 줌
    let items = pick(undefined);
    const wide = items.length < 5;
    if (wide) items = pick(7 * 24 * 3600 * 1000);
    // 일부 검색어만 실패했으면 짧게만 캐시
    res.setHeader("Cache-Control", ok.length === q.length ? `s-maxage=${keepMs() / 1000}, stale-while-revalidate=1800` : "s-maxage=60");
    res.status(200).json({ items, wide, at: Date.now() });
  } catch (e) {
    res.status(502).json({ error: String(e.message || e) });
  }
}
