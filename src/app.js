/* DAILY BRIEFING 시안 — 공통 데이터와 동작 (PC·모바일 같이 씀) */
const PALETTE = [
  { c: "#1E8A4C", t: "#E3F3E8", k: "#17703D", h: "#BFE5CB", nm: "초록" },
  { c: "#0A8C8C", t: "#DDF2F1", k: "#08706F", h: "#BDE6E4", nm: "청록" },
  { c: "#5B47D6", t: "#ECE9FC", k: "#4A37C2", h: "#D9D2FA", nm: "보라" },
  { c: "#E2591B", t: "#FDEBE1", k: "#B5470F", h: "#FBD3BE", nm: "주황" },
  { c: "#D93A3A", t: "#FBE4E4", k: "#B42828", h: "#F6C9C9", nm: "빨강" },
  { c: "#B98200", t: "#FBF1D6", k: "#8A6100", h: "#F3DD9E", nm: "황토" },
  { c: "#2B67E0", t: "#E3ECFC", k: "#1F50B8", h: "#C7D8F8", nm: "파랑" },
  { c: "#C93E86", t: "#F9E3EF", k: "#A42D6B", h: "#F1C4DC", nm: "자주" },
];
const S = {
  mode: "basic", size: 1,
  cats: [
    { id: "agri", name: "농업·농촌", p: 0, count: 0, words: ["농촌진흥청"], ex: [] },
    { id: "sci", name: "과학·바이오", p: 1, count: 0, words: ["그린바이오"], ex: [] },
    { id: "it", name: "IT·AI", p: 2, count: 0, words: ["생성형 AI", "인공지능", "디지털 전환"], ex: ["AI 스피커"] },
  ],
  arts: [
    { id: "a1", cat: "agri", top: true, media: 12, title: "노지 스마트농업 시범지구 운영 결과 공개… 내년 확대 검토", src: "○○일보", time: "2시간 전",
      sum: "시범지구에서 확인된 생산성·노동력 변화와 확대 계획을 발표했다. 현장 농업인 의견 수렴 일정도 함께 안내했다.",
      relCount: 11, rel: [["△△신문", "노지 스마트농업 시범지구 성과… 확대 여부 관심"], ["□□경제", "\"스마트농업 시범지구, 내년 지역 늘린다\""], ["◇◇뉴스", "현장 농업인 \"인력 부담 줄었다\""]] },
    { id: "a2", cat: "agri", pick: 2, media: 7, title: "기후변화로 사과 재배지 북상… 품종 전환 논의 본격화", src: "△△신문", time: "4시간 전" },
    { id: "a3", cat: "it", pick: 3, title: "생성형 AI, 농업 현장 상담 서비스에 도입 확대", src: "□□경제", time: "5시간 전" },
    { id: "a4", cat: "sci", pick: 4, title: "그린바이오 산업 육성 R&D 예산안, 상임위 논의 시작", src: "◇◇뉴스", time: "6시간 전" },
    { id: "a5", cat: "agri", pick: 5, title: "청년농 정착 지원 제도 개선안 공개… 의견 수렴 착수", src: "○○일보", time: "8시간 전" },
    { id: "a6", cat: "agri", title: "가을철 과수 병해충 방제 요령 안내", src: "○○일보", time: "3시간 전" },
    { id: "a7", cat: "agri", title: "신품종 벼 현장 평가회… 농업인 반응 살펴", src: "☆☆농민신문", time: "7시간 전" },
    { id: "a8", cat: "sci", title: "유전자교정 작물 안전성 기준 마련 착수", src: "△△신문", time: "3시간 전" },
    { id: "a9", cat: "sci", title: "미생물 비료 실증 연구 성과 발표", src: "◇◇뉴스", time: "어제" },
    { id: "a10", cat: "it", title: "공공기관 AI 활용 가이드라인 개정안 공개", src: "◇◇뉴스", time: "3시간 전" },
    { id: "a11", cat: "it", title: "AI 반도체 국산화 지원 예산 확대", src: "□□경제", time: "어제" },
    { id: "a15", cat: "agri", media: 3, title: "스마트팜 청년 창업 지원 대상 확대", src: "□□경제", time: "1시간 전" },
    { id: "a16", cat: "agri", title: "가을 배추 작황 양호… 김장철 가격 안정 전망", src: "◇◇뉴스", time: "5시간 전" },
    { id: "a17", cat: "agri", title: "농촌 일손 돕기 주간 운영", src: "△△신문", time: "어제" },
    { id: "a18", cat: "sci", media: 4, title: "기능성 작물 품종 개발 성과 공개", src: "○○일보", time: "2시간 전" },
    { id: "a19", cat: "sci", title: "곤충 단백질 소재 산업화 시동", src: "□□경제", time: "어제" },
    { id: "a20", cat: "it", media: 5, title: "공공 데이터 개방 확대, 농업 데이터 포함", src: "◇◇뉴스", time: "1시간 전" },
    { id: "a21", cat: "it", title: "디지털 전환 교육 공무원 대상 확대", src: "△△신문", time: "6시간 전" },
    { id: "a22", cat: "it", title: "AI 기반 병해충 진단 앱 현장 보급", src: "농민신문", time: "어제" },
  ],
  read: new Set(),
  scrap: new Set(),
  team: [],
  sheet: null, draft: null,
};
const MODES = [["basic", "기본"], ["jogan", "조간"], ["digest", "다이제스트"]];
const SIZES = [[0.9, "작게"], [1, "보통"], [1.15, "크게"], [1.3, "아주 크게"]];
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"]/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[m]));
const cat = (id) => S.cats.find((c) => c.id === id);
const pal = (c) => PALETTE[c.p];
const cvars = (c) => { const p = pal(c); return `--c:${p.c};--t:${p.t};--k:${p.k};--h:${p.h}`; };
const artsOf = (id) => S.arts.filter((a) => (a.cats ? a.cats.includes(id) : a.cat === id));
const mins = (t) => /분 전/.test(t) ? parseInt(t) : /시간 전/.test(t) ? parseInt(t) * 60 : 1440;
const ICON = {
  dex: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H19v15H5.5A1.5 1.5 0 0 0 4 20.5z"/><path d="M4 20.5A1.5 1.5 0 0 0 5.5 22H19v-3"/><path d="M12 8.5l1 2 2.2.3-1.6 1.5.4 2.2-2-1-2 1 .4-2.2-1.6-1.5 2.2-.3z"/></svg>',
  star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/></svg>',
  share: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></svg>',
  refresh: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 0 1-15 6.7L3 16"/><path d="M3 12a9 9 0 0 1 15-6.7L21 8"/><path d="M21 3v5h-5"/><path d="M3 21v-5h5"/></svg>',
  today: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5h16v14H4z"/><path d="M8 9h8M8 13h8M8 17h5"/></svg>',
  grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>',
  gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1L7 17M17 7l2.1-2.1"/></svg>',
  team: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17" cy="9" r="2.6"/><path d="M15.5 14.3c3 .2 5.5 2.6 5.5 5.7"/></svg>',
  copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8" y="8" width="12" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h2"/></svg>',
  link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.1 0l3-3a5 5 0 0 0-7.1-7.1l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.1 0l-3 3a5 5 0 0 0 7.1 7.1l1.7-1.7"/></svg>',
  talk: '<svg viewBox="0 0 24 24" fill="none" stroke="#3B1E1E" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M12 4c-4.8 0-8.5 3-8.5 6.6 0 2.3 1.5 4.3 3.8 5.4L6.5 20l4-2.6c.5.1 1 .1 1.5.1 4.8 0 8.5-3 8.5-6.9S16.8 4 12 4z"/></svg>',
  check: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5 9-10"/></svg>',
};

/* 저장(이 브라우저에서만): 디자인·글자 크기만 기억 */
/* 날짜: 실제 오늘 */
const TODAY = new Date();
const todayKey = () => { const d = new Date(); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
// 밤새 켜 둔 화면은 날이 바뀐 뒤 다시 볼 때 새로 열어서 오늘 기사·출석·통계로 바꿈
const BOOT_DAY = todayKey();
const dayCheck = () => { if (document.visibilityState === "visible" && todayKey() !== BOOT_DAY) location.reload(); };
document.addEventListener("visibilitychange", dayCheck); setInterval(dayCheck, 10 * 60000);
const longDate = (d = new Date()) => `${d.getMonth() + 1}월 ${d.getDate()}일 ${WD_[d.getDay()]}요일`;
const dotDate = (d = new Date()) => `${d.getFullYear()}. ${d.getMonth() + 1}. ${d.getDate()}. ${WD_[d.getDay()]}요일`;
const WD_ = ["일", "월", "화", "수", "목", "금", "토"];

/* 저장(이 브라우저): 디자인·글자 크기·스크랩·오늘 읽은 기사·내 분야. 5단계에서 Supabase로 옮겨요 */
const STORE_KEY = "daily-briefing-v2"; // v1은 예시 데이터가 섞여 있어서 새로 시작
function loadPrefs() {
  try {
    const p = JSON.parse(localStorage.getItem(STORE_KEY) || "{}");
    if (MODES.some((m) => m[0] === p.mode)) S.mode = p.mode;
    if (SIZES.some((s) => s[0] === p.size)) S.size = p.size;
    if (Array.isArray(p.scrap)) S.scrap = new Set(p.scrap);
    if (p.saved && typeof p.saved === "object") S.saved = p.saved;
    if (p.readDay === todayKey() && Array.isArray(p.read)) S.read = new Set(p.read); else S.read = new Set();
    S.readDay = todayKey();
    // 예전 기본 분야(정책·제도 포함 4개)를 손대지 않고 쓰던 경우엔 새 기본 분야로 바꿈
    const oldDefault = !p.catsVer && Array.isArray(p.cats) && p.cats.map((c) => c.id).join() === "agri,sci,it,pol" && !p.cats.some((c) => c.user);
    if (Array.isArray(p.myTeams)) S.myTeams = p.myTeams.filter((t) => t && /^TEAM-[A-Z0-9]{4}-[A-Z0-9]{4}$/.test(t.code) && typeof t.token === "string"); // 동기화로 들어온 값도 모양을 확인 (화면 HTML에 그대로 들어가므로)
    if (typeof p.nick === "string") S.nick = p.nick;
    if (!oldDefault && Array.isArray(p.cats) && (p.cats.length || p.catsVer)) S.cats = p.cats.filter((c) => c && /^[A-Za-z0-9_-]{1,40}$/.test(c.id)).map((c) => ({ ...c, p: Number(c.p) || 0, count: artsOf(c.id).length }));
  } catch (e) {}
}
function savePrefs() {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify({ mode: S.mode, size: S.size, scrap: [...S.scrap], saved: Object.fromEntries([...S.scrap].filter((id) => S.saved[id]).map((id) => [id, S.saved[id]])), read: [...S.read], readDay: S.readDay || todayKey(), catsVer: 2, myTeams: S.myTeams, nick: S.nick,
      cats: S.cats.map(({ id, name, p, words, ex, user }) => ({ id, name, p, words, ex, user })) }));
  } catch (e) {}
  syncSoon(); // 동기화 코드가 있으면 곧 서버에도 저장
}

/* ── 기사 불러오기: /api/news (네이버 뉴스 검색) ──
   - 분야마다 검색어로 불러와 같은 소식은 묶어서 받음
   - 오늘 받은 기사는 이 브라우저에 보관해서 다음에 열 때 바로 보여 줌
   - 서버가 아직 없거나 실패하면 예시 기사를 그대로 둠 */
const NEWS_KEY = "daily-briefing-news";
S.live = false; S.saved = {};
function ago(t) {
  const m = Math.max(0, Math.round((Date.now() - t) / 60000));
  if (m < 1) return "방금"; if (m < 60) return `${m}분 전`; const h = Math.floor(m / 60); if (h < 24) return `${h}시간 전`; const d = Math.floor(h / 24); return d < 2 ? "어제" : `${d}일 전`;
}
function applyNews(byCat) {
  // 같은 기사가 여러 분야 검색어에 걸리면 그 분야들 모두에 보여 줌 (cats), 대표 분야(cat)는 첫 번째
  const arts = [];
  S.cats.forEach((c) => (byCat[c.id] || []).forEach((g) => {
    const had = arts.find((a) => a.id === g.id);
    if (had) { if (!had.cats.includes(c.id)) had.cats.push(c.id); return; }
    arts.push({ ...g, cat: c.id, cats: [c.id], time: ago(g.t), relCount: g.media > 1 ? g.media - 1 : (g.rel || []).length });
  }));
  S.arts = arts; rankArts();
  S.live = true;
}
// 오늘 꼭 볼 기사: 여러 매체가 다룬 소식 순, 같으면 주요 언론사 기사 먼저, 그다음 최신 순. 1위는 크게(요약·관련 기사), 2~5위는 번호 목록
function rankArts() {
  S.arts.forEach((a) => { delete a.top; delete a.pick; });
  const ranked = S.arts.filter((a) => !a.t || Date.now() - a.t < 36 * 3600e3).sort((a, b) => (b.media - a.media) || ((a.tier || 3) - (b.tier || 3)) || (b.t - a.t));
  ranked.slice(0, 5).forEach((a, i) => { if (i === 0) a.top = true; else a.pick = i + 1; });
  S.cats.forEach((c) => { c.count = artsOf(c.id).length; });
}
// 분야를 지우면 그 분야로만 모인 기사는 바로 빼고 순위를 다시 매김
function pruneArts() {
  S.arts.forEach((a) => { a.cats = (a.cats || [a.cat]).filter((id) => cat(id)); a.cat = a.cats[0]; });
  S.arts = S.arts.filter((a) => a.cats.length); rankArts();
}
let newsSeq = 0, lastByCat = {};
// 분야마다 따로 불러옴. 한 분야가 실패하거나 늦어도 나머지는 보여 주고, 실패한 분야는 직전 기사를 유지
// 더 나중에 시작한 불러오기가 있으면 이번 결과는 버림 (오래된 결과가 새 결과를 덮지 않게)
async function fetchNews() {
  const my = ++newsSeq, out = {};
  const rs = await Promise.allSettled(S.cats.map(async (c) => {
    const q = (c.words || []).join(","); if (!q) { out[c.id] = []; return; }
    const ctl = new AbortController(); const tm = setTimeout(() => ctl.abort(), 12000);
    try {
      const r = await fetch(`/api/news?q=${encodeURIComponent(q)}&ex=${encodeURIComponent((c.ex || []).join(","))}`, { signal: ctl.signal });
      if (!r.ok) throw new Error(r.status);
      out[c.id] = (await r.json()).items || [];
    } catch (e) { if (lastByCat[c.id]) out[c.id] = lastByCat[c.id]; throw e; } finally { clearTimeout(tm); }
  }));
  if (my !== newsSeq) throw Object.assign(new Error("stale"), { stale: true });
  if (rs.every((r) => r.status === "rejected")) throw new Error("all failed");
  lastByCat = { ...lastByCat, ...out };
  try { localStorage.setItem(NEWS_KEY, JSON.stringify({ day: todayKey(), at: Date.now(), byCat: out })); } catch (e) {}
  return out;
}
function loadCachedNews() {
  try { const c = JSON.parse(localStorage.getItem(NEWS_KEY) || "null"); if (c && c.day === todayKey()) { lastByCat = c.byCat || {}; applyNews(c.byCat); NEWS_AT = c.at || 1; return true; } } catch (e) {}
  return false;
}
/* 스크랩한 기사는 다음 날에도 보이게 따로 보관 */
function rememberScrap(id) { const a = S.arts.find((x) => x.id === id); if (a) S.saved[id] = { id: a.id, cat: a.cat, title: a.title, src: a.src, link: a.link, t: a.t, time: a.time }; }
function scrapList() { return [...S.scrap].reverse().map((id) => S.arts.find((a) => a.id === id) || S.saved[id]).filter(Boolean).map((a) => ({ ...a, time: a.t ? ago(a.t) : a.time })); }
/* 새로고침: 다시 불러와서 새로 생긴 기사 수를 알려 줌 */
let NEWS_AT = 0; // 마지막으로 서버에서 기사를 받은 시각
function newPill(app, n) {
  $$(".newpill", app).forEach((x) => x.remove());
  const p = document.createElement("button"); p.type = "button"; p.className = "newpill"; p.dataset.gonew = ""; p.textContent = `새 기사 ${n}건 · 분야별에서 보기`; app.append(p);
  setTimeout(() => p.remove(), 5000); setTimeout(() => S.arts.forEach((a) => delete a.fresh), 2500);
}
async function refreshNews(app, btn, rerender, onNew) {
  btn.classList.remove("spin"); void btn.offsetWidth; btn.classList.add("spin");
  const before = new Set(S.arts.map((a) => a.id));
  fetchStats(true).then(rerender);
  try {
    applyNews(await fetchNews()); NEWS_AT = Date.now();
    const fresh = S.arts.filter((a) => !before.has(a.id));
    fresh.forEach((a) => { a.fresh = true; });
    rerender();
    if (!fresh.length) { toast(app, "새 기사가 없어요 · 방금 확인했어요"); return; }
    newPill(app, fresh.length);
  } catch (e) { if (!e.stale) toast(app, "기사를 불러오지 못했어요 · 잠시 뒤 다시 눌러 주세요"); }
}
/* 다른 앱을 쓰다 돌아왔을 때: 마지막으로 불러온 지 10분이 지났으면 조용히 새로고침
   (새 기사가 있을 때만 '새 기사 N건' 알림, 없으면 아무 표시 없음) */
const AUTO_REFRESH_MS = 10 * 60000;
let autoBusy = false;
async function autoRefresh(rerender) {
  if (document.visibilityState !== "visible" || autoBusy || Date.now() - NEWS_AT < AUTO_REFRESH_MS) return; // 한 번도 못 받았으면(NEWS_AT=0) 바로 다시 시도
  autoBusy = true;
  const app = document.getElementById("app"), before = new Set(S.arts.map((a) => a.id));
  try {
    fetchStats(true).then(rerender);
    applyNews(await fetchNews()); NEWS_AT = Date.now();
    const fresh = S.arts.filter((a) => !before.has(a.id));
    fresh.forEach((a) => { a.fresh = true; });
    rerender();
    if (fresh.length && app) newPill(app, fresh.length);
  } catch (e) { /* 조용히 넘어감: 다음에 돌아올 때 다시 시도 */ }
  autoBusy = false;
}
/* 처음 열 때: 보관된 오늘 기사 → 바로 표시, 그 뒤 서버에서 최신으로 */
async function bootNews(rerender) {
  loadCachedNews(); rerender();
  fetchStats().then(rerender);
  try { applyNews(await fetchNews()); NEWS_AT = Date.now(); rerender(); } catch (e) { /* 서버 준비 전에는 예시 기사 유지 */ }
  document.addEventListener("visibilitychange", () => autoRefresh(rerender));
  window.addEventListener("pageshow", (e) => { if (e.persisted) autoRefresh(rerender); }); // 뒤로가기 캐시에서 돌아온 경우
}

function applyAppVars(app) {
  app.dataset.mode = S.mode;
  app.style.setProperty("--s", S.size);
  if (S.size >= 1.15) app.dataset.big = ""; else delete app.dataset.big;
}

/* 공통 조각 */
const chipCat = (c) => `<span class="chip cat" style="${cvars(c)}">${esc(c.name)}</span>`;
function itemHTML(a, opts = {}) {
  const c = cat(a.cat) || { id: "etc", name: "지운 분야", p: 6 }, r = S.read.has(a.id);
  const meta = r ? `읽음 · ${esc(a.src)}` : `${opts.chip === false ? "" : chipCat(c)}${esc(a.src)} · ${esc(a.time)}${a.media ? ` · ${a.media}개 매체` : ""}`;
  return `<article class="it${r ? " read" : ""}${a.fresh ? " fresh" : ""}" data-aid="${a.id}" data-card style="${cvars(c)}">${opts.n ? `<div class="n">${opts.n}</div>` : ""}
    <div class="b"><button type="button" class="t" data-open="${a.id}">${esc(a.title)}</button><div class="m">${meta}</div></div>
    <div class="ibs"><button type="button" class="ib" data-scrap="${a.id}" aria-pressed="${S.scrap.has(a.id)}" aria-label="스크랩">${ICON.star}</button><button type="button" class="ib" data-share="${a.id}" aria-label="공유">${ICON.share}</button></div></article>`;
}
// 링크는 http(s)만 (javascript: 같은 주소가 섞여 들어와도 열리지 않게)
const safeUrl = (u) => { try { const x = new URL(String(u || "")); return /^https?:$/.test(x.protocol) ? x.href : ""; } catch (e) { return ""; } };
const relCount = (a) => a.relCount != null ? a.relCount : (a.rel || []).length;
function topHTML(withRel = true) {
  const a = S.arts.find((x) => x.top); if (!a) return `<div class="none">오늘 기사를 불러오는 중이에요</div>`;
  const c = cat(a.cat) || { id: "etc", name: "지운 분야", p: 6 }, rels = a.rel || [], n = relCount(a), more = n - rels.length;
  const rel = withRel && rels.length ? `<div class="relbox${S.relOpen && !FX.relAnim ? " open" : ""}"><div class="relin">${rels.map(([m, t]) => `<div><span>${esc(m)}</span>${esc(t)}</div>`).join("")}${more > 0 ? `<div style="color:var(--faint)">외 ${more}건</div>` : ""}</div></div>` : "";
  const info = `${esc(a.src)} · ${a.time}${n ? ` · 관련 ${n}건` : ""}`;
  return `<article class="top" data-card><div style="display:flex;gap:5px;flex-wrap:wrap;align-items:center">${a.media ? `<span class="chip issue">이슈 · <b class="num">${a.media}</b>개 매체</span>` : ""}${chipCat(c)}</div>
    <button type="button" class="t" data-open="${a.id}" style="background:none;border:none;padding:0;text-align:left;color:inherit">${esc(a.title)}</button>
    ${a.sum ? `<p class="sum">${esc(a.sum)}</p>` : ""}
    <div class="m">${withRel && rels.length ? `<button type="button" class="relbtn" data-rel aria-expanded="${!!S.relOpen}" style="margin-right:auto">${info} <span>${S.relOpen ? "▴" : "▾"}</span></button>` : `<span style="margin-right:auto">${info}</span>`}
      <button type="button" class="ib" data-scrap="${a.id}" aria-pressed="${S.scrap.has(a.id)}" aria-label="스크랩">${ICON.star}</button>
      <button type="button" class="ib" data-share="${a.id}" aria-label="공유">${ICON.share}</button></div>${rel}</article>`;
}
function secHTML(c, limit = 2, edit = false) {
  const list = artsOf(c.id).filter((a) => !a.top).slice(0, limit);
  const body = list.length ? list.map((a) => itemHTML(a, { chip: false })).join("") : `<div class="empty">${!S.live ? `검색어(${esc((c.words || []).join(", ") || "-")})로 기사를 찾아 여기에 모아요.` : c.count ? "이 분야 기사는 위 '오늘 꼭 볼 기사'에 있어요." : `오늘은 아직 새 기사가 없어요 · 검색어: ${esc((c.words || []).join(", ") || "-")}`}</div>`;
  return `<section class="sec" style="${cvars(c)}"><div class="sec-h"><span class="nm">${esc(c.name)}</span><span class="ct">새 기사 ${c.count}</span>${edit ? `<button type="button" class="more" data-edit="${c.id}" style="margin-left:auto">수정</button><button type="button" class="more" data-more="${c.id}" style="margin-left:10px">전체 ›</button>` : `<button type="button" class="more" data-more="${c.id}">전체 ›</button>`}</div>${body}</section>`;
}
function attHTML() {
  const n = Math.min(3, S.read.size);
  return `<div class="att"><div class="dots">${[0, 1, 2].map((i) => `<i class="${i < n ? "on" : ""}"></i>`).join("")}</div><span>${n >= 3 ? "<b>오늘 출석 완료</b>" : `출석까지 <b>${3 - n}개</b>`}</span></div>`;
}

/* 시트 */
const findArt = (id) => S.arts.find((x) => x.id === id) || S.saved[id];
function shareText(a) {
  const d = a.t ? new Date(a.t) : new Date();
  return `□ ${a.title}\n - ${a.src}, ${d.getMonth() + 1}.${d.getDate()}.${a.media > 1 ? ` (${a.media}개 매체 보도)` : ""}${a.link ? `\n - ${a.link}` : ""}`;
}
function shareSheet(id) {
  const a = findArt(id); if (!a) return "";
  const canShare = !!navigator.share;
  return `<div class="grab"></div><div class="sh-head"><h2>이 기사 공유</h2><button type="button" class="x" data-close>닫기</button></div>
    <div class="share-g">
      <button type="button" data-copy="kakao" data-sid="${a.id}"><span class="ic" style="background:#FEE500">${ICON.talk}</span>${kakaoOn() || !canShare ? "카카오톡" : "카카오톡·앱으로"}</button>
      <button type="button" data-copy="msg" data-sid="${a.id}"><span class="ic" style="background:#E6F7EE;color:#11804A">${ICON.copy}</span>메신저용 복사</button>
      <button type="button" data-copy="link" data-sid="${a.id}"><span class="ic" style="background:#F1F3F7;color:#46546B">${ICON.link}</span>링크 복사</button>
      <button type="button" data-copy="team" data-sid="${a.id}"><span class="ic" style="background:#E8EFFF;color:#1D4ED8">${ICON.team}</span>팀에 담기</button>
    </div>
    <div class="copybox"><b>메신저용 복사 — 네이버웍스 등 어디든 붙여넣기</b><pre id="copytext">${esc(shareText(a))}</pre></div>
    ${canShare || kakaoOn() ? "" : `<div class="st-note small" style="text-align:center">PC에서는 '메신저용 복사' 후 카카오톡 PC에 붙여넣어 주세요.</div>`}`;
}
const KW_MAX = 10; // 분야마다 검색어 최대 개수 (검색어 하나당 네이버 검색 1번)
function pushWord(list, v, app) {
  // 쉼표로 여러 개를 한 번에 넣어도 하나씩 나눠서 넣음
  const parts = v.split(/[,，、]/).map((x) => x.trim()).filter(Boolean);
  if (parts.length > 1) return parts.map((x) => pushWord(list, x, app)).some(Boolean);
  v = v.trim(); if (!v) return false;
  if (list.includes(v)) { toast(app, "이미 있는 말이에요"); return false; }
  if (list.length >= KW_MAX) { toast(app, `분야마다 ${KW_MAX}개까지 넣을 수 있어요`); return false; }
  list.push(v); return true;
}
function addSheet() {
  const d = S.draft, editing = !!d.id, used = new Set(S.cats.filter((c) => c.id !== d.id).map((c) => c.p));
  const p = PALETTE[d.p];
  return `<div class="grab"></div><div class="sh-head"><h2>${editing ? "분야 수정" : "분야 추가"}</h2><button type="button" class="x" data-close>취소</button></div>
    <label class="lbl" for="f-name">분야 이름</label>
    <input class="fld" id="f-name" value="${esc(d.name)}" placeholder="예: 스마트팜, 반려동물" autocomplete="off">
    <div style="display:flex;flex-direction:column;gap:8px"><span class="lbl">검색어 <small>· 하나라도 들어간 기사를 모아요 (${d.words.length}/${KW_MAX})</small></span>
      <div class="kws">${d.words.map((w, i) => `<button type="button" class="kw" data-delkw="${i}" aria-label="${esc(w)} 지우기">${esc(w)} <span style="opacity:.6">×</span></button>`).join("")}${d.words.length < KW_MAX ? `<form class="kwf" data-kwf><input class="kw-in" id="f-kw" placeholder="+ 검색어" enterkeyhint="done" autocomplete="off"><button type="submit" class="kw-add">추가</button></form>` : `<span class="kw-max">검색어는 ${KW_MAX}개까지예요</span>`}</div>
      <div class="kws"><span class="lbl" style="font-weight:500">빼는 말</span>${d.ex.map((w, i) => `<button type="button" class="kw ex" data-delex="${i}">${esc(w)} ×</button>`).join("")}<form class="kwf" data-kwf><input class="kw-in" id="f-ex" placeholder="+ 빼는 말" enterkeyhint="done" autocomplete="off"><button type="submit" class="kw-add">추가</button></form></div></div>
    <div style="display:flex;flex-direction:column;gap:8px"><span class="lbl">분야 색 <small>· 이미 쓰는 색은 고를 수 없어요</small></span>
      <div class="sw">${PALETTE.map((q, i) => `<button type="button" style="--c:${q.c}" data-pick="${i}" aria-pressed="${i === d.p}" aria-label="${q.nm}${used.has(i) ? " (사용 중)" : ""}" ${used.has(i) ? "disabled" : ""}>${i === d.p ? ICON.check : ""}</button>`).join("")}</div></div>
    <div style="display:flex;flex-direction:column;gap:6px"><span class="lbl">미리 보기</span>
      ${secPreview({ name: d.name || "새 분야", p: d.p, count: 0 })}</div>
    <button type="button" class="cta" data-addcat ${d.name.trim() && d.words.length ? "" : "disabled"}>${editing ? "저장" : "이 분야 추가"}</button>
    ${editing ? `<button type="button" class="delcat${d.askDel ? " ask" : ""}" data-delask>${d.askDel ? "한 번 더 누르면 삭제돼요 (스크랩은 남아요)" : "이 분야 삭제"}</button>` : ""}`;
}
function secPreview(c) { return `<section class="sec" style="${cvars(c)}"><div class="sec-h"><span class="nm">${esc(c.name)}</span><span class="ct">미리 보기</span></div><div class="empty">${S.draft.words.length ? `"${esc(S.draft.words.join('", "'))}"${S.draft.ex.length ? ` (빼는 말: ${esc(S.draft.ex.join(", "))})` : ""}로 찾은 기사가 여기에 모여요.` : "검색어를 하나 이상 넣어 주세요."}</div></section>`; }

function openSheet(app, kind, arg) {
  S.sheet = { kind, arg };
  if (kind === "edit") { const c = cat(arg); S.draft = { id: c.id, name: c.name, words: (c.words || []).slice(), ex: (c.ex || []).slice(), p: c.p }; }
  if (kind === "add") { const used = new Set(S.cats.map((c) => c.p)); S.draft = { name: "", words: [], ex: [], p: PALETTE.findIndex((_, i) => !used.has(i)) }; if (S.draft.p < 0) S.draft.p = 0; }
  renderSheet(app);
}
function renderSheet(app) {
  dexCardStop(); // 움직이는 도감 카드 정리
  const old = $(".sheet", app); if (old && S.sheet) S.sheet.scroll = old.scrollTop;
  $$(".dim, .sheet", app).forEach((n) => n.remove());
  if (!S.sheet) return;
  const dim = document.createElement("div"); dim.className = "dim"; dim.dataset.close = "";
  const sh = document.createElement("section"); sh.className = "sheet"; sh.setAttribute("role", "dialog"); sh.setAttribute("aria-modal", "true");
  const k = S.sheet.kind;
  sh.innerHTML = k === "share" ? shareSheet(S.sheet.arg) : k === "dex" ? dexSheet(S.sheet.arg) : k.startsWith("team") || k === "invite" ? teamSheet(k, S.sheet.arg) : k.startsWith("sync") ? syncSheet(k) : k === "statDay" ? statDaySheet(S.sheet.arg) : k === "statNeg" ? statNegSheet() : k === "rules" ? rulesSheet() : addSheet();
  const keep = S.sheet.scroll || 0; requestAnimationFrame(() => { sh.scrollTop = keep; });
  app.append(dim, sh);
  if (k === "dex" && sh.querySelector(".dxc")) { sh.classList.add("dxc-sheet"); dim.classList.add("dxc-dim"); sh.setAttribute("aria-label", "도감 카드"); dexCardMount(sh); }
}
function closeSheet(app) { S.sheet = null; S.draft = null; renderSheet(app); }
function toast(app, msg, ms = 2200) {
  $$(".toast", app).forEach((t) => t.remove());
  const t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); t.textContent = msg; app.append(t);
  setTimeout(() => t.remove(), ms);
}

/* 오프닝: 처음 열 때만. 탐정새싹 뒤에서 기사 카드가 크게 돌아 나와 분야 폴더 4개로 쏟아져 들어감
   - 폴더는 4개 고정. 분야 4개 이하면 분야마다 폴더 하나(남는 폴더는 빈 회색), 5개 이상이면 넷째 폴더에 나머지를 합쳐 '그 외 N개'
   - 폴더 숫자 = 그 분야에서 실제 모은 기사 수 → 폴더 숫자 합 = 아래 전체 건수
   - 날아가는 카드는 최대 48장, 나머지는 숫자만 올림. 화면을 누르면 건너뜀. 움직임 줄이기 설정이면 숫자만 바로 채움 */
const hexMix = (a, b, t) => "#" + [1, 3, 5].map((i) => Math.round(parseInt(a.substr(i, 2), 16) * (1 - t) + parseInt(b.substr(i, 2), 16) * t).toString(16).padStart(2, "0")).join("");
const FOLDER_GRAY = { f1: "#A2AAB8", f2: "#6F7889", b1: "#E4E7ED", b2: "#C3C9D4", c: "#7D8698", k: "#5A6475" };
function introFolders() {
  const col = (c) => { const p = pal(c) || PALETTE[0]; return { f1: hexMix(p.c, "#ffffff", 0.2), f2: hexMix(p.c, "#000000", 0.14), b1: hexMix(p.h, "#ffffff", 0.3), b2: p.h, c: p.c, k: p.k }; };
  const f = S.cats.slice(0, 4).map((c) => ({ ids: [c.id], n: c.name, cnt: c.count || 0, ...col(c) }));
  if (S.cats.length > 4) { const r = S.cats.slice(3); f[3] = { ids: r.map((c) => c.id), n: `그 외 ${r.length}개`, cnt: r.reduce((s, c) => s + (c.count || 0), 0), ...FOLDER_GRAY }; }
  while (f.length < 4) f.push({ ids: [], n: "", cnt: 0, ...FOLDER_GRAY });
  return f;
}
function playIntro(app, onDone) {
  $$(".intro", app).forEach((n) => n.remove());
  const el = document.createElement("div"); el.className = "intro"; el.setAttribute("role", "status"); el.setAttribute("aria-label", "내가 설정한 분야대로 오늘 기사를 정리하는 중");
  el.innerHTML = `<div class="in-top"><div class="date">${longDate()}</div><div class="big">DAILY<br> <b>BRIEFING</b></div>
    <div class="in-stage" aria-hidden="true">${IMG.s_detective ? `<img class="in-sprout" src="${IMG.s_detective}" alt="">` : ""}</div>
    <div class="in-msg">내가 설정한 분야대로 기사를 정리하고 있어요</div><div class="in-sub">기사 <em>0</em>건 정리하는 중</div></div>
    <div class="foot"><div class="bar"><i></i></div>처음 열 때만 보여요 · 누르면 넘어가요</div>`;
  app.append(el);
  const stage = $(".in-stage", el), bar = $(".bar i", el), num = $(".in-sub em", el);
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let ended = false;
  const end = () => { if (ended) return; ended = true; el.classList.add("out"); setTimeout(() => { el.remove(); onDone && onDone(); }, 380); };
  el.addEventListener("click", end);
  const start = () => {
    if (ended) return;
    const F = introFolders(), W = stage.clientWidth || 315, fw = 70, gap = (W - fw * 4) / 5, fx = F.map((_, i) => gap + i * (fw + gap));
    stage.insertAdjacentHTML("beforeend", F.map((f, i) => `<div class="in-fs" style="left:${fx[i] + 6}px"></div>
      <div class="in-fb" style="left:${fx[i]}px"><svg viewBox="0 0 70 62"><defs><linearGradient id="inb${i}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${f.b1}"/><stop offset="1" stop-color="${f.b2}"/></linearGradient></defs><path d="M0 9Q0 1 8 1H24Q29 1 32 5L35.5 10H62Q70 10 70 18V54Q70 62 62 62H8Q0 62 0 54Z" fill="url(#inb${i})"/></svg></div>
      <div class="in-ff" style="left:${fx[i]}px"><svg viewBox="0 0 70 46"><defs><linearGradient id="inf${i}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${f.f1}"/><stop offset="1" stop-color="${f.f2}"/></linearGradient></defs><rect width="70" height="46" rx="10" fill="url(#inf${i})"/><path d="M4 44C26 40 52 37 70 22V36Q70 46 60 46H10Q6 46 4 44Z" fill="#fff" opacity=".1"/><path d="M9 2.2H61" stroke="#fff" stroke-opacity=".35" stroke-width="1.2" stroke-linecap="round"/></svg><span>0</span></div>
      <div class="in-fn" style="left:${fx[i] - 3}px;color:${f.k}">${esc(f.n)}</div>`).join(""));
    const fronts = $$(".in-ff", stage), cnt = [0, 0, 0, 0];
    const q = []; F.forEach((f, i) => { for (let j = 0; j < f.cnt; j++) q.push(i); });
    for (let i = q.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [q[i], q[j]] = [q[j], q[i]]; }
    const total = q.length; let done = 0;
    const finish = () => { if (ended) return; $(".in-msg", el).textContent = "정리 끝! 오늘 기사를 보여드릴게요"; $(".in-sub", el).innerHTML = `분야 ${S.cats.length}곳 · 기사 <em>${total}</em>건`; el.classList.add("done"); setTimeout(end, reduce ? 500 : 900); };
    if (!total) { bar.style.width = "100%"; return finish(); }
    const land = (i) => { if (ended) return; cnt[i]++; done++; const f = fronts[i]; $("span", f).textContent = cnt[i]; f.classList.remove("bump"); void f.offsetWidth; f.classList.add("bump");
      num.textContent = done; bar.style.width = (done / total * 100) + "%"; if (done === total) finish(); };
    if (reduce) { q.forEach(land); return; }
    const R = (a, b) => a + Math.random() * (b - a), bez = (p, t) => { const u = 1 - t; return [0, 1].map((k) => u * u * u * p[0][k] + 3 * u * u * t * p[1][k] + 3 * u * t * t * p[2][k] + t * t * t * p[3][k]); };
    const reach = Math.min(175, W / 2 - 20);
    const fly = (i) => {
      const c = document.createElement("i"); c.className = "in-card"; c.style.setProperty("--c", F[i].c); c.innerHTML = "<b></b><s></s><s></s>"; stage.append(c);
      const tx = fx[i] + 8 + R(-6, 6), side = Math.random() < 0.5 ? -1 : 1, sx = W / 2 - 27 + R(-10, 10), sy = 70 + R(-10, 10);
      const wide = R(reach * 0.6, reach), top = R(-55, -5), spin = R(-30, 30), sz = R(0.75, 1.05), dur = R(1050, 1500), N = 24, kf = [];
      const A = [[sx, sy], [sx + side * R(0, 30), top], [sx + side * wide, top + R(-10, 10)], [sx + side * wide, R(40, 90)]];
      const B = [A[3], [A[3][0], R(120, 160)], [tx, R(100, 130)], [tx, 196]];
      for (let s = 0; s < N; s++) { const t = s / N, seg = t < 0.55 ? A : B, tt = t < 0.55 ? t / 0.55 : (t - 0.55) / 0.45, [x, y] = bez(seg, tt);
        const rot = (t < 0.55 ? side * (-14 + 28 * tt) : side * 14 * (1 - tt)) + spin * Math.sin(t * Math.PI * 3) * (1 - t), sc = (t < 0.15 ? 0.7 + 2 * t : t > 0.9 ? 1 - (t - 0.9) * 1.2 : 1) * sz;
        kf.push({ transform: `translate(${x}px,${y}px) rotate(${rot}deg) scale(${sc})`, opacity: t < 0.08 ? t / 0.08 : 1, offset: t }); }
      kf.push({ transform: `translate(${tx}px,222px) scale(${0.86 * sz})`, opacity: 1, offset: 1 });
      const an = c.animate(kf, { duration: dur, easing: "cubic-bezier(.45,.05,.35,1)", fill: "forwards" });
      setTimeout(() => c.classList.add("tag"), dur * 0.42);
      an.onfinish = () => { c.remove(); land(i); };
    };
    const show = Math.min(total, 48);
    let k = 0;
    const next = () => { if (ended || k >= total) return; if (k < show) fly(q[k]); else land(q[k]); k++; setTimeout(next, k < show ? (k < 6 ? 110 : 38) : 25); };
    next();
  };
  /* 저장된 기사가 없으면(처음 여는 날) 기사가 들어올 때까지 최대 2.5초 기다렸다가 시작 */
  const has = () => S.cats.some((c) => c.count > 0);
  if (has()) setTimeout(start, 250);
  else { const t0 = Date.now(), poll = setInterval(() => { if (has() || Date.now() - t0 > 2500) { clearInterval(poll); start(); } }, 150); }
}

/* 공통 클릭 처리 */
/* 연속 출석: 마지막 출석일과 오늘 사이에 빠진 평일이 없으면 이어짐 (주말·공휴일은 빼고 셈) */
const HOLIDAYS = new Set(["2026-12-25", "2027-1-1", "2027-2-8", "2027-2-9", "2027-3-1", "2027-3-3", "2027-5-5", "2027-5-13", "2027-6-3", "2027-8-16", "2027-9-14", "2027-9-15", "2027-9-16", "2027-10-4", "2027-10-11", "2027-12-27"]);
const restDay = (d) => d.getDay() === 0 || d.getDay() === 6 || HOLIDAYS.has(`${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`);
function gapOk(lastKey) {
  if (!lastKey) return false;
  const [y, m, dd] = lastKey.split("-").map(Number), d = new Date(y, m - 1, dd), t = new Date(); t.setHours(0, 0, 0, 0);
  for (d.setDate(d.getDate() + 1); d < t; d.setDate(d.getDate() + 1)) if (!restDay(d)) return false;
  return true;
}
/* 화면에 보이는 연속 출석: 평일을 빠진 뒤로는 다음 출석 전이라도 0으로 */
const streakNow = () => (DEX.last === todayKey() || gapOk(DEX.last) ? DEX.streak : 0);
/* 기사 하나 읽음 → 하루 3개면 출석. 오늘·분야별·스크랩·팀 스크랩함·통계 어디서 열어도 똑같이 셈 */
function markRead(app, id) {
  if (S.readDay !== todayKey()) { S.read = new Set(); S.readDay = todayKey(); } // 밤새 켜 둔 화면: 날이 바뀌면 오늘 읽음을 새로 셈
  const was = S.read.has(id), before = S.read.size; S.read.add(id); savePrefs(); if (!was) { DEX.reads += 1; saveDex(); }
  if (!was) { FX.read = id; if (before < 3) FX.att = S.read.size; }
  if (!was && S.read.size >= 3 && DEX.last !== todayKey()) { // 출석은 하루 한 번 (다른 기기에서 이미 했으면 넘어감)
    FX.attDone = true;
    const now = new Date(), hatches = [];
    DEX.streak = gapOk(DEX.last) ? DEX.streak + 1 : 1; DEX.days += 1; DEX.last = todayKey();
    if (now.getDay() === 5 && now.getHours() >= 17) DEX.fri += 1; // 금요일 저녁 출석
    if (now.getHours() < 8) { DEX.early = gapOk(DEX.earlyLast) ? DEX.early + 1 : 1; DEX.earlyLast = todayKey(); } else if (!restDay(now)) DEX.early = 0; // 아침 8시 전 연속 출석 (주말·공휴일에 늦게 와도 끊기지 않음)
    goldTick(hatches);
    const pool = DEX.items.filter((x) => !owned(x) && x.kind !== "legend" && x.img);
    let msg = "";
    if (DEX.days === 1) { const w = DEX.items.find((x) => x.id === "i-wave"); if (w && !owned(w)) { w.got = md(new Date()); hatches.unshift(w.id); } }
    else if (DEX.days % 5 === 0) {
      const rl = Math.random() < GOLD_RAND ? randLegend(now) : null;
      if (rl && giveGold(rl.id, true)) hatches.push("!found");
      else { const nx = pool[Math.floor(Math.random() * pool.length)]; if (nx) { nx.got = md(new Date()); nx.line = nx.line || "오늘 출석으로 만난 새 친구예요."; hatches.unshift(nx.id); } else msg = "오늘 출석 완료! 이삭이가 새 친구를 준비하고 있어요 · 조금만 기다려 주세요"; }
    } else msg = friendsLeft() ? `오늘 출석 완료! 다음 친구까지 출석 ${5 - (DEX.days % 5)}일` : "오늘 출석 완료! 이삭이가 새 친구를 준비하고 있어요";
    saveDex();
    if (hatches.length) FX.hatch = hatches; else if (msg) toast(app, msg);
  }
  return was;
}
function bindCommon(app, rerender) {
  /* 같은 브라우저에 탭이 두 개 열려 있을 때: 다른 탭이 기록을 바꾸면 이 탭도 다시 읽음
     (안 그러면 이 탭의 예전 기록으로 덮어써서, 동기화가 그걸 '지운 것'으로 보고 모든 기기에서 지움) */
  window.addEventListener("storage", (e) => { if (e.key === STORE_KEY || e.key === DEX_KEY) { loadPrefs(); loadDex(); rerender(); } });
  /* 링크로 바로 여는 기사(통계·팀 스크랩함): 링크는 그대로 열고 읽음만 셈 */
  app.addEventListener("click", (e) => {
    const a = e.target.closest("a[data-rd]"); if (!a || !app.contains(a)) return;
    markRead(app, a.dataset.rd); setTimeout(rerender, 0);
  });
  /* 기사 카드: 제목뿐 아니라 요약·빈 곳을 눌러도 기사 열기 (별·공유·관련 기사 버튼은 제외, 글자 드래그 중이면 무시) */
  app.addEventListener("click", (e) => {
    const card = e.target.closest("[data-card]"); if (!card || !app.contains(card)) return;
    if (e.target.closest("button, a, input, textarea, .relbox") || String(window.getSelection && window.getSelection()).trim()) return;
    const b = card.querySelector("[data-open]"); if (b) b.click();
  });
  app.addEventListener("click", (e) => {
    const t = e.target.closest("button, [data-close]"); if (!t || !app.contains(t)) return;
    if (t.dataset.open) {
      const id = t.dataset.open; markRead(app, id);
      const art = findArt(id); if (art && safeUrl(art.link)) window.open(safeUrl(art.link), "_blank", "noopener");
      else toast(app, "예시 기사예요 · 기사 연결 후 원문이 열려요");
      rerender(); return;
    }
    if (t.dataset.rel !== undefined) { S.relOpen = !S.relOpen; FX.relAnim = S.relOpen; rerender(); return; }
    if (t.dataset.scrap) { const id = t.dataset.scrap; if (S.scrap.has(id)) S.scrap.delete(id); else { S.scrap.add(id); rememberScrap(id); } savePrefs(); saveDex(); if (S.scrap.has(id)) FX.star = id; toast(app, S.scrap.has(id) ? "스크랩함에 담았어요" : "스크랩을 뺐어요"); rerender(); return; }
    if (t.dataset.share) { kakaoInit(); openSheet(app, "share", t.dataset.share); return; }
    if (t.dataset.close !== undefined) { closeSheet(app); return; }
    if (t.dataset.copy) {
      const a = findArt(t.dataset.sid), kind = t.dataset.copy; if (!a) return;
      if (kind === "team") { if (!S.teams.length) { S.sheet = { kind: "teamStart" }; renderSheet(app); toast(app, "먼저 팀을 만들거나 참여해 주세요"); return; } S.draftNote = ""; S.teamPick = S.teamPick && teamOf(S.teamPick) ? S.teamPick : S.teams[0].id; S.sheet = { kind: "teamAdd", arg: a.id }; renderSheet(app); return; }
      const copy = (txt, msg) => { const ok = () => toast(app, msg); try { navigator.clipboard.writeText(txt).then(ok, () => toast(app, "복사하지 못했어요 · 글을 길게 눌러 복사해 주세요")); } catch (err) { toast(app, "복사하지 못했어요 · 글을 길게 눌러 복사해 주세요"); return; } };
      countShare(a.id);
      // 카카오톡: 휴대폰 공유 창(카카오톡·문자·밴드 등)을 띄움. 공유 창이 없는 PC에서는 복사로 대신
      if (kind === "kakao") {
        if (kakaoShareArticle(a)) { closeSheet(app); return; }
        if (navigator.share) { navigator.share({ title: a.title, text: shareText(a).replace(/\n - https?:\S+$/, ""), url: a.link || location.origin }).then(() => closeSheet(app)).catch(() => {}); return; }
        copy(shareText(a), "복사했어요 · 카카오톡에 붙여넣으세요"); closeSheet(app);
        return;
      }
      if (kind === "msg") copy(shareText(a), "복사했어요 · 메신저에 붙여넣으세요");
      if (kind === "link") copy(a.link || location.origin, "링크를 복사했어요");
      closeSheet(app); return;
    }
    if (t.dataset.pick) { S.draft.p = +t.dataset.pick; renderSheet(app); return; }
    if (t.dataset.delkw) { S.draft.words.splice(+t.dataset.delkw, 1); renderSheet(app); $("#f-kw", app).focus(); return; }
    if (t.dataset.delex) { S.draft.ex.splice(+t.dataset.delex, 1); renderSheet(app); return; }
    if (t.dataset.addcat !== undefined) {
      const d = S.draft;
      const pk = $("#f-kw", app), pe = $("#f-ex", app);
      if (pk && pk.value.trim()) pushWord(d.words, pk.value, app);
      if (pe && pe.value.trim()) pushWord(d.ex, pe.value, app);
      if (d.id) { Object.assign(cat(d.id), { name: d.name.trim(), p: d.p, words: d.words.slice(), ex: d.ex.slice() }); toast(app, `'${d.name.trim()}' 분야를 저장했어요 · 다음 새로고침부터 반영`); }
      else { S.cats.push({ id: "u" + Date.now(), name: d.name.trim(), p: d.p, count: 0, words: d.words.slice(), ex: d.ex.slice(), user: true }); toast(app, `'${d.name.trim()}' 분야를 추가했어요`); }
      savePrefs(); closeSheet(app); rerender(); if (S.live) fetchNews().then((n) => { applyNews(n); rerender(); }).catch(() => {}); return;
    }
    if (t.dataset.delask !== undefined) {
      const d = S.draft;
      if (!d.askDel) { d.askDel = true; renderSheet(app); return; }
      const nm = cat(d.id).name; S.cats = S.cats.filter((c) => c.id !== d.id); pruneArts(); savePrefs(); toast(app, `'${nm}' 분야를 삭제했어요`); closeSheet(app); rerender(); return;
    }
    if (t.dataset.edit) { openSheet(app, "edit", t.dataset.edit); return; }
    if (t.dataset.dex) { openSheet(app, "dex", t.dataset.dex); return; }
    if (t.dataset.dextab) { dexTab = t.dataset.dextab; rerender(); return; }
    if (t.dataset.addopen !== undefined) { openSheet(app, "add"); return; }
  });
  app.addEventListener("input", (e) => {
    if (e.target.id === "f-kw" && S.draft) { const b = $("[data-addcat]", app); if (b) b.disabled = !(S.draft.name.trim() && (S.draft.words.length || e.target.value.trim())); }
    if (e.target.id === "f-name" && S.draft) { S.draft.name = e.target.value; const pos = e.target.selectionStart; const prev = $(".sheet .sec", app); if (prev) prev.outerHTML = secPreview({ name: S.draft.name || "새 분야", p: S.draft.p }); $("[data-addcat]", app).disabled = !(S.draft.name.trim() && S.draft.words.length); e.target.setSelectionRange(pos, pos); }
  });
  // 검색어 넣기: 키보드 완료(Enter)나 '추가' 버튼 모두 form 제출로 받음 (한글 입력 중 Enter가 무시되는 휴대폰 키보드 대응)
  app.addEventListener("submit", (e) => {
    const f = e.target.closest("[data-kwf]"); if (!f || !S.draft) return;
    e.preventDefault();
    const inp = $("input", f); const fid = inp.id;
    if (pushWord(fid === "f-kw" ? S.draft.words : S.draft.ex, inp.value, app)) { renderSheet(app); const n = $("#" + fid, app); if (n) n.focus(); }
  });
  app.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && S.sheet) closeSheet(app);
  });
}

/* ── 도감: 이삭이 · 새싹이 ── 출석 5일마다 1마리(이삭이/새싹이 중 랜덤), 전설은 업적으로 */
const IMG = __IMGS__;
const DEX = {
  days: 0, streak: 0, last: "", reads: 0, shares: 0, goldEgg: null, goldQ: [], earned: [], fri: 0, early: 0, earlyLast: "",
  totals: { isak: 40, sprout: 40, legend: 25 },
  items: [
    { id: "i-wave", no: 1, kind: "isak", img: "wave", name: "굿모닝", line: "아침마다 먼저 인사하는 출근 요정." },
    { id: "i-run", no: 2, kind: "isak", img: "run", name: "러너 이삭이", line: "새 소식이 뜨면 제일 먼저 달려가요." },
    { id: "s-1", no: 1, kind: "sprout", img: "sprout", name: "새싹이", line: "이삭이를 따라다니는 아기 새싹. 오늘도 쑥쑥 자라는 중." },
    { id: "i-sleepy", no: 3, kind: "isak", img: "sleepy", name: "월요병", line: "월요일 아침엔 기사도 눈에 잘 안 들어와요." },
    { id: "i-rake", no: 4, kind: "isak", img: "rake", name: "밭가는 이삭이", line: "오늘도 기사 밭을 부지런히 갈아요." },
    { id: "s-2", no: 2, kind: "sprout", img: "s_pot", name: "화분", line: "화분 속 포근한 흙이 제일 좋아요. 물만 주면 쑥쑥!" },
    { id: "i-think", no: 5, kind: "isak", img: "think", name: "고민 중", line: "어떤 기사부터 읽을지 고민하는 중." },
    { id: "i-crossed", no: 6, kind: "isak", img: "crossed", name: "점심 고민", line: "오늘 점심은 뭐 먹지… 팔짱 끼고 고민 중." },
    { id: "i-skate", no: 7, kind: "isak", img: "skate", name: "퇴근길" },
    { id: "i-mag", no: 8, kind: "isak", img: "magnifier", name: "오탈자 검사" },
    { id: "i-mega", no: 9, kind: "isak", img: "megaphone", name: "공지 좀 읽어라" },
    { id: "i-basket", no: 10, kind: "isak", img: "basket", name: "풍년" },
    { id: "i-center", no: 11, kind: "isak", img: "center", name: "칼군무", line: "선글라스 끼고 무대 한가운데, 오늘의 주인공." },
    { id: "i-kkeok", no: 12, kind: "isak", img: "kkeok", name: "행사장인", line: "반짝이 정장에 마이크 하나면 어디든 무대." },
    { id: "i-band", no: 13, kind: "isak", img: "band", name: "락앤롤", line: "점심시간엔 베이스 둥둥, 오늘도 합주 중." },
    { id: "i-drib", no: 14, kind: "isak", img: "drib", name: "내가 메날두야말", line: "기사 사이를 요리조리, 공은 절대 안 뺏겨요." },
    { id: "i-bat", no: 15, kind: "isak", img: "bat", name: "4번 타자", line: "오늘의 헤드라인은 내가 친다, 한 방 있는 이삭이." },
    { id: "i-kick", no: 16, kind: "isak", img: "kick", name: "킥플립", line: "보드 위에서도 균형 잡고, 뉴스도 놓치지 않아요." },
    { id: "i-hike", no: 17, kind: "isak", img: "hike", name: "정상 등반", line: "주말엔 산으로! 정상에서 읽는 브리핑이 제일 맛있어요." },
    { id: "i-lab", no: 18, kind: "isak", img: "lab", name: "관찰 일지", line: "플라스크 속 변화를 하나도 놓치지 않고 기록해요." },
    { id: "i-ai", no: 19, kind: "isak", img: "ai", name: "AI", line: "방석 깔고 앉아 AI랑 같이 농업의 미래를 공부해요." },
    { id: "i-drone", no: 20, kind: "isak", img: "drone", name: "드론 파일럿", line: "논밭 위를 한 바퀴, 하늘에서 보는 농사 소식." },
    { id: "i-paper", no: 21, kind: "isak", img: "paper", name: "논문 마감", line: "마감 전날 밤, 커피 한 잔과 서류 더미 사이에서." },
    { id: "i-cow", no: 22, kind: "isak", img: "cow", name: "얼룩이", line: "젖소 옷 입고 음메~ 축산 소식은 내가 먼저." },
    { id: "i-hanwoo", no: 23, kind: "isak", img: "hanwoo", name: "투뿔", line: "등급은 최상, 자신감도 최상인 한우 이삭이." },
    { id: "i-apple", no: 24, kind: "isak", img: "apple", name: "사과", line: "사과 모자 쓰고 바구니 가득, 오늘 수확도 풍성해요." },
    { id: "i-pear", no: 25, kind: "isak", img: "pear", name: "배", line: "달고 시원한 배 모자, 나주 배밭에서 막 왔어요." },
    { id: "i-tangerine", no: 26, kind: "isak", img: "tangerine", name: "귤", line: "장바구니 한가득 새콤달콤, 겨울엔 역시 귤이죠." },
    { id: "i-scarecrow", no: 27, kind: "isak", img: "scarecrow", name: "허수아비", line: "밀짚모자 쓰고 허수아비 친구 옆에서, 오늘도 논 지킴이." },
    { id: "i-weekend", no: 28, kind: "isak", img: "weekend", name: "주말 모드", line: "수건 터번에 버블티 한 잔, 오늘은 알림도 쉬어요." },
    { id: "i-book", no: 29, kind: "isak", img: "book", name: "책벌레", line: "동그란 안경 너머로 한 장 한 장, 오늘의 기사도 정독 중." },
    { id: "i-vacation", no: 30, kind: "isak", img: "vacation", name: "연락금지", line: "휴가 중엔 쉿! 캐리어 끌고 떠나는 중이에요." },
    { id: "i-walk", no: 31, kind: "isak", img: "walk", name: "산책 메이트", line: "강아지 친구랑 아침 산책, 오늘 소식은 걸으면서 들어요." },
    { id: "i-iced", no: 32, kind: "isak", img: "iced", name: "아아 수혈", line: "출근길 아이스 아메리카노 한 잔, 이제 하루 시작이에요." },
    { id: "i-night", no: 33, kind: "isak", img: "night", name: "야근 모드", line: "달 뜬 사무실, 모니터 불빛 아래 오늘도 마지막 퇴근." },
    { id: "i-report", no: 34, kind: "isak", img: "report", name: "보고 준비", line: "보고자료 꼭 끌어안고 결재 차례 기다리는 중… 떨려요." },
    { id: "i-tractor", no: 35, kind: "isak", img: "tractor", name: "트랙터 드라이버", line: "부릉부릉 출동! 오늘도 논두렁을 신나게 달려요." },
    { id: "i-weather", no: 36, kind: "isak", img: "weather", name: "오늘의 날씨", line: "우산 챙길까 말까? 날씨부터 알려 드릴게요." },
    { id: "i-kimchi", no: 37, kind: "isak", img: "kimchi", name: "김장 담당", line: "고무장갑 끼고 양념 쓱쓱, 올해 김장도 내가 책임져요." },
    { id: "i-pilot", no: 38, kind: "isak", img: "pilot", name: "기장님", line: "안전벨트 매세요, 오늘의 브리핑 곧 이륙합니다." },
    { id: "i-campfire", no: 39, kind: "isak", img: "campfire", name: "불멍", line: "모닥불 앞 담요 한 장, 핫초코 한 모금이면 뉴스도 잠시 쉬어요." },
    { id: "i-chef", no: 40, kind: "isak", img: "chef", name: "오늘의 셰프", line: "우리 쌀로 볶음밥 불쇼! 오늘 점심은 내가 책임질게요." },
    { id: "s-3", no: 3, kind: "sprout", img: "s_tea", name: "찻잔 반신욕", line: "따끈한 차에 퐁당, 오늘 하루 피로가 싹 풀려요." },
    { id: "s-4", no: 4, kind: "sprout", img: "s_box", name: "택배 상자", line: "짜잔! 오늘의 택배는 바로 나예요." },
    { id: "s-5", no: 5, kind: "sprout", img: "s_rice", name: "밥공기", line: "갓 지은 쌀밥 위가 제일 따뜻해요. 밥심으로 오늘도 힘내요!" },
    { id: "s-6", no: 6, kind: "sprout", img: "s_sock", name: "크리스마스 양말", line: "반짝반짝 전구 감고 양말 속에 쏙, 올해 선물은 나예요!" },
    { id: "s-7", no: 7, kind: "sprout", img: "s_rainbow", name: "무지개", line: "비 그친 뒤 무지개 아래, 오늘은 좋은 일만 생길 거예요." },
    { id: "s-8", no: 8, kind: "sprout", img: "s_songpyeon", name: "송편", line: "추석엔 송편 빚기! 양손에 하나씩, 제일 예쁜 건 내 거예요." },
    { id: "s-9", no: 9, kind: "sprout", img: "s_maple", name: "단풍", line: "가을이 오면 내 잎도 빨갛게 물들어요. 단풍 구경 같이 가요!" },
    { id: "s-10", no: 10, kind: "sprout", img: "s_angry", name: "화났어", line: "흥! 오늘 기사 안 읽으면 진짜 삐질 거예요." },
    { id: "s-11", no: 11, kind: "sprout", img: "s_heart", name: "하트", line: "오늘도 읽어 줘서 고마워요. 잎사귀까지 하트가 됐어요!" },
    { id: "s-12", no: 12, kind: "sprout", img: "s_sleepy", name: "꾸벅꾸벅", line: "점심 먹고 나면 눈꺼풀이 스르르… 5분만 잘게요." },
    { id: "s-13", no: 13, kind: "sprout", img: "s_balloon", name: "풍선 둥실", line: "풍선 세 개면 하늘까지 둥실! 기분도 같이 날아올라요." },
    { id: "s-14", no: 14, kind: "sprout", img: "s_headphone", name: "헤드폰", line: "좋아하는 노래 틀고 둠칫둠칫, 출근길이 신나요." },
    { id: "s-15", no: 15, kind: "sprout", img: "s_mandu", name: "만두새싹", line: "찜기 속이 제일 따끈해요. 만두인 척 숨어 있는 중!" },
    { id: "s-16", no: 16, kind: "sprout", img: "s_trampoline", name: "방방새싹", line: "방방 뛰다 보면 하늘까지 닿을 것 같아요." },
    { id: "s-17", no: 17, kind: "sprout", img: "s_hiphop", name: "힙찔이 새싹", line: "선글라스에 금목걸이, 오늘 브리핑은 내가 플로우 탄다." },
    { id: "s-18", no: 18, kind: "sprout", img: "s_onsen", name: "온천새싹", line: "머리에 수건 하나 얹고 뜨끈하게, 피로가 싹 녹아요." },
    { id: "s-19", no: 19, kind: "sprout", img: "s_scared", name: "쫄보새싹", line: "강아지가 반갑다는데… 그래도 무서워요." },
    { id: "s-20", no: 20, kind: "sprout", img: "s_mummy", name: "미라새싹", line: "붕대 칭칭, 그래도 기사는 한쪽 눈으로 꼭 읽어요." },
    { id: "s-21", no: 21, kind: "sprout", img: "s_movie", name: "집콕새싹", line: "팝콘 한 통이랑 노트북만 있으면 주말 끝." },
    { id: "s-22", no: 22, kind: "sprout", img: "s_briefing", name: "브리핑새싹", line: "동그란 안경 쓰고 신문 정독, 오늘 소식은 내가 제일 먼저." },
    { id: "s-23", no: 23, kind: "sprout", img: "s_overtime", name: "야근새싹", line: "커피 한 잔 더… 스탠드 불은 오늘도 늦게 꺼져요." },
    { id: "s-24", no: 24, kind: "sprout", img: "s_lab", name: "연구새싹", line: "가운 입고 보안경 쓰고, 초록 용액에서 새 품종이 나올지도!" },
    { id: "s-25", no: 25, kind: "sprout", img: "s_drone", name: "드론드라이버", line: "밭 위로 드론 한 바퀴, 스마트하게 농사짓는 중." },
    { id: "s-26", no: 26, kind: "sprout", img: "s_space", name: "우주새싹", line: "우주에서도 쑥쑥! 무중력 재배 실험 중이에요." },
    { id: "s-27", no: 27, kind: "sprout", img: "s_bungeo", name: "붕어빵새싹", line: "팥 사이에 쏙, 겨울 간식 속에 숨은 새싹." },
    { id: "s-28", no: 28, kind: "sprout", img: "s_kimbap", name: "김밥새싹", line: "단면 한가운데 자리 잡았어요. 소풍 날엔 내가 주인공." },
    { id: "s-29", no: 29, kind: "sprout", img: "s_chef", name: "셰프새싹", line: "돌솥에 쓱싹쓱싹, 우리 농산물로 만든 비빔밥이에요." },
    { id: "s-30", no: 30, kind: "sprout", img: "s_camping", name: "캠핑새싹", line: "모닥불 앞 마시멜로 굽기, 불멍할 땐 뉴스도 쉬어요." },
    { id: "s-31", no: 31, kind: "sprout", img: "s_monday", name: "월요일새싹", line: "알람이 울려도 이불 밖은 위험해요." },
    { id: "s-32", no: 32, kind: "sprout", img: "s_rain", name: "장화새싹", line: "비 오는 날엔 장화 신고 첨벙첨벙!" },
    { id: "s-33", no: 33, kind: "sprout", img: "s_magic", name: "마법새싹", line: "별 지팡이 한 번이면 씨앗이 반짝, 풍년이 와라!" },
    { id: "s-34", no: 34, kind: "sprout", img: "s_pirate", name: "해적새싹", line: "보물지도 따라 출발! 오늘의 보물 기사는 어디에?" },
    { id: "s-35", no: 35, kind: "sprout", img: "s_detective", name: "탐정새싹", line: "돋보기로 꼼꼼히, 가짜 뉴스는 내가 잡아요." },
    { id: "s-36", no: 36, kind: "sprout", img: "s_ninja", name: "닌자새싹", line: "나뭇잎 표창 슉! 기사만 쏙쏙 읽고 조용히 사라져요." },
    { id: "s-37", no: 37, kind: "sprout", img: "s_summit", name: "정상새싹", line: "드디어 정상! 깃발 꽂고 오늘도 한 걸음 더." },
    { id: "s-38", no: 38, kind: "sprout", img: "s_strawberry", name: "딸기새싹", line: "딸기 모자 쓰고 한 바구니 수확, 오늘은 달콤한 소식만!" },
    { id: "s-39", no: 39, kind: "sprout", img: "s_iced", name: "아아새싹", line: "나보다 큰 아아 한 잔 들고 출근… 아직 눈이 안 떠져요." },
    { id: "s-40", no: 40, kind: "sprout", img: "s_keeper", name: "골키퍼새싹", line: "몸 날려 슈퍼 세이브! 가짜 뉴스는 골문 앞에서 막아요." },
    { id: "l-cheer", no: 1, kind: "legend", img: "cheer", name: "응원단장", cond: "연속 출석 30일 (주말·공휴일 빼고)", now: 0, goal: 30 },
    { id: "l-king", no: 2, kind: "legend", img: "king", name: "전하", cond: "출석 365일", now: 0, goal: 365 },
    { id: "l-kya", no: 3, kind: "legend", img: "kya", name: "캬~", cond: "금요일 저녁 출석 10번", now: 0, goal: 10 },
    { id: "l-newyear", no: 4, kind: "legend", img: "newyear", name: "새해 복", cond: "설 연휴에 가끔 나타나요 · 랜덤" },
    { id: "l-sprout", no: 5, kind: "legend", img: "gsprout", name: "황금 새싹", cond: "새싹이 40종 모두 모으기", now: 0, goal: 40 },
    { id: "l-dolsoe", no: 7, kind: "legend", img: "dolsoe", name: "돌쇠", cond: "기사 1,000개 읽기", now: 0, goal: 1000 },
    { id: "l-seonbi", no: 8, kind: "legend", img: "seonbi", name: "선비 이삭", cond: "스크랩 100개 모으기", now: 0, goal: 100 },
    { id: "l-doryeong", no: 9, kind: "legend", img: "doryeong", name: "도령", cond: "7일 연속 아침 8시 전에 출석", now: 0, goal: 7 },
    { id: "l-assi", no: 10, kind: "legend", img: "assi", name: "아씨", cond: "팀원과 기사 50번 공유하기", now: 0, goal: 50 },
    { id: "l-liberty", no: 11, kind: "legend", img: "liberty", name: "자유의 이삭", cond: "하루에 내 모든 분야(2개 이상)에서 기사 2개씩 읽기", now: 0, goal: 3 },
    { id: "l-army", no: 12, kind: "legend", img: "army", name: "충성!", cond: "출석 100일 (100일 휴가)", now: 0, goal: 100 },
    { id: "l-watermelon", no: 13, kind: "legend", img: "watermelon", name: "수박 한 통", cond: "여름(7~8월)에 가끔 나타나요 · 랜덤" },
    { id: "l-halloween", no: 14, kind: "legend", img: "halloween", name: "잭오랜턴", cond: "할로윈 주간에 가끔 나타나요 · 랜덤" },
    { id: "l-dracula", no: 15, kind: "legend", img: "dracula", name: "드라큘라", cond: "할로윈 주간에 가끔 나타나요 · 랜덤" },
    { id: "l-xmas", no: 16, kind: "legend", img: "xmas", name: "트리 장식", cond: "12월에 가끔 나타나요 · 랜덤" },
    { id: "l-golden", no: 17, kind: "legend", img: "golden", name: "황금 이삭", cond: "일반 이삭이 40종 모두 모으기", now: 0, goal: 40 },
    { id: "l-hipster", no: 18, kind: "legend", img: "hipster", name: "힙스터", cond: "팀원과 기사 20번 공유하기", now: 0, goal: 20, line: "붐박스 켜고 마이크 잡았다, 오늘의 헤드라인은 랩으로." },
    { id: "l-premier", no: 19, kind: "legend", img: "premier", name: "영의정이삭", cond: "출석 200일", now: 0, goal: 200, line: "부채 한 번 촤악, 청 살림을 두루 살피는 영의정 납시오." },
    { id: "l-hero", no: 20, kind: "legend", img: "hero", name: "히어로", cond: "연속 출석 60일 (주말·공휴일 빼고)", now: 0, goal: 60, line: "초록 망토 휘날리며 출동! 농업 현장의 해결사." },
    { id: "l-buster", no: 21, kind: "legend", img: "buster", name: "이삭버스터", cond: "기사 3,000개 읽기", now: 0, goal: 3000, line: "콤바인이 변신했다! 빨강·골드 로봇으로 수확 완료." },
    { id: "l-space", no: 22, kind: "legend", img: "i_space", name: "우주이삭", cond: "아주 가끔 나타나요 · 랜덤", line: "헬멧을 뚫고 나온 이삭, 우주에서도 풍년을 꿈꿔요." },
    { id: "l-sebae", no: 23, kind: "legend", img: "s_sebae", name: "세배새싹", cond: "설 연휴에 가끔 나타나요 · 랜덤", line: "새해 복 많이 받으세요! 색동 한복 입고 꾸벅." },
    { id: "l-santa", no: 24, kind: "legend", img: "s_santa", name: "산타새싹", cond: "12월에 가끔 나타나요 · 랜덤", line: "선물 자루 한가득, 올해 착한 직원들한테 배달 가요." },
    { id: "l-snowman", no: 25, kind: "legend", img: "s_snowman", name: "눈사람새싹", cond: "겨울(12~2월)에 가끔 나타나요 · 랜덤", line: "목도리 두르고 눈사람 변신, 겨울엔 내가 제일 귀여워요." },
    { id: "l-hidden", no: 6, kind: "legend", img: "bubble", name: "비눗방울", cond: "아주 가끔 나타나요 · 가장 희귀한 랜덤", hidden: true },
  ],
};
let dexTab = "all";
/* 도감 진행: 이 브라우저에 저장 (3단계에서 Supabase로) */
const DEX_KEY = "daily-briefing-dex";
const LEGEND_NOW = {
  "l-cheer": () => DEX.streak, "l-hero": () => DEX.streak, "l-premier": () => DEX.days, "l-buster": () => DEX.reads, "l-hipster": () => DEX.shares, "l-king": () => DEX.days, "l-army": () => DEX.days, "l-dolsoe": () => DEX.reads,
  "l-seonbi": () => S.scrap.size, "l-assi": () => DEX.shares, "l-kya": () => DEX.fri, "l-doryeong": () => DEX.early, "l-liberty": () => libertyNow(),
  "l-sprout": () => DEX.items.filter((x) => x.kind === "sprout" && x.got).length, "l-golden": () => DEX.items.filter((x) => x.kind === "isak" && x.got).length,
};
function dexProgress() {
  const lib = DEX.items.find((x) => x.id === "l-liberty"); if (lib) lib.goal = Math.max(2, (S.cats || []).length);
  DEX.items.forEach((x) => { if (x.goal && LEGEND_NOW[x.id]) x.now = Math.min(x.goal, LEGEND_NOW[x.id]()); });
}
const DEX_FIELDS = ["days", "streak", "last", "reads", "shares", "goldEgg", "goldQ", "earned", "fri", "early", "earlyLast", "shareLog"];
/* 공유 횟수: 같은 기사는 하루에 한 번만 셈 (복사 버튼을 여러 번 눌러 전설 조건을 채우지 못하게) */
function countShare(id) {
  const d = todayKey(); if (!DEX.shareLog || DEX.shareLog.d !== d) DEX.shareLog = { d, ids: [] };
  if (DEX.shareLog.ids.includes(id)) return; DEX.shareLog.ids.push(id); DEX.shares += 1; saveDex();
}
/* 자유의 이삭: 오늘 기사를 2개 이상 읽은 내 분야 수 (목표 = 내 분야 전부) */
function libertyNow() {
  if (S.readDay !== todayKey()) return 0;
  const mine = new Set((S.cats || []).map((c) => c.id)), n = {};
  (S.arts || []).forEach((a) => { if (S.read.has(a.id)) (a.cats || [a.cat]).forEach((c) => { if (mine.has(c)) n[c] = (n[c] || 0) + 1; }); });
  return Object.values(n).filter((v) => v >= 2).length;
}
/* ── 황금알 ──
   - 조건 전설: 조건을 채우는 순간 황금알을 받음 → 그 뒤 출석 5일이면 부화
   - 한 번에 하나만 품고, 그동안 받은 알은 차례로 대기 (goldQ)
   - 일반 알(출석 5일)은 따로 계속 참. 일반 알이 다 찼을 때 5% 확률로 랜덤 전설 황금알로 바뀜 → "반짝이는 알을 발견" 화면을 띄움 */
const GOLD_NEED = 5, GOLD_RAND = 0.05;
function giveGold(id, rand) {
  if (DEX.earned.includes(id)) return false;
  DEX.earned.push(id);
  if (!DEX.goldEgg) DEX.goldEgg = { id, need: GOLD_NEED, done: 0, from: todayKey(), rand: !!rand };
  else DEX.goldQ.push({ id, rand: !!rand });
  return true;
}
function checkLegends() {
  DEX.items.forEach((x) => {
    if (x.kind !== "legend" || !x.goal || owned(x) || DEX.earned.includes(x.id)) return;
    if (LEGEND_NOW[x.id] && LEGEND_NOW[x.id]() >= x.goal && giveGold(x.id)) (FX.goldNew = FX.goldNew || []).push(x.id);
  });
}
/* 랜덤 전설 후보: 지금 계절에 나오는 전설, 가끔 비눗방울(가장 희귀) */
const SEOLLAL = { 2027: [2, 7], 2028: [1, 27], 2029: [2, 13], 2030: [2, 3], 2031: [1, 23] }; // 설날(양력)
function randLegend(d = new Date()) {
  const m = d.getMonth() + 1, day = d.getDate(), sl = SEOLLAL[d.getFullYear()];
  const near = sl && Math.abs((new Date(d.getFullYear(), sl[0] - 1, sl[1]) - new Date(d.getFullYear(), m - 1, day)) / 864e5) <= 2;
  const on = { "l-newyear": near, "l-sebae": near, "l-watermelon": m === 7 || m === 8, "l-halloween": m === 10 && day >= 25, "l-dracula": m === 10 && day >= 25, "l-xmas": m === 12, "l-santa": m === 12, "l-snowman": m === 12 || m <= 2, "l-space": true };
  const ok = (x) => x && !owned(x) && !DEX.earned.includes(x.id);
  const season = DEX.items.filter((x) => on[x.id] && ok(x));
  const bubble = DEX.items.find((x) => x.id === "l-hidden");
  if (ok(bubble) && (!season.length || Math.random() < 0.2)) return bubble;
  return season[Math.floor(Math.random() * season.length)] || null;
}
/* 출석한 날 한 번: 황금알 한 칸, 다 차면 부화하고 대기 중인 다음 알을 품음 */
function goldTick(hatches) {
  const g = DEX.goldEgg; if (!g || g.from === todayKey()) return;
  g.done += 1;
  if (g.done >= g.need) {
    const x = DEX.items.find((y) => y.id === g.id);
    if (x && !owned(x)) { x.got = md(new Date()); hatches.push(x.id); }
    const nx = DEX.goldQ.shift();
    DEX.goldEgg = nx ? { id: nx.id, need: GOLD_NEED, done: 0, from: todayKey(), rand: nx.rand } : null;
  }
}
function loadDex() {
  try {
    const d = JSON.parse(localStorage.getItem(DEX_KEY) || "{}");
    DEX_FIELDS.forEach((k) => { if (d[k] != null) DEX[k] = d[k]; });
    Object.entries(d.got || {}).forEach(([id, when]) => { const x = DEX.items.find((i) => i.id === id); if (x) x.got = when; });
  } catch (e) {}
  Object.assign(DEX, mergeGold(DEX, {}, Object.fromEntries(DEX.items.filter(owned).map((x) => [x.id, 1])))); // 이미 만난 전설의 알이 남아 있으면 정리
  dexProgress(); checkLegends();
  if (dexDemo()) DEX.items.forEach((x) => { if (!x.got) x.got = "미리보기"; }); // 확인용 주소에서만 도감 전체 열기
}
function saveDex() {
  dexProgress(); checkLegends();
  try { localStorage.setItem(DEX_KEY, JSON.stringify({ ...Object.fromEntries(DEX_FIELDS.map((k) => [k, DEX[k]])),
    got: Object.fromEntries(DEX.items.filter((x) => x.got).map((x) => [x.id, x.got])) })); } catch (e) {}
  syncSoon();
}
const owned = (x) => !!x.got;
function dexCount(kind) { return DEX.items.filter((x) => x.kind === kind && owned(x)).length; }
const KIND = { isak: "이삭이", sprout: "새싹이", legend: "전설" };
const dexNo = (x) => `${KIND[x.kind]} No.${String(x.no).padStart(3, "0")}`;
function dexArt(x, big) {
  if (!owned(x)) return `<span class="q">?</span>`;
  if (x.img) return `<img src="${IMG[x.img]}" alt="${esc(x.name)}" class="${owned(x) ? "" : "sil"}">`;
  if (x.hidden) return `<span class="q">?</span>`;
  return `<span class="sp-ph${owned(x) ? " on" : ""}" aria-hidden="true"><svg viewBox="0 0 48 48" width="${big ? 72 : 40}" height="${big ? 72 : 40}"><path d="M24 42V24" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" fill="none"/><path d="M24 28c-9 0-14-5-14-13 8 0 14 4 14 13z" fill="currentColor"/><path d="M24 23c8 0 13-5 13-12-7 0-13 4-13 12z" fill="currentColor" opacity=".7"/></svg></span>`;
}
const friendsLeft = () => DEX.items.some((x) => !owned(x) && x.kind !== "legend" && x.img);
function dexNextHTML() {
  const left = 5 - (DEX.days % 5);
  if (!friendsLeft()) return `<section class="dx-next"><div class="dx-egg" aria-hidden="true"><img src="${IMG.egg}" alt=""></div>
    <div class="dx-nt"><b>새 친구를 준비하고 있어요</b><small>지금 있는 친구를 모두 만났어요! 새 친구가 오면 출석 5일마다 다시 찾아와요</small></div></section>${dexGoldHTML()}`;
  return `<section class="dx-next"><div class="dx-egg" aria-hidden="true"><img src="${IMG.egg}" alt=""></div>
    <div class="dx-nt"><b>다음 친구까지 출석 ${left}일</b><small>출석 5일마다 이삭이나 새싹이 중 하나가 와요</small>
    <div class="dx-bar">${[0, 1, 2, 3, 4].map((i) => `<i class="${i < DEX.days % 5 ? "on" : ""}"></i>`).join("")}</div></div></section>${dexGoldHTML()}`;
}
function dexGoldHTML() {
  const g = DEX.goldEgg; if (!g) return "";
  const x = DEX.items.find((y) => y.id === g.id) || {}, left = g.need - g.done, q = DEX.goldQ.length;
  const who = g.rand ? "어떤 전설일지는 깨어나 봐야 알아요" : `‘${esc(x.cond || "")}’ 달성으로 받은 알이에요`;
  return `<section class="dx-next gold"><div class="dx-egg" aria-hidden="true"><img src="${IMG.gEgg}" alt=""></div>
    <div class="dx-nt"><b>황금알 부화까지 출석 ${left}일</b><small>${who}</small>
    <div class="dx-bar">${Array.from({ length: g.need }, (_, i) => `<i class="${i < g.done ? "on" : ""}"></i>`).join("")}</div>
    ${q ? `<span class="dx-q">다음 황금알 ${q}개 기다리는 중</span>` : ""}</div></section>`;
}
const goldState = (x) => (DEX.goldEgg && DEX.goldEgg.id === x.id ? (DEX.goldEgg.rand ? "" : "hatching") : DEX.earned.includes(x.id) && !owned(x) && !(DEX.goldQ || []).some((q) => q.id === x.id && q.rand) ? "waiting" : ""); // 랜덤 황금알은 어떤 전설인지 미리 안 보여 줌
function dexGridHTML() {
  const list = DEX.items.filter((x) => dexTab === "all" || x.kind === dexTab);
  return `<div class="dx-grid">${list.map((x) => {
    const lg = x.kind === "legend", o = owned(x);
    const gs = lg && goldState(x);
    const sub = o ? (!x.img ? "그림 준비 중" : dexNo(x)) : gs === "hatching" ? "황금알 품는 중" : gs === "waiting" ? "황금알 대기 중" : lg ? (x.goal ? `${x.cond} · ${x.now}/${x.goal}` : x.hidden ? "조건 비공개" : x.cond) : dexNo(x);
    return `<button type="button" class="dx-t${o ? " own" : ""}${lg ? " lg" : ""}${x.kind === "sprout" ? " spr" : ""}" data-dex="${x.id}">
      <span class="dx-a">${dexArt(x)}</span><span class="dx-n">${o ? esc(x.name) : "???"}</span><span class="dx-s">${esc(sub)}</span>
      ${gs ? `<span class="dx-gb" aria-hidden="true"><img src="${IMG.gEgg}" alt=""></span>` : ""}${lg && x.goal && !gs ? `<span class="dx-p"><i style="width:${Math.round(x.now / x.goal * 100)}%"></i></span>` : ""}</button>`;
  }).join("")}</div>`;
}
function dexTabsHTML() {
  const t = [["all", "전체", DEX.items.filter(owned).length, DEX.totals.isak + DEX.totals.sprout + DEX.totals.legend], ["isak", "이삭이", dexCount("isak"), DEX.totals.isak], ["sprout", "새싹이", dexCount("sprout"), DEX.totals.sprout], ["legend", "전설", dexCount("legend"), DEX.totals.legend]];
  return `<div class="dx-tabs" role="tablist">${t.map(([k, nm, n, tot]) => `<button type="button" role="tab" data-dextab="${k}" aria-selected="${dexTab === k}">${nm} <span>${n}/${tot}</span></button>`).join("")}</div>`;
}
function dexSheet(id) {
  const x = DEX.items.find((y) => y.id === id), o = owned(x), lg = x.kind === "legend";
  if (o && x.img) return dexCardHTML(x); // 만난 친구: 시트 없이 수집 카드만 띄움
  return `<div class="grab"></div><div class="sh-head"><h2>${o ? esc(x.name) : lg ? "아직 못 만난 전설" : "아직 못 만난 친구"}</h2><button type="button" class="x" data-close>닫기</button></div>
    ${o && x.img ? "" : `<div class="dx-big${x.kind === "sprout" ? " spr" : ""}${lg ? " lg" : ""}">${dexArt(x, true)}</div>`}
    ${o ? (x.img ? "" : `<p class="dx-line">${esc(x.line || (lg ? `‘${x.cond}’ 기록으로 깨어난 전설이에요.` : "출석으로 만난 친구예요."))}</p><div class="dx-meta">${dexNo(x)} · ${x.got}에 만났어요</div>`)
      : lg && goldState(x) ? `<p class="dx-line">${goldState(x) === "hatching" ? `황금알을 품고 있어요. 출석 ${DEX.goldEgg.need - DEX.goldEgg.done}일 뒤 깨어나요.` : "황금알을 받았어요. 지금 품는 알이 깨어나면 이어서 품어요."}</p>`
      : lg ? `<p class="dx-line">${x.hidden ? "어떻게 얻는지는 비밀이에요. 꾸준히 읽다 보면 만날 수 있어요." : `조건: ${esc(x.cond)}. 채우면 누구인지 공개돼요.`}</p>${x.goal ? `<div class="dx-p big"><i style="width:${Math.round(x.now / x.goal * 100)}%"></i></div><div class="dx-meta">지금 ${x.now} / ${x.goal}</div>` : ""}`
      : `<p class="dx-line">출석 5일마다 랜덤으로 와요. 다음 친구까지 출석 ${5 - (DEX.days % 5)}일 남았어요.</p>`}`;
}

/* ── 팀 스크랩함 (/api/team → Supabase) ──
   - 팀 초대 코드(TEAM-XXXX-XXXX)로 참여, 로그인 없음. 내가 들어간 팀 목록(S.myTeams)은 내 기록에 저장돼 동기화로 다른 기기에도 따라감
   - 기사 빼기: 담은 사람과 팀을 만든 사람만. 팀 삭제: 만든 사람만. 기사는 계속 보관 */
S.teams = []; S.myTeams = []; S.nick = "";
const TEAM_RE = /^TEAM-[2-9A-HJ-NP-Z]{4}-[2-9A-HJ-NP-Z]{4}$/;
const teamOf = (id) => S.teams.find((t) => t.id === id);
const myTeam = (code) => S.myTeams.find((t) => t.code === code);
const appUrl = () => location.origin + "/";
function inviteText(t) { return `[DAILY BRIEFING] '${t.name}' 팀 스크랩함에 초대해요\n아래 링크를 누르면 바로 들어와요.\n${appUrl()}#join=${t.code}\n(초대 코드: ${t.code})`; }
async function teamApi(method, body, q) {
  const headers = body ? { "Content-Type": "application/json" } : {};
  if (q && q.token) { headers["X-Team-Token"] = q.token; q = { code: q.code }; } // 열쇠는 주소 대신 헤더로 (서버 기록에 남지 않게)
  const r = await fetch("/api/team" + (q ? "?" + new URLSearchParams(q) : ""), { method, headers, body: body ? JSON.stringify(body) : undefined });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw Object.assign(new Error(j.error || r.status), { status: r.status, code: j.error });
  return j;
}
const TEAM_ERR = { "not-configured": "팀 서버 준비 중이에요", "team-full": "팀원이 너무 많아 더 들어갈 수 없어요", "items-full": "팀 스크랩함이 가득 찼어요 · 오래된 기사를 정리해 주세요", "server": "서버에 잠깐 문제가 있어요 · 잠시 뒤 다시 해 주세요", "no-team": "없거나 삭제된 팀이에요", "bad-code": "TEAM-XXXX-XXXX 모양의 코드를 넣어 주세요", "need-name": "이름을 넣어 주세요", already: "이미 이 팀에 담긴 기사예요", "not-allowed": "담은 사람이나 팀을 만든 사람만 할 수 있어요", "not-member": "이 팀에서 나간 상태예요" };
const teamErr = (e) => TEAM_ERR[e.code] || "잠시 뒤 다시 해 주세요";
/* 내 팀들 최신 내용 받기 */
let teamSeq = 0;
async function loadTeams() {
  const my = ++teamSeq;
  const list = await Promise.all(S.myTeams.map(async (m) => {
    try { const j = await teamApi("GET", null, { code: m.code, token: m.token });
      m.name = j.team.name;
      return { id: m.code, code: m.code, name: j.team.name, owner: j.team.owner, me: j.me, isOwner: j.team.owner === j.me, members: j.members, items: j.items };
    } catch (e) {
      if (e.status === 404 || e.status === 403) return { gone: m.code };
      const old = teamOf(m.code); return old || { id: m.code, code: m.code, name: m.name, members: [], items: [], me: m.member, isOwner: m.owner, offline: true };
    }
  }));
  if (my !== teamSeq) return []; // 더 나중에 시작한 불러오기가 있으면 이번 결과는 버림
  const gone = list.filter((x) => x.gone).map((x) => x.gone);
  if (gone.length) { S.myTeams = S.myTeams.filter((m) => !gone.includes(m.code)); savePrefs(); }
  S.teams = list.filter((x) => !x.gone);
  return gone;
}
function weeklyText(t) {
  const wk = Date.now() - 7 * 864e5;
  const items = t.items.filter((x) => Date.parse(x.created_at) >= wk);
  return `[${t.name}] 이번 주 모은 기사 ${items.length}건\n` + items.map((x) => `□ ${x.title}${x.src ? ` (${x.src})` : ""}${x.note ? `\n - ${x.note}` : ""}${x.link ? `\n - ${x.link}` : ""}\n   ${x.who} 님`).join("\n");
}
const shortDate = (iso) => { const d = new Date(iso); return isNaN(d) ? "" : `${d.getMonth() + 1}.${d.getDate()}`; };
function teamSheet(kind, arg) {
  const head = (h, x = "닫기") => `<div class="grab"></div><div class="sh-head"><h2>${h}</h2><button type="button" class="x" data-close>${x}</button></div>`;
  const nickField = `<label class="lbl" for="f-nick">팀원에게 보일 내 이름</label><input class="fld" id="f-nick" placeholder="예: 권경석" maxlength="20" autocomplete="off" value="${esc(S.draftNick ?? S.nick)}">`;
  if (kind === "teamStart") return head("팀 스크랩함") + `<p class="tm-p">팀원끼리 기사를 함께 모으는 공간이에요. 로그인 없이 초대 코드로 들어와요.</p>
    <button type="button" class="tm-opt" data-teamnew><b>새 팀 만들기</b><span>팀 이름만 정하면 초대 코드가 바로 생겨요</span></button>
    <button type="button" class="tm-opt" data-teamjoin><b>초대 코드로 참여</b><span>받은 코드(TEAM-로 시작)를 넣어요</span></button>`;
  if (kind === "teamNew") return head("새 팀 만들기", "취소") + `<label class="lbl" for="f-team">팀 이름</label>
    <input class="fld" id="f-team" placeholder="예: 연구제도팀, 스마트팜 스터디" maxlength="30" autocomplete="off" value="${esc(S.draftTeam || "")}">
    ${nickField}
    <button type="button" class="cta" data-teamcreate>팀 만들기</button>`;
  if (kind === "teamJoin") return head("초대 코드로 참여", "취소") + `<label class="lbl" for="f-code">초대 코드</label>
    <input class="fld" id="f-code" placeholder="TEAM-XXXX-XXXX" autocomplete="off" autocapitalize="characters" style="text-transform:uppercase;letter-spacing:.04em" value="${esc(S.draftCode || "")}">
    ${nickField}
    <p class="tm-p">초대 링크를 눌러 들어오면 코드 칸은 자동으로 채워져요.</p>
    <button type="button" class="cta" data-dojoin>참여하기</button>`;
  if (kind === "invite") {
    const t = teamOf(arg); if (!t) return "";
    return head(arg === S.justMade ? "팀을 만들었어요" : "팀원 초대") + `<div class="tm-code"><small>${esc(t.name)} 초대 코드</small><b>${t.code}</b><span>팀원 ${t.members.length}명</span></div>
      <div class="share-g" style="grid-template-columns:repeat(3,minmax(0,1fr))">
        <button type="button" data-inv="kakao" data-tid="${t.id}"><span class="ic" style="background:#FEE500">${ICON.talk}</span>${kakaoOn() || !navigator.share ? "카카오톡" : "카카오톡·앱으로"}</button>
        <button type="button" data-inv="msg" data-tid="${t.id}"><span class="ic" style="background:#E6F7EE;color:#11804A">${ICON.copy}</span>초대 문구 복사</button>
        <button type="button" data-inv="link" data-tid="${t.id}"><span class="ic" style="background:#F1F3F7;color:#46546B">${ICON.link}</span>링크 복사</button></div>
      <div class="copybox"><b>네이버웍스 등 메신저에 붙여넣기</b><pre>${esc(inviteText(t))}</pre></div>
      <p class="tm-p" style="font-size:12px">코드를 아는 사람은 누구나 들어올 수 있어요. 팀원에게만 보내 주세요.</p>`;
  }
  if (kind === "teamAdd") {
    const a = findArt(arg); if (!a) return "";
    const pick = S.teamPick || (S.teams[0] && S.teams[0].id);
    return head("팀에 담기", "취소") + `<div class="tcard" style="padding:12px 14px"><div class="tt">${esc(a.title)}</div><small style="color:var(--faint)">${esc(a.src)}</small></div>
      ${S.teams.length > 1 ? `<div style="display:flex;flex-direction:column;gap:8px"><span class="lbl">어느 팀에 담을까요?</span><div class="pills" style="flex-wrap:wrap;padding:0">${S.teams.map((t) => `<button type="button" data-tpick="${t.id}" aria-pressed="${pick === t.id}">${esc(t.name)}</button>`).join("")}</div></div>` : `<p class="tm-p"><b>${esc(S.teams[0].name)}</b> 팀 스크랩함에 담아요.</p>`}
      <label class="lbl" for="f-note">한 줄 메모 <small>· 없어도 돼요</small></label>
      <input class="fld" id="f-note" placeholder="예: 다음 회의 때 공유" maxlength="200" autocomplete="off" value="${esc(S.draftNote || "")}">
      <button type="button" class="cta" data-tadd="${esc(arg)}">담기</button>`;
  }
  if (kind === "teamSet") {
    const t = teamOf(arg); if (!t) return "";
    return head(esc(t.name)) + `<div style="display:flex;flex-direction:column;gap:2px"><span class="lbl">팀원 ${t.members.length}명</span>
      ${t.members.map((m) => `<div class="sy-dev"><b>${esc(m.name)}${m.id === t.me ? " (나)" : ""}</b><span>${m.id === t.owner ? "만든 사람" : "팀원"}</span></div>`).join("")}</div>
      <button type="button" class="cta" data-invite="${t.id}">팀원 초대</button>
      ${t.isOwner
        ? `<button type="button" class="delcat${S.askTeamDel ? " ask" : ""}" data-tdel="${t.id}">${S.askTeamDel ? "한 번 더 누르면 팀과 담긴 기사가 모두 지워져요" : "팀 삭제"}</button><p class="tm-p" style="font-size:12px;text-align:center">만든 사람은 나가기 대신 팀을 삭제할 수 있어요.</p>`
        : `<button type="button" class="delcat${S.askTeamDel ? " ask" : ""}" data-tleave="${t.id}">${S.askTeamDel ? "한 번 더 누르면 팀에서 나가요 (내가 담은 기사는 남아요)" : "팀 나가기"}</button>`}`;
  }
  return "";
}
function teamBodyHTML(t) {
  const wk = Date.now() - 7 * 864e5, n7 = t.items.filter((x) => Date.parse(x.created_at) >= wk).length;
  return `<div class="team-hero"><b>${esc(t.name)} · 팀원 ${t.members.length}명</b><span>${t.items.length ? `모두 ${t.items.length}건 · 이번 주 ${n7}건` : "아직 담은 기사가 없어요. 기사 공유 › 팀에 담기로 모아요."}${t.offline ? " · 연결이 안 돼서 마지막 내용을 보여 줘요" : ""}</span>
    <div class="tm-acts"><button type="button" data-invite="${t.id}">${ICON.team}팀원 초대</button>${n7 ? `<button type="button" data-weekly="${t.id}">${ICON.copy}이번 주 모음 복사</button>` : ""}<button type="button" data-tset="${t.id}">${ICON.gear}팀 관리</button></div></div>
    ${t.items.map((x) => { const c = S.cats.find((k) => k.name === x.cat); const can = x.member === t.me || t.isOwner;
      return `<article class="tcard"><div class="who"><span class="chip" style="background:#FFF4D6;color:#7A5A06">${esc(x.who)} 님이 담음</span>${x.cat ? (c ? chipCat(c) : `<span class="chip">${esc(x.cat)}</span>`) : ""}<span class="tdate">${shortDate(x.created_at)}</span>${can ? `<button type="button" class="tdel" data-tremove="${t.id}:${x.id}" aria-label="빼기">빼기</button>` : ""}</div>
        ${safeUrl(x.link) ? `<a class="tt" data-rd="${esc(rdId(x.link))}" href="${esc(safeUrl(x.link))}" target="_blank" rel="noopener">${esc(x.title)}</a>` : `<div class="tt">${esc(x.title)}</div>`}${x.src ? `<small class="tsrc">${esc(x.src)}</small>` : ""}${x.note ? `<div class="note">${esc(x.note)}</div>` : ""}</article>`; }).join("")}`;
}
function bindTeams(app, rerender, onTeam) {
  const refresh = () => loadTeams().then((gone) => { rerender(); if (gone.length) toast(app, "삭제됐거나 나간 팀을 목록에서 뺐어요"); }).catch(() => {});
  if (S.myTeams.length) refresh();
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible" && S.myTeams.length) refresh(); });
  // 초대 링크(#join=TEAM-…)로 들어오면 참여 창 열기
  const fromLink = () => {
    const m = location.hash.match(/join=(TEAM-[A-Z0-9-]+)/i); if (!m) return;
    history.replaceState(null, "", location.pathname + location.search); const code = m[1].toUpperCase();
    if (myTeam(code)) { onTeam(code); rerender(); } else setTimeout(() => { S.draftCode = code; S.draftNick = S.nick; S.sheet = { kind: "teamJoin" }; renderSheet(app); }, 400);
  };
  fromLink(); window.addEventListener("hashchange", fromLink);
  const nickOk = () => { const v = (($("#f-nick", app) || {}).value || "").trim(); if (!v) { toast(app, "팀원에게 보일 이름을 넣어 주세요"); return ""; } return v; };
  app.addEventListener("click", async (e) => {
    const t = e.target.closest("button"); if (!t || !app.contains(t)) return;
    if (t.dataset.teamstart !== undefined) { S.sheet = { kind: "teamStart" }; renderSheet(app); return; }
    if (t.dataset.teamnew !== undefined) { S.draftTeam = ""; S.draftNick = S.nick; S.sheet = { kind: "teamNew" }; renderSheet(app); $("#f-team", app).focus(); return; }
    if (t.dataset.teamjoin !== undefined) { S.draftCode = ""; S.draftNick = S.nick; S.sheet = { kind: "teamJoin" }; renderSheet(app); $("#f-code", app).focus(); return; }
    if (t.dataset.invite) { S.justMade = null; S.sheet = { kind: "invite", arg: t.dataset.invite }; renderSheet(app); return; }
    if (t.dataset.tset) { S.askTeamDel = false; S.sheet = { kind: "teamSet", arg: t.dataset.tset }; renderSheet(app); return; }
    if (t.dataset.tpick) { S.teamPick = t.dataset.tpick; S.draftNote = ($("#f-note", app) || {}).value || ""; renderSheet(app); return; }
    if (t.dataset.weekly) { const tm = teamOf(t.dataset.weekly); try { navigator.clipboard.writeText(weeklyText(tm)).then(() => toast(app, "이번 주 모음을 복사했어요 · 단체방에 붙여넣으세요")); } catch (err) {} return; }
    if (t.dataset.teamcreate !== undefined) {
      const name = (($("#f-team", app) || {}).value || "").trim(); if (!name) { toast(app, "팀 이름을 넣어 주세요"); return; }
      const nick = nickOk(); if (!nick) return;
      t.disabled = true;
      try { const j = await teamApi("POST", { action: "create", name, nick });
        S.nick = nick; S.myTeams.push({ code: j.code, name: j.name, member: j.member, token: j.token, owner: true }); savePrefs();
        await loadTeams(); if (!teamOf(j.code)) await loadTeams(); S.justMade = j.code; S.sheet = { kind: "invite", arg: j.code }; renderSheet(app); onTeam(j.code); rerender();
      } catch (err) { t.disabled = false; toast(app, teamErr(err)); }
      return;
    }
    if (t.dataset.dojoin !== undefined) {
      const code = (($("#f-code", app) || {}).value || "").trim().toUpperCase().replace(/\s/g, "");
      if (!TEAM_RE.test(code)) { toast(app, TEAM_ERR["bad-code"]); return; }
      if (myTeam(code)) { closeSheet(app); onTeam(code); rerender(); toast(app, "이미 들어가 있는 팀이에요"); return; }
      const nick = nickOk(); if (!nick) return;
      t.disabled = true;
      try { const j = await teamApi("POST", { action: "join", code, nick });
        S.nick = nick; S.myTeams.push({ code: j.code, name: j.name, member: j.member, token: j.token, owner: false }); savePrefs();
        await loadTeams(); closeSheet(app); onTeam(j.code); rerender(); toast(app, `'${j.name}' 팀에 들어왔어요`);
      } catch (err) { t.disabled = false; toast(app, teamErr(err)); }
      return;
    }
    if (t.dataset.inv) {
      const tm = teamOf(t.dataset.tid), text = inviteText(tm), link = `${appUrl()}#join=${tm.code}`;
      const copy = (v, msg) => { try { navigator.clipboard.writeText(v).then(() => toast(app, msg), () => toast(app, "복사하지 못했어요 · 글을 길게 눌러 복사해 주세요")); } catch (err) {} };
      if (t.dataset.inv === "kakao") { if (kakaoShareInvite(tm)) return; if (navigator.share) navigator.share({ title: `'${tm.name}' 팀 스크랩함 초대`, text: text.replace(/\n\S+#join=\S+/, ""), url: link }).catch(() => {}); else copy(text, "복사했어요 · 카카오톡에 붙여넣으세요"); return; }
      copy(t.dataset.inv === "link" ? link : text, t.dataset.inv === "link" ? "초대 링크를 복사했어요" : "초대 문구를 복사했어요"); return;
    }
    if (t.dataset.tadd) {
      const a = findArt(t.dataset.tadd), tm = teamOf(S.teamPick) || S.teams[0], mt = tm && myTeam(tm.code);
      if (!a || !tm || !mt) { closeSheet(app); toast(app, "다시 한 번 시도해 주세요"); return; }
      const c = cat(a.cat);
      t.disabled = true;
      try { await teamApi("POST", { action: "add", code: tm.code, token: mt.token, item: { art: a.id, title: a.title, link: a.link || "", src: a.src || "", cat: c ? c.name : "", note: (($("#f-note", app) || {}).value || "").trim() } });
        countShare(a.id); closeSheet(app); await loadTeams(); rerender(); toast(app, `'${tm.name}'에 담았어요`);
      } catch (err) { t.disabled = false; toast(app, teamErr(err)); if (err.status === 403 || err.status === 404) { closeSheet(app); refresh(); } }
      return;
    }
    if (t.dataset.tremove) {
      const [tid, id] = t.dataset.tremove.split(":"), tm = teamOf(tid), mt = myTeam(tid);
      if (!t.dataset.ask) { t.dataset.ask = "1"; t.textContent = "한 번 더"; t.classList.add("ask"); setTimeout(() => { if (t.isConnected) { delete t.dataset.ask; t.textContent = "빼기"; t.classList.remove("ask"); } }, 3000); return; }
      try { await teamApi("POST", { action: "remove", code: tm.code, token: mt.token, id: Number(id) }); tm.items = tm.items.filter((x) => String(x.id) !== id); rerender(); toast(app, "팀 스크랩함에서 뺐어요"); }
      catch (err) {
        if (err.code === "no-item") { tm.items = tm.items.filter((x) => String(x.id) !== id); rerender(); toast(app, "이미 빠진 기사예요"); }
        else { toast(app, teamErr(err)); if (err.status === 403 || err.status === 404) refresh(); }
      }
      return;
    }
    if (t.dataset.tleave || t.dataset.tdel) {
      const code = t.dataset.tleave || t.dataset.tdel, mt = myTeam(code);
      if (!S.askTeamDel) { S.askTeamDel = true; renderSheet(app); return; }
      try { await teamApi("POST", { action: t.dataset.tdel ? "delete" : "leave", code, token: mt.token });
        S.myTeams = S.myTeams.filter((x) => x.code !== code); S.teams = S.teams.filter((x) => x.id !== code); savePrefs();
        S.askTeamDel = false; closeSheet(app); onTeam("mine"); rerender(); toast(app, t.dataset.tdel ? "팀을 삭제했어요" : "팀에서 나왔어요");
      } catch (err) { toast(app, teamErr(err)); }
      return;
    }
  });
  app.addEventListener("input", (e) => {
    if (e.target.id === "f-kw" && S.draft) { const b = $("[data-addcat]", app); if (b) b.disabled = !(S.draft.name.trim() && (S.draft.words.length || e.target.value.trim())); }
    if (e.target.id === "f-team") S.draftTeam = e.target.value;
    if (e.target.id === "f-code") S.draftCode = e.target.value;
    if (e.target.id === "f-nick") S.draftNick = e.target.value;
    if (e.target.id === "f-note") S.draftNote = e.target.value;
  });
}

/* ── PC·휴대폰 동기화 (/api/sync → Supabase) ──
   - 로그인 대신 동기화 코드(DB-XXXX-XXXX-XXXX). 같은 코드를 넣은 기기는 같은 기록(분야·스크랩·출석·도감)을 씀
   - 바뀌면 2초 뒤 서버에 저장, 앱을 다시 볼 때마다 서버 기록을 받아 합침 */
const SYNC_KEY = "daily-briefing-sync", SYNC_BASE_KEY = "daily-briefing-sync-base";
S.sync = { code: "", at: "", dev: "", devices: {}, off: false, busy: false, last: 0, gen: 0, pending: false };
let syncTimer = null, syncRerender = () => {}, syncChain = Promise.resolve();
function saveSync() { try { const { code, at, dev, devices, last, pending } = S.sync; localStorage.setItem(SYNC_KEY, JSON.stringify({ code, at, dev, devices, last, pending })); } catch (e) {} }
function loadSync() {
  try { Object.assign(S.sync, JSON.parse(localStorage.getItem(SYNC_KEY) || "{}")); } catch (e) {}
  if (!S.sync.dev) { S.sync.dev = "d" + Math.random().toString(36).slice(2, 10); saveSync(); }
}
// 마지막으로 서버와 맞춘 기록 (3-way 합치기의 기준점)
function loadBase() { try { return JSON.parse(localStorage.getItem(SYNC_BASE_KEY) || "null"); } catch (e) { return null; } }
function saveBase(d) { try { if (d) localStorage.setItem(SYNC_BASE_KEY, JSON.stringify(d)); else localStorage.removeItem(SYNC_BASE_KEY); } catch (e) {} }
function devName() {
  const u = navigator.userAgent;
  if (/iPhone/.test(u)) return "아이폰"; if (/iPad/.test(u) || (/Macintosh/.test(u) && navigator.maxTouchPoints > 1)) return "아이패드";
  if (/Android/.test(u)) return /Mobile/.test(u) ? "안드로이드 휴대폰" : "안드로이드 태블릿";
  if (/Windows/.test(u)) return "PC (Windows)"; if (/Macintosh/.test(u)) return "Mac"; return "PC";
}
const readLS = (k) => { try { return JSON.parse(localStorage.getItem(k) || "{}"); } catch (e) { return {}; } };
function snapshot() {
  const mine = (S.sync.devices || {})[S.sync.dev];
  const at = mine && Date.now() - mine.at < 3600e3 ? mine.at : Date.now(); // 마지막 사용 시각은 1시간 단위로만 갱신 (매번 저장할 거리가 생기지 않게)
  return { v: 2, prefs: readLS(STORE_KEY), dex: readLS(DEX_KEY), devices: { ...S.sync.devices, [S.sync.dev]: { name: devName(), at } } };
}
const dayNum = (k) => { const [y, m, d] = String(k || "0-0-0").split("-").map(Number); return (y || 0) * 10000 + (m || 0) * 100 + (d || 0); };
const uniq = (...xs) => [...new Set(xs.flat().filter((x) => x != null && x !== ""))];
// 순서와 상관없이 내용이 같은지 (키 순서가 달라도 같은 것으로 봄)
const stable = (v) => Array.isArray(v) ? `[${v.map(stable).join(",")}]` : v && typeof v === "object" ? `{${Object.keys(v).sort().map((k) => JSON.stringify(k) + ":" + stable(v[k])).join(",")}}` : JSON.stringify(v ?? null);
const same = (a, b) => stable(a) === stable(b);
// 목록 3-way: 서버 목록에 '이 기기에서 더한 것'은 더하고 '이 기기에서 뺀 것'은 뺌
function setMerge(b, l, s, key = (x) => x) {
  const K = (arr) => new Map((arr || []).map((x) => [key(x), x]));
  const bm = K(b), lm = K(l), out = K(s);
  bm.forEach((_, k) => { if (!lm.has(k)) out.delete(k); });
  lm.forEach((v, k) => { if (!bm.has(k)) out.set(k, v); });
  return [...out.values()];
}
// 분야 3-way: 이 기기에서 더하거나 고친 분야는 이 기기 것, 지운 분야는 지움, 나머지는 서버 것
function catMerge(b, l, s) {
  const bm = new Map((b || []).map((c) => [c.id, c])), lm = new Map((l || []).map((c) => [c.id, c]));
  let out = (s || []).filter((c) => !(bm.has(c.id) && !lm.has(c.id)));
  lm.forEach((c, id) => {
    const i = out.findIndex((x) => x.id === id);
    if (!bm.has(id) || !same(c, bm.get(id))) { if (i >= 0) out[i] = c; else out.push(c); }
  });
  return out;
}
/* 누적 숫자(읽은 기사·공유·금요일 출석)는 마지막으로 맞춘 기록(base) 이후 이 기기에서 늘어난 만큼을 서버 숫자에 더함
   (전에는 큰 쪽만 남겨서, 두 기기에서 따로 읽으면 한쪽 기록이 사라졌음) */
const addCount = (k, ld, sd, bd) => (bd && bd[k] != null ? (sd[k] || 0) + Math.max(0, (ld[k] || 0) - (bd[k] || 0)) : Math.max(sd[k] || 0, ld[k] || 0));
function mergeDex(ld, sd, bd) {
  const sFirst = (sd.days || 0) > (ld.days || 0) || ((sd.days || 0) === (ld.days || 0) && dayNum(sd.last) >= dayNum(ld.last));
  const hi = sFirst ? sd : ld, lo = sFirst ? ld : sd;
  return { ...lo, ...hi, reads: addCount("reads", ld, sd, bd), shares: addCount("shares", ld, sd, bd), fri: addCount("fri", ld, sd, bd),
    got: { ...(lo.got || {}), ...(hi.got || {}) }, earned: uniq(lo.earned || [], hi.earned || []), ...mergeGold(hi, lo, { ...(lo.got || {}), ...(hi.got || {}) }) };
}
/* 황금알 합치기: 어느 기기에서든 이미 깨어난 전설의 알은 버리고, 같은 알이면 더 많이 찬 쪽을 씀
   (전에는 한 기기에서 부화해 알이 비면 다른 기기의 '부화 전' 알이 되살아났음) */
function mergeGold(hi, lo, got) {
  const live = (e) => e && e.id && !got[e.id];
  let cur = [hi.goldEgg, lo.goldEgg].filter(live).reduce((a, e) => (!a ? e : a.id === e.id && (e.done || 0) > (a.done || 0) ? e : a), null);
  const seen = new Set(cur ? [cur.id] : []), q = [];
  [...(hi.goldQ || []), ...(lo.goldQ || []), lo.goldEgg, hi.goldEgg].forEach((e) => { if (live(e) && !seen.has(e.id)) { seen.add(e.id); q.push({ id: e.id, rand: !!e.rand }); } });
  if (!cur && q.length) { const nx = q.shift(); cur = { id: nx.id, need: GOLD_NEED, done: 0, from: todayKey(), rand: nx.rand }; }
  return { goldEgg: cur ? { ...cur } : null, goldQ: q };
}
/* 합치기: base = 마지막으로 맞춘 기록, l = 이 기기, s = 서버
   - base가 없으면(처음 연결) 설정·분야는 서버 것, 스크랩·팀·출석은 합침
   - base가 있으면 이 기기에서 바뀐 것만 서버 기록 위에 얹음 (지운 것도 지운 대로) */
function merge3(base, l, s) {
  const bp = base && base.prefs, lp = l.prefs || {}, sp = s.prefs || {};
  const SPECIAL = ["scrap", "saved", "read", "readDay", "myTeams", "cats"];
  const p = {};
  const keys = uniq(Object.keys(lp), Object.keys(sp));
  keys.filter((k) => !SPECIAL.includes(k)).forEach((k) => { p[k] = !bp ? (k in sp ? sp[k] : lp[k]) : (same(lp[k], bp[k]) ? sp[k] : lp[k]); });
  if (!bp) {
    p.scrap = uniq(sp.scrap || [], lp.scrap || []);
    p.myTeams = setMerge([], lp.myTeams, sp.myTeams, (t) => t.code);
    p.cats = Array.isArray(sp.cats) && (sp.cats.length || sp.catsVer) ? sp.cats : lp.cats;
  } else {
    p.scrap = setMerge(bp.scrap, lp.scrap, sp.scrap);
    p.myTeams = setMerge(bp.myTeams, lp.myTeams, sp.myTeams, (t) => t.code);
    p.cats = catMerge(bp.cats, lp.cats, sp.cats);
  }
  const sv = { ...(sp.saved || {}), ...(lp.saved || {}) }; p.saved = Object.fromEntries(p.scrap.filter((id) => sv[id]).map((id) => [id, sv[id]]));
  if (lp.readDay === sp.readDay) { p.readDay = lp.readDay; p.read = uniq(sp.read || [], lp.read || []); }
  else { const later = dayNum(lp.readDay) >= dayNum(sp.readDay) ? lp : sp; p.readDay = later.readDay; p.read = later.read || []; }
  Object.keys(p).forEach((k) => p[k] === undefined && delete p[k]);
  return { v: 2, prefs: p, dex: mergeDex(l.dex || {}, s.dex || {}, base && base.dex), devices: { ...(s.devices || {}), ...(l.devices || {}) } };
}
function applyData(d) {
  const before = JSON.stringify(S.cats.map((c) => [c.id, c.words, c.ex]));
  const teamsBefore = S.myTeams.map((t) => t.code).join();
  S.sync.applying = true;
  try { localStorage.setItem(STORE_KEY, JSON.stringify(d.prefs || {})); localStorage.setItem(DEX_KEY, JSON.stringify(d.dex || {})); } catch (e) {}
  loadPrefs(); loadDex();
  S.sync.applying = false;
  if (S.myTeams.map((t) => t.code).join() !== teamsBefore) loadTeams().then(() => syncRerender()).catch(() => {});
  if (JSON.stringify(S.cats.map((c) => [c.id, c.words, c.ex])) !== before) { pruneArts(); fetchNews().then((n) => { applyNews(n); syncRerender(); }).catch(() => {}); }
}
async function syncApi(method, body, code) {
  const r = await fetch("/api/sync" + (code ? `?code=${encodeURIComponent(code)}` : ""), { method, headers: body ? { "Content-Type": "application/json" } : {}, body: body ? JSON.stringify(body) : undefined });
  const j = await r.json().catch(() => ({}));
  if (r.status === 503) { S.sync.off = true; throw Object.assign(new Error("off"), { off: true }); }
  if (!r.ok) throw Object.assign(new Error(j.error || r.status), { status: r.status });
  S.sync.off = false; return j;
}
/* 서버가 준비됐는지 다시 확인 (없는 코드로 물어봐서 404면 준비 완료) */
async function syncProbe() {
  try { await syncApi("GET", null, "DB-2222-2222-2222"); } catch (e) { if (e.status === 404) S.sync.off = false; }
  return !S.sync.off;
}
/* 바뀐 게 있으면 1.5초 뒤 맞추기 (savePrefs·saveDex에서 부름) */
function syncSoon() {
  if (S.sync.applying) return;
  S.sync.gen++; S.sync.pending = true; saveSync();
  if (!S.sync.code) return;
  clearTimeout(syncTimer); syncTimer = setTimeout(syncNow, 1500);
}
/* 맞추기는 한 번에 하나씩 차례로 (받기·합치기·올리기를 한 묶음으로) */
function syncNow() { const run = () => syncOnce().catch(() => {}); syncChain = syncChain.then(run, run); return syncChain; }
async function syncOnce() {
  const code = S.sync.code; if (!code) return;
  S.sync.busy = true;
  try {
    for (let i = 0; i < 4; i++) {
      const g = S.sync.gen;
      const srv = await syncApi("GET", null, code);
      if (S.sync.code !== code) return; // 그사이 연결을 끊었으면 버림
      const local = snapshot(), merged = merge3(loadBase(), local, srv.data || {});
      if (!same(merged.prefs, local.prefs) || !same(merged.dex, local.dex)) { applyData(merged); syncRerender(); }
      saveBase(srv.data || null); // 서버 내용을 받아 반영했으니 기준점은 서버 기록 (올리기가 실패해도 다음에 바르게 합쳐지게)
      let at = srv.updated_at;
      const sd = srv.data || {};
      if (!same(merged.prefs, sd.prefs) || !same(merged.dex, sd.dex) || !same(merged.devices, sd.devices)) {
        try { const j = await syncApi("PUT", { code, data: merged, base: srv.updated_at }); at = j.updated_at; }
        catch (e) { if (e.status === 409 && i < 3) continue; throw e; } // 그사이 다른 기기가 올렸으면 다시 받아서 합침
      }
      if (S.sync.code !== code) return;
      saveBase(merged); S.sync.at = at; S.sync.devices = merged.devices; S.sync.last = Date.now(); S.sync.lost = false; S.sync.err = "";
      if (S.sync.gen === g) S.sync.pending = false;
      saveSync(); return;
    }
  } catch (e) {
    if (e.status === 404) S.sync.lost = true;
    else if (e.status === 413) S.sync.err = "저장된 기록이 너무 커서 맞추지 못했어요";
    else if (e.status === 409) S.sync.err = "다른 기기와 동시에 저장하느라 잠시 못 맞췄어요 · 곧 다시 맞춰요";
    saveSync();
  } finally { S.sync.busy = false; }
}
function syncLine() {
  if (S.sync.code) return `연결됨 · ${S.sync.code}`;
  return "코드 하나로 PC와 휴대폰 기록을 맞춰요";
}
function agoT(t) { if (!t) return "아직 안 맞춤"; const m = Math.round((Date.now() - t) / 60000); return m < 1 ? "방금 맞춤" : m < 60 ? `${m}분 전 맞춤` : `${Math.floor(m / 60)}시간 전 맞춤`; }
function syncSheet(kind) {
  const head = (h) => `<div class="grab"></div><div class="sh-head"><h2>${h}</h2><button type="button" class="x" data-close>닫기</button></div>`;
  const joinBox = (label) => `<div style="display:flex;flex-direction:column;gap:8px"><label class="lbl" for="f-sync">${label} <small>· 다른 기기에서 받은 코드가 있으면</small></label>
      <div style="display:flex;gap:8px"><input class="fld" id="f-sync" placeholder="DB-XXXX-XXXX-XXXX" autocomplete="off" autocapitalize="characters" style="text-transform:uppercase;flex:1;min-width:0"><button type="button" class="cta" style="height:46px;padding:0 18px;flex:none" data-syncjoin>연결</button></div></div>`;
  if (kind === "syncHelp") return head("동기화는 이렇게 해요") + `<p class="tm-p">로그인 대신 <b>동기화 코드</b> 하나로 PC와 휴대폰을 묶어요. 내 분야, 스크랩함, 출석·도감이 같아져요.</p>
    <ol class="sy-steps">
      <li><b>한 기기에서 코드 만들기</b><span>설정 › PC·휴대폰 동기화에서 '새 코드 만들기'를 눌러요. DB-로 시작하는 코드가 생겨요.</span></li>
      <li><b>코드를 다른 기기로 옮기기</b><span>'나에게 보내기'로 카카오톡 '나와의 채팅'에 보내거나, '코드 복사' 후 메모에 붙여넣어요.</span></li>
      <li><b>다른 기기에서 코드 넣기</b><span>그 기기의 같은 화면에서 '다른 기기 코드로 연결'에 붙여넣고 연결을 눌러요. 두 기기 기록이 합쳐져요.</span></li>
      <li><b>끝</b><span>이제 한쪽에서 스크랩하거나 분야를 바꾸면, 다른 기기에서 앱을 다시 열 때 똑같이 보여요.</span></li>
    </ol>
    <div class="copybox"><b>꼭 알아 두세요</b><pre>· 코드가 열쇠예요. 남에게 알려 주지 마세요.
· 코드를 잃어버리면 되찾을 수 없어요. 카톡 '나와의 채팅'에 보내 두면 편해요.
· 팀 초대 코드와는 달라요.</pre></div>
    <button type="button" class="cta" data-sync>${S.sync.code ? "내 코드 보기" : "동기화 시작하기"}</button>`;
  if (S.sync.off) return head("PC·휴대폰 동기화") + `<div class="st-warn">동기화 서버를 준비하고 있어요. 조금 뒤에 다시 열어 주세요. 지금은 이 기기에만 저장돼요.<br><small>(서버에 SUPABASE_URL · SUPABASE_SECRET_KEY 설정이 아직 안 보여요)</small></div><button type="button" class="cta" data-syncretry>다시 확인</button>`;
  const errBox = S.sync.err ? `<div class="st-warn" style="word-break:break-all">오류: ${esc(S.sync.err)}</div>` : "";
  if (!S.sync.code) return head("PC·휴대폰 동기화") + `<p class="tm-p">지금은 기록이 <b>이 기기에만</b> 저장돼요. 코드를 만들면 다른 기기에서도 같은 분야·스크랩·출석·도감을 볼 수 있어요.</p>
    ${errBox}<button type="button" class="cta" data-syncnew ${S.sync.busy ? "disabled" : ""}>이 기기에서 새 코드 만들기</button>
    ${joinBox("다른 기기 코드로 연결")}
    <button type="button" class="lnk" style="align-self:center" data-synchelp>사용 방법 보기</button>`;
  const devs = Object.entries(S.sync.devices || {}).sort((a, b) => b[1].at - a[1].at);
  return head("PC·휴대폰 동기화") + `<div class="tm-code"><small>내 동기화 코드</small><b>${esc(S.sync.code)}</b><span>${S.sync.lost ? "서버에서 이 코드를 찾지 못했어요. 연결을 끊고 다시 만들어 주세요." : `이 코드를 넣은 기기는 모두 같은 기록을 써요 · ${agoT(S.sync.last)}`}</span></div>
    <div class="share-g" style="grid-template-columns:repeat(3,minmax(0,1fr))">
      <button type="button" data-synccopy="code"><span class="ic" style="background:#E6F7EE;color:#11804A">${ICON.copy}</span>코드 복사</button>
      <button type="button" data-synccopy="kakao"><span class="ic" style="background:#FEE500">${ICON.talk}</span>나에게 보내기</button>
      <button type="button" data-syncnow><span class="ic" style="background:#E8EFFF;color:#1D4ED8">${ICON.refresh}</span>지금 맞추기</button></div>
    <div style="display:flex;flex-direction:column;gap:2px"><span class="lbl">이 코드를 쓰는 기기 ${devs.length || 1}대</span>
      ${(devs.length ? devs : [[S.sync.dev, { name: devName(), at: Date.now() }]]).map(([id, d]) => `<div class="sy-dev"><b>${esc(d.name)}${id === S.sync.dev ? " (이 기기)" : ""}</b><span>${id === S.sync.dev ? "지금 사용 중" : `마지막 사용 ${md(new Date(d.at))}`}</span></div>`).join("")}</div>
    ${joinBox("다른 코드로 바꾸기")}
    <div style="display:flex;justify-content:space-between"><button type="button" class="lnk" data-synchelp>사용 방법</button><button type="button" class="lnk" style="color:#B42828" data-syncoff>이 기기 연결 끊기</button></div>`;
}
function bindSync(app, rerender) {
  if (rerender) syncRerender = rerender;
  loadSync();
  const redraw = () => { if (S.sheet && S.sheet.kind.startsWith("sync")) renderSheet(app); syncRerender(); };
  // 앱을 다시 볼 때마다 서버 기록 받아오기
  syncNow().then(redraw);
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible" || S.sync.pending) syncNow().then(redraw); });
  setInterval(() => { if (document.visibilityState === "visible" && S.sync.code) syncNow().then(redraw); }, 60000); // 켜 둔 화면도 1분마다 맞춤
  app.addEventListener("click", async (e) => {
    const t = e.target.closest("button"); if (!t || !app.contains(t)) return;
    if (t.dataset.synchelp !== undefined) { S.sheet = { kind: "syncHelp" }; renderSheet(app); return; }
    if (t.dataset.sync !== undefined) { S.sheet = { kind: "sync" }; renderSheet(app); if (S.sync.code) syncNow().then(redraw); else syncProbe().then(redraw); return; }
    if (t.dataset.syncretry !== undefined) { t.disabled = true; t.textContent = "확인 중…"; const ok = await syncProbe(); redraw(); toast(app, ok ? "동기화 서버가 준비됐어요" : "아직 준비 중이에요"); return; }
    if (t.dataset.synccopy === "code") { try { navigator.clipboard.writeText(S.sync.code).then(() => toast(app, "코드를 복사했어요"), () => toast(app, "복사하지 못했어요 · 코드를 길게 눌러 복사해 주세요")); } catch (err) {} return; }
    if (t.dataset.synccopy === "kakao") {
      const text = `DAILY BRIEFING 동기화 코드: ${S.sync.code}\n다른 기기의 설정 › PC·휴대폰 동기화에서 '다른 기기 코드로 연결'에 넣어 주세요.`;
      if (kakaoShareText(text)) return;
      if (navigator.share) navigator.share({ title: "DAILY BRIEFING 동기화 코드", text }).catch(() => {});
      else { try { navigator.clipboard.writeText(text).then(() => toast(app, "복사했어요 · 카카오톡 '나와의 채팅'에 붙여넣으세요")); } catch (err) {} }
      return;
    }
    if (t.dataset.syncnow !== undefined) { t.disabled = true; await syncNow(); redraw(); toast(app, S.sync.off ? "동기화 서버 준비 중이에요" : S.sync.lost || S.sync.err ? "맞추지 못했어요" : "다른 기기와 맞췄어요"); return; }
    if (t.dataset.syncoff !== undefined) {
      if (!t.dataset.ask) { t.dataset.ask = "1"; t.textContent = "한 번 더 누르면 끊겨요 (기록은 이 기기에 남아요)"; return; }
      clearTimeout(syncTimer); Object.assign(S.sync, { code: "", at: "", lost: false, devices: {}, err: "" }); saveBase(null); saveSync(); renderSheet(app); toast(app, "이 기기 연결을 끊었어요"); return;
    }
    if (t.dataset.syncnew !== undefined) {
      S.sync.busy = true; renderSheet(app);
      try { const data = snapshot(); const j = await syncApi("POST", { data }); Object.assign(S.sync, { code: j.code, at: j.updated_at, pending: false, devices: data.devices, last: Date.now(), lost: false, err: "" }); saveBase(data); saveSync(); toast(app, "코드를 만들었어요 · 다른 기기에 넣어 주세요"); }
      catch (err) { S.sync.err = err.off ? "" : String(err.message || err); toast(app, err.off ? "동기화 서버 준비 중이에요" : "코드를 만들지 못했어요 · 아래 오류 내용을 알려 주세요"); }
      S.sync.busy = false; renderSheet(app); return;
    }
    if (t.dataset.syncjoin !== undefined) {
      const v = ($("#f-sync", app).value || "").trim().toUpperCase().replace(/\s/g, "");
      if (!/^DB-[2-9A-HJ-NP-Z]{4}-[2-9A-HJ-NP-Z]{4}-[2-9A-HJ-NP-Z]{4}$/.test(v)) { toast(app, "DB-XXXX-XXXX-XXXX 모양의 코드를 넣어 주세요"); return; }
      if (v === S.sync.code) { toast(app, "이미 이 코드로 연결돼 있어요"); return; }
      try {
        await syncApi("GET", null, v); // 있는 코드인지 먼저 확인
        clearTimeout(syncTimer); Object.assign(S.sync, { code: v, at: "", lost: false, err: "" }); saveBase(null); saveSync(); // 기준점 없이 합치기: 설정·분야는 그 코드 것, 스크랩·팀·출석은 합침
        await syncNow(); renderSheet(app); syncRerender(); toast(app, S.sync.lost ? "연결하지 못했어요" : "연결했어요 · 두 기기의 기록을 합쳤어요");
      } catch (err) { toast(app, err.off ? "동기화 서버 준비 중이에요" : err.status === 404 ? "없는 코드예요 · 다시 확인해 주세요" : "연결하지 못했어요 · 잠시 뒤 다시 해 주세요"); }
      return;
    }
  });
}
const CREDIT = `<div class="credit">연구정책국 연구정책과<span>Kyeong-seok Kwon</span></div>`;

/* ── 통계: '농촌진흥청'이 들어간 기사만 센다 (/api/stats) ──
   - 내 분야 검색어와 상관없이 모두 같은 기준
   - 네이버에서 거슬러 받을 수 있는 날(최대 1,000건)은 바로 채우고, 그 전 기간은 매일 기록이 쌓이면서 채워짐(5단계) */
const STAT_WORD = "농촌진흥청", STATS_KEY = "daily-briefing-stats-v2";
/* ── 통계 긍정·부정 분류 (모든 사람 공통 단어 규칙) ──
   순서: 예외 표현 지우기 → 부정 단어 있으면 '부정' → 피해 단어가 있고 대응·긍정 단어가 없으면 '현장피해'
         → 긍정 단어 있으면 '긍정' → 나머지 '중립'. 관리자가 기사별로 직접 고친 분류(fix)가 가장 먼저.
   기본값은 2026년 11월 기사 약 2,000건으로 다듬은 것. 매달 1일 함께 점검하며 고쳐 나감 */
const DEFAULT_RULES = {
  v: 4, // 기본 규칙 판 번호. 서버에 저장된 규칙이 이보다 옛 판이면(옛 화면에서 저장된 것) 단어 묶음은 이 기본 규칙을 쓰고, 기사별로 고친 분류만 살림
  neg: ["의혹", "논란", "비판", "질타", "지적", "도마", "뭇매", "철퇴", "과징금", "해킹", "부적정", "쌈짓돈", "혈세", "낮잠", "둔갑", "허위", "표절", "특혜", "갑질", "비리", "횡령", "징계", "무산", "어겼", "소송", "행정심판", "책임론", "삭감", "늑장", "뒷북", "맹탕", "엉터리", "구멍", "턱없이", "무용지물", "껍데기", "전락", "파기", "사실상 실패", "차별", "뒤통수", "두집살림", "헛바퀴", "뒷전", "빨간불", "준다더니", "한다더니", "된다더니", "외치더니", "약속하더니", "%뿐", "％뿐", "'0건'", "‘0건’", "못 미쳐", "비중 하락", "비중은 하락", "비중은 오히려 하락", "후퇴", "유명무실", "저조", "삐걱", "난항", "의문", "사업 중단", "만에 중단", "불법 개조", "여전히 유통", "달랑", "겉돌", "장롱", "역대 최저", "비중 뒷걸음", "손실보상 미흡", "골든타임’ 놓쳐", "골든타임' 놓쳐", "골든타임 놓쳐", "보상은 '반토막'", "손실보상 사각지대", "경보 대상선 제외", "방역 소홀로", "대책 못 믿겠다", "현실과 동떨어진 토마토 손실보상", "소득 없는 손실보상", "보상 ‘사각지대’"],
  weak: ["방치", "사각지대", "유출", "개인정보", "부실", "낭비", "적발", "위반", "반발", "항의", "불만", "불신", "축소", "위축", "미흡", "미비", "실효성", "허점", "외면", "혼선", "잡음", "그쳐", "불과", "공석", "휘청"],
  ctx: ["농진청", "농촌진흥청", "진흥청", "정부", "예산", "국감", "국정감사", "의원", "정책", "사업", "기관", "공공", "행정", "감독", "감사", "연구비", "직원", "공무원", "청장", "위탁", "보안", "R&D", "농정", "지자체", "개보위", "개인정보위", "농기원", "농업기술원", "컨트롤타워"],
  life: ["하면", "먹으면", "마시면", "에 좋은", "좋을까", "증상", "건강", "질환", "피부", "다이어트", "레시피", "요리", "고르는 법", "보관법", "꿀팁"],
  out: ["확진", "전량 폐기", "살처분", "국내 첫 확인", "국내 첫 확산", "첫 발생", "농가 확산", "잇단 감염", "망연자실", "피해현장", "피해 현장", "피해과", "초토화", "쑥대밭", "직격탄", "줄폐사", "확산세", "확산 추세", "전국확산", "초비상", "습격", "피해 확산", "몸살", "우수수", "서도 발생", "농가도 피해", "바이러스' 발생", "바이러스’ 발생", "농사 접는", "줄줄이 폐기", "농가 감염", "바이러스' 감염", "바이러스’ 감염", "도 토마토 바이러스 발생", "개 농가 발생", "토마토 바이러스", "토마토바이러스", "토마토갈색주름", "토마토갈색무름병", "토마토 검역바이러스", "토마토 고병원성 바이러스", "토마토 농가 신종 바이러스", "바이러스 발생 토마토", "감염 토마토", "토마토 폐기", "토마토 농가 손실보상", "토마토 농가 보상", "피해 심해지자", "폐작", "파종기 놓쳐", "농업재해 지정", "농업재해 인정", "토마토 갈색바이러스", "이상기후 여파", "토마토갈색", "마리 폐사", "맥류 파종 지연 현장", "토마토 농가 \"바이러스 피해", "파종 늦어져 생산 차질", "감귤 피해 신고", "덮친 이상기후", "이상기후가 덮친", "가을비에 썩어", "파종 늦어져…정부", "파종 지연…정부보급종", "보리·밀 못 심어", "㏊ 침수 피해", "농작물 피해신고", "우박 농업피해", "농작물 피해 5969㏊", "우박 피해 예상", "호우·우박 피해 긴급 점검", "피해 및 대비상황 긴급점검", "우박 피해 신속 대응", "농작물 5969ha 피해", "피해 신고 5969ha", "피해 신고만 5740", "우박 피해농가", "파종 지연 현장 긴", "우박 피해 본", "토마토 농가들, 보상 기준", "토마토 농가 방제 총력", "정식 지연 피해 대응", "가을비로 아주심기 지연", "비·우박 겹친", "줄줄이 폐사", "양파 재배 피해 대응", "제주 우박 피해", "제주 우박피해", "5969㏊ 피해 신고", "제주지역 우박 피해 복구", "덮친 우박", "서귀포 우박 농작물 피해", "우박·호우 피해 점검", "겨울비…양파·딸기 농가 시름", "우박에 감귤·월동무 피해", "농작물 5740㏊ 피해", "덮친 기상재해", "덮친 ‘슈퍼 엘니뇨’", "우박 피해 농가 지원", "장미 농가 '울상'", "씨앗도 못 뿌린", "콩도 못 거두고", "사료작물 생육 부진", "밀은 못 심고", "[사상 최악의 겨울 장마]", "때아닌 겨울장마에", "피해 감귤 시장격리", "파종 지연 기술지원", "우박 맞은", "마늘밭 우박 피해", "겨울무 우박 피해", "벼 수정불량", "농가에 복구비 190억", "토마토 모종 150만포기 폐기", "밀 파종 지연 대응 현장 점검", "밀 파종 지연 농가"],
  dmg: ["피해", "감염", "바이러스", "병해충", "해충", "폭염", "냉해", "동해", "우박", "가뭄", "습해", "호우", "폐사", "비상", "열과", "일소", "고사", "사고", "중독", "위기", "재해", "병 확산", "병해 확산", "화상병", "구제역", "럼피스킨", "조류인플루엔자", "고병원성", "아프리카돼지열병", "ASF", "탄저병", "참변"],
  mit: ["예방", "줄인", "줄여", "줄이", "감소", "막는", "막아", "막고", "차단", "대응", "대비", "방제", "극복", "최소화", "저감", "방지", "복구", "지원", "요령", "기술", "관리", "대책", "주의", "당부", "점검", "해법", "대안", "뚝", "훈련", "캠페인", "교육", "진단", "안전", "수칙", "신고", "감지", "선별", "토론회", "주의보", "예찰", "연구", "경보", "알림", "알린", "알려", "알리", "정보", "미리", "예측", "예보", "재정리", "분석", "검토", "세요", "해야", "려면", "유의", "살리기", "천적", "친환경", "규명", "분포", "월동", "제어", "잡는", "잡고", "지킨다", "버티는", "견뎌", "품종", "저항성", "바로알기", "골라내", "제거", "살포", "뿌려", "심어야", "하향", "강화", "단축", "추진", "키트", "전달", "생태", "기상도", "경각심", "이길", "찾는다", "강한", "강하고", "줘야", "철저", "꼼짝마", "프로젝트", "출발선", "없앤다", "바꿔달라", "제정안", "발의", "책무", "법안", "개정안", "개발", "협약", "MOU", "맞손", "손잡", "출시", "첫선", "공개", "겨울나기", "회복", "사실은 이렇습니다", "고온 적응", "판정 기준", "겨울 난다", "판단 기준", "10만건 개방", "10만 건 개방", "북한 식량작물", "북한 쌀·옥수수", "피해 2년 연속"],
  pos: ["성공", "절감", "향상", "입증", "효과", "호평", "인기", "특허", "기술이전", "수출", "돌파", "성과", "늘어", "혁신상", "세계서 인정", "세계도 인정", "높였다", "정부 포상", "배 늘었다", "2배 넘었다", "공공인적자원개발 경연", "2배 이상 높여", "생산성 76.4% 증대", "에콰도르 들녘 바꾼", "대한민국 공무원상", "공공앱 629개 중 최우수", "최우수 공공 앱으로 선정", "올해 최우수 공공앱 선정"],
  ex: ["절감 기술 확산", "기술 확산", "현장 확산", "보급 확산", "확산 보급", "확산 속도", "확산 박차", "급부상", "지적재산", "감사패", "청렴", "국정감사 답변", "질의 답변", "유출 여부", "사고조사", "재해율", "차별화", "신고배", "신고 배", "‘신고’", "'신고'", "“신고”", "\"신고\"", "분위기", "사고사망률", "동해안", "중대재해", "구멍병", "구멍 뚫", "세균구멍", "무리 비상", "혁신도시", "혁신 대학", "절감 기술", "성과공유회", "성과 공유회", "성과 평가", "피해 우려", "다이어트 효과", "가능성과", "수출 지원", "특허 출원", "수출 딸기용", "수출용 딸기", "딸기 수출길", "성과확산 경진 결과", "기후위기", "기후 위기", "현장 성과로", "주의→", "효과 물과 비슷", "파급효과", "성과 공유", "감기에 효과", "내한성과", "감기 치료에 효과", "발효과학", "멸종위기", "기후소송", "절감 기대", "절감 해법", "절감 방안", "늘어난 이유", "성과공유", "성과평", "성과관리", "기술이전 편의", "성과 한자리에", "성과 하나로", "성과 확산", "수출의 속사정", "효과 확인", "항산화 효과", "선한 바이러스", "수면 개선 효과", "성과 점검", "기술이전 서비스", "성과확산 경진", "수면에 효과", "성과확산 우수사례", "대응체계' 호평", "성과 공...", "높이는 효과", "의심 증상", "정책 성과 인정받아", "성과 인정…전국 공모전 대상", "수출용 접목선인장", "컨설팅 성과 전국", "‘명가’ 입증", "항암 효과 있는", "치유농업 효과", "기상재해 위험", "내 밭 기상재해", "바이러스 없는", "가뭄 견디고", "수출 현장 점검", "김치 수요 늘어", "분석 효과 입증", "성과·우수 사례 공유", "수면 효과", "성과 전국 대상", "성공 길잡이", "소재화 성공", "사과 재배기술 성과", "수출 경쟁력 높일", "농업재해 대응 성과", "치유농업 성과 인정", "경영비 절감 R&D", "효과를 높이기 위한", "중심 방제 성과", "절감 추진", "한식 연구성과로", "생산성 평균 15% 향상", "생산성 15% 높였다", "에너지 절감부터", "풀어주는 효과", "추위 피해 뒤", "적용 성과 및", "습해 우려", "농어촌 성과 입증", "[성과] 임무 수행", "실천시범사업 성과", "강풍·호우…농진청", "소득 12억 성과", "민원성과", "돌파구 찾는다", "치유 효과 높인", "첫 국가 성과", "활동·성과 돌아봐", "청년농 70여 명 성과", "'0건' 달성", "우수 성과 26점", "재해 대응 성과 입증", "대추 신기술 성과", "외래 병해충 역학조사과", "성과보고회", "독창적 기술로 농가 소득 높였다", "교육 성과 빛났다", "교육성과 인정", "수출 30억달러 목표", "수출 2030년 30억弗로", "포도 성공모델", "현장기술 성과 인정", "돌파구 마련을", "기술보급 성과 빛났다", "농작업 지원 성과", "가뭄에도 '속잎끝마름'", "잎이 우수수", "부를 ‘봄철 해충", "사료비 절감", "이전 성과 앞세워", "농업기술 성과 인정", "매출 50% 늘어", "AI 경영 효과 입증", "고사리", "가뭄 뒤 비에", "태양광·열과", "균형발전 효과는", "양성 성과 거둬", "향상 도모", "장 청소 효과", "가뭄 반응 조절", "감염까지 찾아낸다", "개발 성과···2026 농업기술대상", "혁신 성과…전국 3위", "농업 분야서 기술력 입증", "계절감", "10곳으로 늘어", "전국 최우수 성과", "경축순환농업 성과", "전국 무대서 경쟁력 입증", "수출단지", "성과보고...", "수출 전략", "[사고]", "수출 기술지원", "수출 전 과정", "잠복 감염", "개선 성과로", "연말 성과 풍성", "사료 원료 입증", "언 피해 주...", "실증 성과 사례", "화장품은 수출", "현장 기술보급 성과", "몸살 기운", "안전교육 성과", "수출은 웃는데", "둔갑 막는다", "세계 작물 습격", "농기계 교육 호평", "실이 늘어나는", "없애면 연 10억원 절감", "난방비 절감법", "가능성 입증", "역량 입증", "확산 사업' 성과", "촉촉해야 인기", "‘귀리’ 효과", "절감 요령", "행정 성과", "수출입", "미래농업 경쟁력 입증", "소통의 성과", "공공기관 대성공", "말차 수출 확대", "연임 성공", "검은콩차’ 효과", "막으면 난방비 최대 20% 절감", "효과 불분명", "‘밀·보리’ 늘어", "과학적 품질 경쟁력 입증", "호빵 속 작은 구멍", "점적호스 구멍", "실시간 관리 기술 현장 실증 성공", "농촌지도사업 경쟁력 입증"],
  fix: {},
};
const RULE_GROUPS = [
  ["neg", "부정 (강함)", "제목에 하나라도 있으면 바로 ‘부정’. 가장 먼저 확인해요."],
  ["weak", "부정 (약함)", "아래 ‘기관 맥락’ 단어가 제목에 같이 있을 때만 ‘부정’. 예: ‘방치하면 방광도 위험’은 중립, ‘개인정보 유출…농진청’은 부정."],
  ["ctx", "기관 맥락", "약한 부정 단어를 부정으로 만드는 말이에요."],
  ["life", "생활정보 표현", "건강·요리 같은 생활정보 기사예요. 이 말이 있으면 약한 부정과 현장피해로 보지 않아요(강한 부정은 그대로)."],
  ["out", "현장피해 (확실)", "실제로 피해가 났다는 말이에요. ‘방제’ 같은 대응 단어가 같이 있어도 ‘현장피해’로 봐요. 예: ‘39개 농가 확진…공적 방제’."],
  ["dmg", "현장피해", "피해 단어가 있어도 아래 ‘대응 단어’나 긍정 단어가 같이 있으면 중립으로 봐요."],
  ["mit", "대응 단어", "피해 기사를 농촌진흥청의 대응 기사(중립)로 바꿔요."],
  ["pos", "긍정", "부정·현장피해가 아니고 이 단어가 있으면 ‘긍정’."],
  ["ex", "예외 표현", "이 말이 들어가면 그 부분은 지우고 판단해요. 예: ‘기술 확산’은 피해가 아님."],
];
const CLS = { neg: "부정", dmg: "현장피해", pos: "긍정", neu: "중립" };
const RULES_KEY = "daily-briefing-rules";
let RULES = DEFAULT_RULES, RULES_AT = null;
const normRules = (r) => { const o = {}, cur = !!r && (r.v || 0) >= DEFAULT_RULES.v; ["neg", "weak", "ctx", "life", "out", "dmg", "mit", "pos", "ex"].forEach((g) => { o[g] = cur && Array.isArray(r[g]) ? r[g] : DEFAULT_RULES[g]; }); o.fix = (r && r.fix) || {}; o.v = DEFAULT_RULES.v; return o; };
try { const c = JSON.parse(localStorage.getItem(RULES_KEY) || "null"); if (c && c.rules) { RULES = normRules(c.rules); RULES_AT = c.at; } } catch (e) {}
async function fetchRules() {
  try {
    const r = await fetch(isAdmin() ? `/api/rules?fresh=${Date.now()}` : "/api/rules"); if (!r.ok) return;
    const j = await r.json();
    if (RULES_AT && j.updated_at && j.updated_at < RULES_AT) return; // 캐시에서 온 예전 규칙이면 무시
    RULES = j.rules ? normRules(j.rules) : DEFAULT_RULES; RULES_AT = j.updated_at;
    try { localStorage.setItem(RULES_KEY, JSON.stringify({ rules: j.rules, at: j.updated_at })); } catch (e) {}
  } catch (e) {}
}
function classify(title, R = RULES) {
  const t0 = String(title || "");
  if (R.fix && R.fix[t0]) return { c: R.fix[t0], w: "", fixed: true };
  let t = t0; (R.ex || []).forEach((e) => { if (e) t = t.split(e).join(" "); });
  const hit = (g) => (R[g] || []).find((w) => w && t.includes(w));
  const n = hit("neg"); if (n) return { c: "neg", w: n };
  const life = hit("life"), wk = !life && hit("weak");
  if (wk && hit("ctx")) return { c: "neg", w: wk };
  const o = !life && hit("out"); if (o) return { c: "dmg", w: o }; // 확실한 피해: 대응 단어가 있어도 현장피해
  const d = !life && hit("dmg"), p = hit("pos");
  if (d && !hit("mit") && !p) return { c: "dmg", w: d };
  if (p) return { c: "pos", w: p };
  return { c: "neu", w: "" };
}
/* 제목에서 걸린 단어 표시 */
function markTitle(t, k) { const h = esc(t); if (!k || !k.w) return h; const w = esc(k.w), i = h.indexOf(w); return i < 0 ? h : h.slice(0, i) + `<mark class="cl-${k.c}">${w}</mark>` + h.slice(i + w.length); }
const isAdmin = () => { try { return !!sessionStorage.getItem("db-admin"); } catch (e) { return false; } };
/* 하루 기사 목록 나누기 */
function dayCls(v, R = RULES) { const o = { neg: 0, dmg: 0, pos: 0, neu: 0 }; ((v && v.list) || []).forEach((a) => { o[classify(a[0], R).c]++; }); return o; }

S.statPeriod = 7; S.rda = null;
const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
const md = (d) => `${d.getMonth() + 1}월 ${d.getDate()}일`;
const mdS = (d) => `${d.getMonth() + 1}.${d.getDate()}`;
const dKey = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const fromKey = (k) => { const [y, m, d] = k.split("-").map(Number); return new Date(y, m - 1, d); };
const rdId = (link) => S.arts.find((a) => a.link === link)?.id || "u:" + String(link).slice(0, 200);
async function fetchStats(force) {
  const rp = fetchRules();
  await fetchStatsOnly(force); await rp;
}
async function fetchStatsOnly(force) {
  if (!force) try { const c = JSON.parse(localStorage.getItem(STATS_KEY) || "null"); if (c && c.today === dKey(new Date()) && Date.now() - c.at < 30 * 60000) { S.rda = c; return; } } catch (e) {}
  try {
    let r = await fetch("/api/stats").catch(() => null);
    if (!r || !r.ok) { await new Promise((ok) => setTimeout(ok, 2000)); r = await fetch("/api/stats"); } // 한 번 더 시도
    if (!r.ok) throw new Error(r.status);
    S.rda = await r.json();
    try { localStorage.setItem(STATS_KEY, JSON.stringify(S.rda)); } catch (e) {}
  } catch (e) { S.rda = S.rda || { error: true }; }
}
function statsData() {
  const P = S.statPeriod, weekly = P === 90, R = S.rda && S.rda.days ? S.rda : null;
  const days = [];
  for (let i = P - 1; i >= 0; i--) { const date = addDays(TODAY, -i), k = dKey(date), v = R && R.days[k]; days.push({ i, k, date, ok: !!v, today: i === 0, n: v ? v.n : 0, m: v ? v.m : {}, cl: dayCls(v) }); }
  /* 기록이 없는 앞쪽 기간은 잘라 내지 않고 빈칸으로 둠 (날마다 저장되면서 채워짐). 아래 안내에 기록 시작일만 표시 */
  const first = days.findIndex((x) => x.ok);
  const trimFrom = P > 7 && first > 1 ? days[first].date : null, shown = days, wk = weekly;
  let slots = shown;
  if (wk) { slots = []; for (let w = 0; w * 7 < shown.length; w++) { const part = shown.slice(w * 7, w * 7 + 7), ok = part.filter((x) => x.ok); slots.push({ date: part[0].date, ok: ok.length > 0, partial: ok.length > 0 && ok.length < part.length, n: ok.reduce((s, x) => s + x.n, 0), cl: { neg: ok.reduce((s, x) => s + x.cl.neg, 0), dmg: ok.reduce((s, x) => s + x.cl.dmg, 0) } }); } }
  const okDays = days.filter((x) => x.ok), have = okDays.length;
  const total = okDays.reduce((s, x) => s + x.n, 0);
  const done = okDays.filter((x) => !x.today); // 하루 평균은 다 끝난 날만
  const mc = {}; okDays.forEach((x) => Object.entries(x.m).forEach(([k, n]) => { mc[k] = (mc[k] || 0) + n; }));
  let prev = null;
  if (R) { const pd = []; for (let i = P; i < P * 2; i++) pd.push(R.days[dKey(addDays(TODAY, -i))]); if (pd.every(Boolean)) prev = pd.reduce((s, v) => s + v.n, 0); }
  const best = done.slice().sort((a, b) => b.n - a.n)[0];
  const cl = { neg: 0, dmg: 0, pos: 0, neu: 0 }; okDays.forEach((x) => Object.keys(cl).forEach((c) => { cl[c] += x.cl[c]; }));
  const negs = []; okDays.slice().reverse().forEach((x) => (R.days[x.k].list || []).forEach((a) => { const k = classify(a[0]); if (k.c === "neg") negs.push({ a, k, date: x.date }); }));
  /* 평소보다 많았던 날: 다 끝난 날의 평균보다 1.8배 이상, 15건 넘게 많은 날 + 그날 가장 많이 다룬 소식 */
  const avg = done.length ? done.reduce((s, x) => s + x.n, 0) / done.length : 0;
  const spikes = wk ? [] : done.filter((x) => avg && x.n >= avg * 1.8 && x.n - avg >= 15).sort((a, b) => b.n / avg - a.n / avg).slice(0, 3)
    .map((x) => ({ date: x.date, n: x.n, top: ((R.days[x.k].list || []).slice().sort((a, b) => b[3] - a[3])[0] || [])[0] || "" }));
  return { P, have, weekly: wk, trimFrom, spikes, slots, total, cl, negs, avg, prev, media: Object.entries(mc).sort((a, b) => b[1] - a[1]).slice(0, 5), best };
}
function chartSVG(D, W) {
  const RW = 64, L = 34, R = 6, T = 10, B = D.slots.length <= 7 && !D.weekly ? 34 : 24, ch = 136, H = T + ch + RW + B, cw = W - L - R, n = D.slots.length;
  const max = Math.max(10, ...D.slots.map((s) => s.n)) * (D.spikes && D.spikes.length ? 1.12 : 1), step = Math.ceil(max / 3 / 5) * 5, top = step * 3;
  const bw = cw / n, gap = Math.min(4, bw * 0.25);
  let g = "";
  for (let t = 0; t <= 3; t++) { const y = T + ch - (t * step / top) * ch; g += `<line x1="${L}" x2="${W - R}" y1="${y}" y2="${y}" stroke="var(--line)" stroke-width="1"/><text x="${L - 6}" y="${y + 4}" text-anchor="end" font-size="10" fill="var(--faint)">${t * step}</text>`; }
  let firstMissing = -1, lastMissing = -1;
  D.slots.forEach((s, i) => {
    const x = L + i * bw + gap / 2, w = bw - gap;
    if (!s.ok) { if (firstMissing < 0) firstMissing = i; lastMissing = i; return; } // 기록 없는 날은 빈칸
    const h = s.n / top * ch, y = T + ch - h;
    g += `<rect class="bar" style="animation-delay:${i * (D.weekly ? 50 : n > 7 ? 18 : 60)}ms" x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="#34A98A"${s.today ? ' fill-opacity=".55"' : ""}><title>${md(s.date)} ${s.n}건${s.today ? " (오늘, 집계 중)" : ""}</title></rect>`;
    if (n <= 7) g += `<text x="${x + w / 2}" y="${y - 4}" text-anchor="middle" font-size="10" font-weight="700" fill="var(--sub)">${s.n}</text>`;
    if (!D.weekly) g += `<rect class="hit" data-sday="${dKey(s.date)}" x="${L + i * bw}" y="${T}" width="${bw}" height="${ch}" fill="transparent" tabindex="0" role="button" aria-label="${md(s.date)} 기사 ${s.n}건 보기"><title>${md(s.date)} ${s.n}건 · 눌러서 기사 보기</title></rect>`;
    if (s.partial) g += `<text x="${x + w / 2}" y="${y - 4}" text-anchor="middle" font-size="9" fill="var(--faint)">일부</text>`;
  });
  if (!D.weekly && D.avg > 0 && n > 1) { // 평균 점선
    const y = T + ch - (D.avg / top) * ch;
    g += `<line x1="${L}" x2="${W - R}" y1="${y}" y2="${y}" stroke="var(--sub)" stroke-width="1" stroke-dasharray="4 4" opacity=".55"/>`;
  }
  D.slots.forEach((s, i) => { if (D.spikes && D.spikes.some((p) => +p.date === +s.date)) { const x = L + i * bw + bw / 2, y = T + ch - (s.n / top) * ch - (n <= 7 ? 16 : 4); g += `<text x="${x}" y="${y}" text-anchor="middle" font-size="11" fill="#D6453A">▲</text>`; } });
  if (firstMissing >= 0 && (lastMissing - firstMissing + 1) * bw >= 70) { const mx = L + ((firstMissing + lastMissing + 1) / 2) * bw; g += `<text x="${mx}" y="${T + ch - 10}" text-anchor="middle" font-size="11" font-weight="700" fill="var(--faint)">아직 기록 없음</text>`; }
  /* 막대 아래: 부정·현장피해를 원 크기로 (숫자 없이, 많을수록 크고 진하게). 누르면 그날 그 기사만 */
  const yN = T + ch + 18, yD = T + ch + 48, bmax = Math.max(1, ...D.slots.map((s) => Math.max(s.cl ? s.cl.neg : 0, s.cl ? s.cl.dmg : 0)));
  const rmax = Math.max(4, Math.min(13, bw * 0.46)), rmin = Math.min(4, rmax * 0.55);
  g += `<line x1="${L}" x2="${W - R}" y1="${T + ch + 3}" y2="${T + ch + 3}" stroke="var(--line)" stroke-width="1"/>`;
  g += `<text x="${L - 6}" y="${yN + 4}" text-anchor="end" font-size="10" font-weight="700" fill="#C2372D">부정</text><text x="${L - 6}" y="${yD - 2}" text-anchor="end" font-size="10" font-weight="700" fill="#C96A0A">현장</text><text x="${L - 6}" y="${yD + 10}" text-anchor="end" font-size="10" font-weight="700" fill="#C96A0A">피해</text>`;
  D.slots.forEach((s, i) => {
    if (!s.ok || !s.cl) return; const cx = L + i * bw + bw / 2;
    [["neg", yN, "#D6453A"], ["dmg", yD, "#E07B12"]].forEach(([c, cy, col]) => {
      const v = s.cl[c]; if (!v) return; const r = rmin + Math.sqrt(v / bmax) * (rmax - rmin), op = (0.42 + 0.5 * v / bmax).toFixed(2);
      g += `<circle class="bub${D.weekly ? "" : " hitb"}" cx="${cx}" cy="${cy}" r="${r.toFixed(1)}" fill="${col}" fill-opacity="${op}"${D.weekly ? "" : ` data-sday="${dKey(s.date)}" data-sfilt="${c}" tabindex="0" role="button" aria-label="${md(s.date)} ${CLS[c]} 기사 ${v}건 보기"`}><title>${md(s.date)}${D.weekly ? " 주" : ""} ${CLS[c]} ${v}건</title></circle>`;
    });
  });
  const labIdx = n <= 7 ? D.slots.map((_, i) => i) : [0, Math.floor(n / 2), n - 1];
  labIdx.forEach((i) => {
    const s = D.slots[i], x = L + i * bw + bw / 2;
    if (n <= 7 && !D.weekly) { // 날짜(크게) 위, 요일(작게) 아래 · 주말은 색
      const wd = s.date.getDay(), wc = wd === 0 ? "#D6453A" : wd === 6 ? "#2457E6" : "var(--faint)";
      g += `<text x="${x}" y="${H - 18}" text-anchor="middle" font-size="12" font-weight="800" fill="${s.today ? "var(--accent)" : "var(--ink)"}">${s.date.getDate()}</text><text x="${x}" y="${H - 4}" text-anchor="middle" font-size="10" font-weight="600" fill="${wc}">${["일", "월", "화", "수", "목", "금", "토"][wd]}${s.today ? "·오늘" : ""}</text>`;
    } else g += `<text x="${x}" y="${H - 6}" text-anchor="middle" font-size="10" fill="var(--faint)">${D.weekly ? mdS(s.date) + "주" : mdS(s.date)}</text>`;
  });
  return `<svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="${D.weekly ? "주별" : "일별"} '${STAT_WORD}' 기사 수"><defs><pattern id="hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" fill="var(--line2)"/><line x1="0" y1="0" x2="0" y2="6" stroke="var(--line)" stroke-width="3"/></pattern></defs>${g}</svg>`;
}
/* 통계를 처음 불러올 때: 이삭이가 돋보기로 기사를 살피고, 기사 카드가 바구니로 모이는 장면
   + 살펴본 기사 수가 올라가고, 단계(모으기 → 묶기 → 나누기)가 차례로 켜짐. 움직임 줄이기 설정이면 멈춘 그림 */
function statsLoadingHTML() {
  const card = (i) => `<i class="sl-c" style="--i:${i}"><b></b><s></s><s></s></i>`;
  return `<section class="sl" role="status" aria-live="polite" aria-label="농촌진흥청 관련 기사를 수집·분석 중이에요">
    <div class="sl-stage" aria-hidden="true"><div class="sl-cards">${[0, 1, 2, 3, 4].map(card).join("")}</div>
      <div class="sl-pile"><i></i><i></i><i></i></div>${IMG.magnifier ? `<img class="sl-isak" src="${IMG.magnifier}" alt="">` : ""}</div>
    <b class="sl-t">농촌진흥청 관련 기사를 수집·분석 중이에요</b>
    <span class="sl-n">기사 <em></em>건 살펴보는 중</span>
    <ol class="sl-steps"><li>기사 모으기</li><li>같은 소식 묶기</li><li>부정·긍정 나누기</li></ol>
  </section>`;
}
/* 모바일 그래프 폭: 실제 화면 폭에 맞춤. 340으로 고정하면 폴드를 펼친 세로 화면처럼 넓은 화면에서
   그림 전체가 2배로 확대돼 날짜·요일 글씨가 커 보였음 → 넓어지면 칸만 넓어지고 글씨 크기는 그대로 */
function mobileChartW() {
  const card = document.querySelector(".st-card"), w = card ? card.clientWidth - 32 : Math.min(window.innerWidth, 900) - 64;
  return Math.round(Math.max(240, Math.min(860, w || 340)));
}
/* ── 농진청 기사 검색 (/api/search) ──
   통계 화면 맨 위 검색창. 최근 3개월을 한 번에 찾아 두고 기간은 화면에서 나눔 → 기간마다 몇 건인지 바로 보임 */
S.sq = null; S.sqText = ""; S.sqAt = 0;
/* 오늘 포함 n일 전 날의 0시 */
const sqFrom = (n) => { const d = addDays(TODAY, 1 - n); d.setHours(0, 0, 0, 0); return +d; };
const SQ_PER = [[1, "오늘"], [7, "최근 1주"], [30, "최근 1개월"], [90, "최근 3개월"]];
const sqNorm = (s) => String(s).toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
const sqTerms = (q) => q.split(/\s+/).filter((w) => sqNorm(w));
/* 저장된 날짜별 목록에서도 제목을 찾아 보탬 (띄어쓰기가 달라 네이버가 놓친 기사). 같은 날 비슷한 제목은 빼고 */
function sqMerge(items, q) {
  const terms = sqTerms(q).map(sqNorm).filter((w) => w !== "농진청" && w !== "농촌진흥청"), out = items.slice();
  if (!terms.length || !S.rda || !S.rda.days) return out;
  const words = (t) => new Set(t.split(/[^\p{L}\p{N}]+/u).filter((w) => w.length > 1)), min = sqFrom(90);
  const same = (a, b) => { if (a[2] === b[2] || sqNorm(a[0]) === sqNorm(b[0])) return true; const x = words(a[0]), y = words(b[0]); let n = 0; x.forEach((w) => { if (y.has(w)) n++; }); return n >= 3 && n / Math.min(x.size, y.size) >= 0.6; };
  Object.values(S.rda.days).forEach((v) => (v.list || []).forEach((a) => {
    const t = sqNorm(a[0]); if (a[4] < min || !terms.every((w) => t.includes(w))) return;
    const day = dKey(new Date(a[4])); if (!out.some((b) => dKey(new Date(b[4])) === day && same(a, b))) out.push(a);
  }));
  return out.sort((a, b) => b[4] - a[4]);
}
async function runSearch(app, rerender) {
  const q = S.sqText.replace(/\s+/g, " ").trim().slice(0, 40);
  if (sqNorm(q).length < 2) { toast(app, "두 글자 이상 넣어 주세요"); return; }
  const cur = S.sq = { q, per: 90, loading: true, items: [] }; S.sqAt = 0; rerender();
  let j = null; try { const r = await fetch("/api/search?q=" + encodeURIComponent(q)); if (r.ok) j = await r.json(); } catch (e) {}
  if (S.sq !== cur) return; // 그사이 다른 말을 찾았거나 닫음
  Object.assign(cur, { loading: false, error: !j, raw: (j && j.items) || [], wide: !!(j && j.wide), cut: (j && j.cut) || 0, part: !!(j && j.part) });
  rerender();
}
function sqMark(t, q) {
  const ws = sqTerms(q).map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).sort((a, b) => b.length - a.length); if (!ws.length) return esc(t);
  return String(t).split(new RegExp(`(${ws.join("|")})`, "gi")).map((p, i) => (i % 2 ? `<mark class="sq-hl">${esc(p)}</mark>` : esc(p))).join("");
}
function sqBarHTML() {
  return `<form class="sq" role="search" data-sqform><span class="sq-in"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M16.5 16.5L21 21"/></svg><input id="sq-in" type="text" inputmode="search" enterkeyhint="search" autocomplete="off" maxlength="40" placeholder="농진청 관련 기사 검색" aria-label="농진청 관련 기사 검색" value="${esc(S.sqText)}">${S.sq ? `<button type="button" class="sq-x" data-sqclear aria-label="검색 지우고 통계로">×</button>` : ""}</span><button type="submit" class="sq-go">검색</button></form>`;
}
function sqHTML() {
  const s = S.sq;
  if (s.loading) return `<section class="st-card" role="status"><div class="none">‘${esc(s.q)}’ 기사를 최근 3개월에서 찾고 있어요…</div></section>`;
  const items = sqMerge(s.raw, s.q), inP = (p) => items.filter((a) => a[4] >= sqFrom(p)), list = inP(s.per);
  if (s.error && !items.length) return `<section class="st-card"><div class="none">검색하지 못했어요. 잠시 뒤 다시 찾아 주세요.</div></section>`;
  const day = (t) => (t >= sqFrom(1) ? "오늘" : md(new Date(t)));
  const row = (a) => {
    const c = classify(a[0]), low = sqNorm(a[0]), inTitle = sqTerms(s.q).every((w) => low.includes(sqNorm(w)));
    return `<a class="sd-it" data-rd="${esc(rdId(a[2]))}" href="${esc(safeUrl(a[2]))}" target="_blank" rel="noopener"><span class="sd-t">${c.c !== "neu" ? `<em class="cl-tag ${c.c}">${CLS[c.c]}</em>` : ""}${sqMark(a[0], s.q)}</span>${!inTitle && a[5] ? `<span class="sq-d">${sqMark(a[5], s.q)}</span>` : ""}<span class="sd-m">${day(a[4])} · ${esc(a[1])}${a[3] > 1 ? ` · <b>${a[3]}개 매체</b>` : ""}</span></a>`;
  };
  const none = items.length ? `${s.per === 1 ? "오늘은 아직" : SQ_PER.find((x) => x[0] === s.per)[1] + "에는"} 없어요. 가장 최근 기사는 ${day(items[0][4])}에 나왔어요.` : "최근 3개월 안에 찾은 기사가 없어요.<br>단어를 줄이거나 띄어쓰기를 바꿔 다시 찾아 보세요.";
  return `<section class="st-card"><h3>‘${esc(s.q)}’ 검색 결과 <small>같은 날 같은 소식은 묶어서 셈</small></h3>
    <div class="cl-tabs">${SQ_PER.map(([p, nm]) => `<button type="button" data-sqper="${p}" aria-pressed="${s.per === p}">${nm} <b>${inP(p).length}</b></button>`).join("")}</div>
    ${s.wide ? `<div class="st-warn">농진청 이름이 함께 나온 기사는 없어서, 검색어만으로 찾은 기사예요.</div>` : ""}${s.error ? `<div class="st-warn">연결이 안 돼서 저장된 목록에서만 찾았어요.</div>` : ""}
    <div class="sd-list">${list.map(row).join("") || `<div class="none">${none}</div>`}</div>
    ${s.cut ? `<div class="st-note small">기사가 많아 ${md(new Date(s.cut))} 이전은 일부만 나와요. 단어를 더 넣으면 정확해져요.</div>` : s.part ? `<div class="st-note small">기사가 많아 일부만 나와요. 단어를 더 넣으면 정확해져요.</div>` : ""}</section>
    <button type="button" class="sq-back" data-sqclear>검색 닫고 통계 보기</button>`;
}
function statsHTML(wide) {
  if (S.sq) return `<div class="st${wide ? " st-wide" : ""}">${sqBarHTML()}${sqHTML()}</div>`;
  const per = [[7, "최근 1주"], [30, "최근 1개월"], [90, "최근 3개월"]];
  const tabs = sqBarHTML() + `<div class="st-per" role="tablist">${per.map(([p, nm]) => `<button type="button" role="tab" data-period="${p}" aria-selected="${S.statPeriod === p}">${nm}</button>`).join("")}</div>`;
  const head = `<section class="st-info"><b>'${STAT_WORD}'이 들어간 기사 통계</b><p>내 분야 검색어와 상관없이, 기사 제목이나 내용에 '${STAT_WORD}'이 들어간 기사만 세요. 모든 사람이 같은 숫자를 봐요.${S.rda && S.rda.limited ? " 2027년 1월 25일부터 네이버가 주는 기사 수가 줄어서, 그 뒤 숫자는 실제보다 적을 수 있어요." : ""}</p></section>`;
  if (!S.rda) return `<div class="st${wide ? " st-wide" : ""}">${tabs}${head}${statsLoadingHTML()}</div>`;
  if (S.rda.error) return `<div class="st${wide ? " st-wide" : ""}">${tabs}${head}<div class="st-warn">통계를 불러오지 못했어요. 잠시 뒤 새로고침해 주세요.</div></div>`;
  const D = statsData(), from = fromKey(S.rda.from);
  const chg = D.prev ? Math.round((D.total - D.prev) / D.prev * 100) : null;
  const partialNote = D.have < D.P ? `<div class="st-warn">${md(from)}부터 기사 수가 모여 있어요 (${D.P}일 중 ${D.have}일). 빗금 칸은 아직 모이지 않은 날이고, 앞으로 매일 채워져요.</div>` : "";
  /* 많이 보도된 소식: 오늘 것을 먼저, 5개가 안 되면 어제 여러 매체가 다룬 소식으로 채움 (오전엔 오늘 소식이 적어서) */
  const issues = (S.rda.issues || []).map(([t, n, link]) => [t, n, link, "오늘"]);
  if (issues.length < 5) {
    const yv = S.rda.days && S.rda.days[dKey(addDays(TODAY, -1))], seen = new Set(issues.map((x) => x[0]));
    ((yv && yv.list) || []).filter((a) => a[3] > 1 && !seen.has(a[0])).sort((a, b) => b[3] - a[3]).slice(0, 5 - issues.length).forEach((a) => issues.push([a[0], a[3], a[2], "어제"]));
  }
  return `<div class="st${wide ? " st-wide" : ""}">
    ${tabs}${head}${partialNote}
    <div class="st-tiles">
      <div><small>기사 수</small><b>${D.total.toLocaleString()}<span>건</span></b></div>
      <div><small>하루 평균</small><b>${D.avg.toFixed(1)}<span>건</span></b>${D.best ? `<em>가장 많은 날 ${md(D.best.date)} ${D.best.n}건</em>` : ""}</div>
      <div><small>이전 기간 대비</small>${chg === null ? `<b class="na">비교 전</b><em>이전 ${D.P}일 데이터가 아직 없어요</em>` : `<b class="${chg >= 0 ? "up" : "down"}">${chg >= 0 ? "+" : ""}${chg}<span>%</span></b>`}</div>
    </div>
    ${clsHTML(D)}
    <section class="st-card"><h3>${D.weekly ? "주별" : "일별"} 기사 수 <small>${D.weekly ? "오늘은 집계 중이라 연하게 표시" : "막대나 원을 누르면 그날 기사를 볼 수 있어요"}</small></h3>${cmpHTML()}${chartSVG(D, wide ? 1120 : mobileChartW())}<div class="cl-lg"><span><i class="neg"></i>부정(기관 평판)</span><span><i class="dmg"></i>현장피해(재해·병해)</span><span class="f">원이 클수록 많아요</span>${!D.weekly && D.avg ? `<span class="f">점선은 하루 평균 ${Math.round(D.avg)}건</span>` : ""}</div>${spikeHTML(D)}${D.trimFrom ? `<div class="st-note small">${md(D.trimFrom)}부터 모은 기록이에요 · 날마다 쌓이면 ${D.P === 90 ? "3개월" : "1개월"} 추이가 채워져요</div>` : ""}</section>
    <div class="st-cols">
    <section class="st-card"><h3>많이 다룬 매체 <small>이 기간 상위 5</small></h3>${D.media.length ? D.media.map(([m, n], i) => `<div class="st-bar"><span>${i + 1}. ${esc(m)}</span><i><em style="width:${n / D.media[0][1] * 100}%;background:#34A98A"></em></i><b>${n}</b></div>`).join("") : `<div class="st-note small">아직 기사가 없어요</div>`}</section>
    <section class="st-card"><h3>많이 보도된 소식 <small>오늘 · 어제, 여러 매체가 함께 다룬 기사</small></h3>${issues.length ? issues.map(([t, n, link, when], i) => `<a class="st-rank" data-rd="${esc(rdId(link))}" href="${esc(safeUrl(link))}" target="_blank" rel="noopener"><em>${i + 1}</em><span>${when === "어제" ? `<i class="st-day">어제</i>` : ""}${esc(t)}</span><b>${n}개 매체</b></a>`).join("") : `<div class="st-note small">여러 매체가 함께 다룬 소식이 아직 없어요</div>`}</section>
    </div>
    <div class="st-note small">네이버 뉴스 검색 기준 · 30분마다 갱신 · 같은 소식을 여러 매체가 쓰면 각각 셉니다.</div>
  </div>`;
}
/* 평소보다 많았던 날 (그래프의 ▲) — 그날 가장 많이 다룬 소식과 함께, 누르면 그날 기사 */
function spikeHTML(D) {
  if (!D.spikes || !D.spikes.length) return "";
  const WD = ["일", "월", "화", "수", "목", "금", "토"];
  return `<div class="st-spk"><b>▲ 평소보다 많았던 날</b>${D.spikes.map((p) => `<button type="button" data-sday="${dKey(p.date)}"><span class="d">${md(p.date)}(${WD[p.date.getDay()]}) · ${p.n}건 <em>평균의 ${(p.n / D.avg).toFixed(1)}배</em></span><span class="t">${esc(p.top)}</span></button>`).join("")}</div>`;
}
/* 오늘은 집계 중: 어제 같은 시각까지와 비교 */
function cmpHTML() {
  const c = S.rda && S.rda.cmp; if (!c) return "";
  const [t, y] = c, d = t - y;
  return `<span class="st-cmp">오늘 지금까지 <b>${t}건</b> · 어제 이 시각 ${y}건 <em class="${d > 0 ? "up" : d < 0 ? "dn" : ""}">${d > 0 ? "▲" : d < 0 ? "▼" : "−"}${Math.abs(d) || ""}</em></span>`;
}
/* 부정·현장피해·긍정 요약 + 확인이 필요한 기사 */
function clsHTML(D) {
  const top = D.negs.slice().sort((a, b) => b.date - a.date || (b.a[3] || 0) - (a.a[3] || 0)).slice(0, 3);
  const item = ({ a, k, date }) => `<a class="cl-al" data-rd="${esc(rdId(a[2]))}" href="${esc(safeUrl(a[2]))}" target="_blank" rel="noopener"><span class="t">${markTitle(a[0], k)}</span><span class="m">${esc(a[1])} · ${md(date)}${a[3] > 1 ? ` · ${a[3]}개 매체` : ""}</span></a>`;
  return `<div class="cl-kpis"><div class="neg"><small>부정</small><b>${D.cl.neg}</b></div><div class="dmg"><small>현장피해</small><b>${D.cl.dmg}</b></div><div class="pos"><small>긍정</small><b>${D.cl.pos}</b></div></div>
    <section class="st-card cl-alert"><h3><i></i>확인이 필요한 기사 <small>이 기간 부정 ${D.cl.neg}건 · 같은 소식은 묶어서 셈</small></h3>
    ${top.length ? top.map(item).join("") + (D.negs.length > 3 ? `<button type="button" class="cl-more" data-negall>부정 기사 ${D.negs.length}건 모두 보기 ›</button>` : "") : `<div class="st-note small">이 기간에는 부정으로 나뉜 기사가 없어요.</div>`}</section>`;
}
/* 기사 줄: 분류 점·꼬리표·걸린 단어 + 관리자는 분류 고치기 */
function clsItem(a, at) {
  const [t, src, link, media] = a, k = classify(t);
  const fix = isAdmin() ? `<select class="cl-fix" data-fix="${esc(t)}" aria-label="분류 고치기">${Object.entries(CLS).map(([c, nm]) => `<option value="${c}"${c === k.c ? " selected" : ""}>${nm}</option>`).join("")}</select>` : "";
  return `<div class="cl-row"><i class="cl-dot ${k.c}"></i><a class="sd-it" data-rd="${esc(rdId(link))}" href="${esc(safeUrl(link))}" target="_blank" rel="noopener"><span class="sd-t">${k.c !== "neu" ? `<em class="cl-tag ${k.c}">${CLS[k.c]}</em>` : ""}${markTitle(t, k)}</span><span class="sd-m">${esc(src)}${media > 1 ? ` · <b>${media}개 매체</b>` : ""}${at}${k.fixed ? " · 직접 고친 분류" : ""}</span></a>${fix}</div>`;
}
function statNegSheet() {
  const D = statsData();
  return `<div class="grab"></div><div class="sh-head"><h2>부정 기사 ${D.negs.length}건</h2><button type="button" class="x" data-close>닫기</button></div>
    <p class="tm-p">최근 ${D.P}일 · 최근 날짜부터</p><div class="sd-list">${D.negs.map(({ a, date }) => clsItem(a, ` · ${md(date)}`)).join("") || `<div class="st-note">부정 기사가 없어요.</div>`}</div>`;
}
function statDaySheet(k) {
  const v = S.rda && S.rda.days && S.rda.days[k]; const d = fromKey(k);
  const head = `<div class="grab"></div><div class="sh-head"><h2>${md(d)} '${STAT_WORD}' 기사</h2><button type="button" class="x" data-close>닫기</button></div>`;
  if (!v) return head + `<div class="st-note">이날 기사 목록이 없어요.</div>`;
  const all = v.list || [], f = S.sdFilt || "all", cl = dayCls(v);
  const list = f === "all" ? all : all.filter((a) => classify(a[0]).c === f);
  const tabs = `<div class="cl-tabs">${[["all", "전체", all.length], ["neg", "부정", cl.neg], ["dmg", "현장피해", cl.dmg], ["pos", "긍정", cl.pos], ["neu", "중립", cl.neu]].map(([c, nm, n]) => `<button type="button" class="${c}" data-sfilt2="${c}" aria-pressed="${f === c}">${nm} <b>${n}</b></button>`).join("")}</div>`;
  return head + tabs + `<p class="tm-p">모두 <b>${v.n}건</b>${k === dKey(new Date()) ? " (오늘, 집계 중)" : ""} · 같은 소식은 묶어서 여러 매체가 다룬 순으로 보여 줘요${list.length >= 80 ? " (상위 80개 소식)" : ""}.</p>
    <div class="sd-list">${list.map((a) => clsItem(a, ` · ${new Date(a[4]).getHours()}시`)).join("") || `<div class="st-note">${all.length ? "이 분류에 해당하는 기사가 없어요." : "목록을 불러오지 못했어요. 새로고침 후 다시 열어 주세요."}</div>`}</div>`;
}
/* 통계 단어 규칙 (설정) — 누구나 볼 수 있고, 관리자만 고침 */
function rulesSheet() {
  const adm = isAdmin(), R = adm ? (S.rdraft = S.rdraft || JSON.parse(JSON.stringify(RULES))) : RULES;
  const D = S.rda && S.rda.days ? S.rda : null; const pv = { neg: 0, dmg: 0, pos: 0 }, cur = { neg: 0, dmg: 0, pos: 0 };
  if (D) for (let i = 0; i < 7; i++) { const v = D.days[dKey(addDays(TODAY, -i))]; if (!v) continue; const a = dayCls(v, R), b = dayCls(v); ["neg", "dmg", "pos"].forEach((c) => { pv[c] += a[c]; cur[c] += b[c]; }); }
  const diff = (c) => (adm && pv[c] !== cur[c] ? ` <em>(${pv[c] > cur[c] ? "+" : ""}${pv[c] - cur[c]})</em>` : "");
  const nfix = Object.keys(R.fix || {}).length;
  return `<div class="grab"></div><div class="sh-head"><h2>통계 단어 규칙</h2><button type="button" class="x" data-close>닫기</button></div>
    ${adm ? `<div class="rl-lock on">관리자 모드 · 저장하면 모든 사람의 통계에 같이 적용돼요 <button type="button" data-rlogout>나가기</button></div>`
      : `<div class="rl-lock">기사 제목에 든 단어로 부정·현장피해·긍정을 나눠요. 고치기는 관리자만 할 수 있어요.<div class="rl-in"><input class="fld" type="password" id="rl-key" placeholder="관리자 비밀번호" autocomplete="current-password"><button type="button" class="addbtn" data-rlogin>들어가기</button></div></div>`}
    ${RULE_GROUPS.map(([g, nm, help]) => `<section class="rl-g ${g}"><h3>${nm}<small>${R[g].length}개</small></h3><p>${help}</p><div class="rl-chips">${R[g].map((w) => `<span>${esc(w)}${adm ? `<button type="button" data-rdel="${g}" data-w="${esc(w)}" aria-label="${esc(w)} 빼기">×</button>` : ""}</span>`).join("")}</div>
      ${adm ? `<div class="rl-add"><input class="fld" data-raddin="${g}" placeholder="${nm}에 단어 추가 (쉼표로 여러 개)" maxlength="60"><button type="button" class="addbtn" data-radd="${g}">추가</button></div>` : ""}</section>`).join("")}
    ${nfix ? `<p class="tm-p">기사별로 직접 고친 분류 ${nfix}건 ${adm ? `<button type="button" class="cl-more" data-rfixclear>모두 지우기</button>` : ""}</p>` : ""}
    <div class="rl-prev"><b>${adm ? "이 규칙으로 지난 7일을 나누면" : "지난 7일 결과"}</b><div><span class="neg">부정 ${pv.neg}${diff("neg")}</span><span class="dmg">현장피해 ${pv.dmg}${diff("dmg")}</span><span class="pos">긍정 ${pv.pos}${diff("pos")}</span></div>${RULES_AT ? `<small>마지막 저장 ${md(new Date(RULES_AT))}</small>` : "<small>기본 규칙 사용 중</small>"}</div>
    ${adm ? `<button type="button" class="addbtn rl-save" data-rsave>저장하고 모두에게 적용</button>
      <p class="tm-p">매일 0시 30분 통계 자동 저장 · <button type="button" class="cl-more" data-scheck>지금 저장해 보기</button></p>` : ""}`;
}
function bindStats(app, rerender) {
  app.addEventListener("input", (e) => { if (e.target.id === "sq-in") { S.sqText = e.target.value; S.sqAt = Date.now(); } });
  app.addEventListener("submit", (e) => { if (!e.target.closest("[data-sqform]")) return; e.preventDefault(); S.sqText = $("#sq-in", app).value; runSearch(app, rerender); });
  // 폴드 펼치기·접기, 가로·세로 돌리기로 폭이 바뀌면 그래프를 새 폭으로 다시 그림
  let lastW = 0, rt; window.addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(() => {
    if (!document.querySelector(".st-card svg") || document.querySelector(".st.st-wide")) return;
    const w = mobileChartW(); if (lastW && Math.abs(w - lastW) < 24) return; lastW = w; rerender(); }, 200); });
  const openDay = (el) => { S.sdFilt = el.dataset.sfilt || "all"; S.sheet = { kind: "statDay", arg: el.dataset.sday }; renderSheet(app); };
  const adminFetch = (method, body) => { let key = ""; try { key = sessionStorage.getItem("db-admin") || ""; } catch (e) {} return fetch("/api/rules", { method, headers: { "Content-Type": "application/json", "X-Admin-Key": key }, body: body ? JSON.stringify(body) : undefined }); };
  const addWords = (g) => { const inp = $(`[data-raddin="${g}"]`, app); if (!inp) return; const ws = inp.value.split(",").map((w) => w.replace(/\s+/g, " ").trim()).filter((w) => w && w.length <= 30);
    if (!ws.length) return; const arr = S.rdraft[g]; ws.forEach((w) => { if (!arr.includes(w)) arr.push(w); }); renderSheet(app); toast(app, `${ws.join(", ")} 추가 · 저장해야 적용돼요`); };
  app.addEventListener("keydown", (e) => { const i = e.target.closest && e.target.closest("[data-raddin]"); if (i && e.key === "Enter" && !e.isComposing) { e.preventDefault(); addWords(i.dataset.raddin); } const k = e.target.id === "rl-key"; if (k && e.key === "Enter") { e.preventDefault(); $("[data-rlogin]", app)?.click(); } });
  app.addEventListener("change", async (e) => {
    const sel = e.target.closest && e.target.closest("select[data-fix]"); if (!sel || !isAdmin()) return;
    const R = JSON.parse(JSON.stringify(RULES)); R.fix = R.fix || {}; const t = sel.dataset.fix;
    let auto; { const tmp = { ...R, fix: {} }; auto = classify(t, tmp).c; }
    if (sel.value === auto) delete R.fix[t]; else R.fix[t] = sel.value;
    const r = await adminFetch("PUT", { rules: R, base: RULES_AT });
    if (r.ok) { RULES = normRules(R); RULES_AT = (await r.json()).updated_at; try { localStorage.setItem(RULES_KEY, JSON.stringify({ rules: R, at: RULES_AT })); } catch (x) {} toast(app, `‘${CLS[sel.value]}’(으)로 고쳤어요 · 모두에게 적용`); renderSheet(app); rerender(); }
    else toast(app, r.status === 413 ? "고친 분류가 너무 많아요 · 규칙 화면에서 정리해 주세요" : r.status === 409 ? "다른 관리자가 방금 규칙을 바꿨어요 · 새로고침 후 다시 해 주세요" : r.status === 401 ? "관리자 비밀번호가 바뀌었어요 · 다시 들어가 주세요" : "저장하지 못했어요");
  });
  app.addEventListener("click", (e) => { const h = e.target.closest("[data-sday]"); if (h && app.contains(h)) openDay(h); });
  app.addEventListener("keydown", (e) => { const h = e.target.closest && e.target.closest("[data-sday]"); if (h && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); openDay(h); } });
  app.addEventListener("click", async (e) => {
    const t = e.target.closest("button"); if (!t || !app.contains(t)) return;
    if (t.dataset.sqper && S.sq) { S.sq.per = +t.dataset.sqper; rerender(); return; }
    if (t.dataset.sqclear !== undefined) { S.sq = null; S.sqText = ""; S.sqAt = 0; rerender(); return; }
    if (t.dataset.period) { S.statPeriod = +t.dataset.period; rerender(); return; }
    if (t.dataset.sfilt2) { S.sdFilt = t.dataset.sfilt2; renderSheet(app); return; }
    if (t.dataset.negall !== undefined) { S.sheet = { kind: "statNeg" }; renderSheet(app); return; }
    if (t.dataset.rules !== undefined) { S.rdraft = null; S.sheet = { kind: "rules" }; renderSheet(app); fetchRules().then(() => { if (S.sheet && S.sheet.kind === "rules" && !isAdmin()) renderSheet(app); }); return; }
    if (t.dataset.rlogin !== undefined) {
      const v = ($("#rl-key", app) || {}).value || ""; if (!v) return;
      try { sessionStorage.setItem("db-admin", v); } catch (x) {}
      const r = await adminFetch("POST").catch(() => null);
      if (r && r.ok) { await fetchRules(); S.rdraft = null; toast(app, "관리자 모드예요"); renderSheet(app); rerender(); }
      else { try { sessionStorage.removeItem("db-admin"); } catch (x) {} toast(app, r && r.status === 503 ? "관리자 비밀번호가 아직 설정되지 않았어요 (Vercel STATS_ADMIN_KEY)" : "비밀번호가 맞지 않아요"); }
      return;
    }
    if (t.dataset.scheck !== undefined) {
      let key = ""; try { key = sessionStorage.getItem("db-admin") || ""; } catch (x) {}
      t.disabled = true; toast(app, "저장하는 중… (10초쯤 걸려요)", 20000);
      const r = await fetch("/api/stats-save", { method: "POST", headers: { "X-Admin-Key": key } }).catch(() => null); t.disabled = false;
      const j = r ? await r.json().catch(() => ({})) : {};
      if (r && r.ok) toast(app, `저장 성공 · 이번에 ${j.saved.length}일 · 지금까지 ${j.stored}일 보관 중${j.cron ? "" : " · CRON_SECRET이 없어 자동 저장은 안 돼요"}`, 7000);
      else toast(app, !r ? "연결하지 못했어요" : r.status === 401 ? "비밀번호가 맞지 않아요 · 다시 들어가 주세요" : r.status === 503 ? "Supabase·네이버 설정이 없어요" : j.where === "supabase" ? "Supabase에 저장하지 못했어요 · stat_days 표를 확인해 주세요" : "네이버에서 기사를 받지 못했어요", 7000);
      return;
    }
    if (t.dataset.rlogout !== undefined) { try { sessionStorage.removeItem("db-admin"); } catch (x) {} S.rdraft = null; renderSheet(app); rerender(); return; }
    if (t.dataset.rdel && S.rdraft) { const g = t.dataset.rdel; S.rdraft[g] = S.rdraft[g].filter((w) => w !== t.dataset.w); renderSheet(app); return; }
    if (t.dataset.radd && S.rdraft) { addWords(t.dataset.radd); return; }
    if (t.dataset.rfixclear !== undefined && S.rdraft) { S.rdraft.fix = {}; renderSheet(app); return; }
    if (t.dataset.rsave !== undefined && S.rdraft) {
      t.disabled = true; const r = await adminFetch("PUT", { rules: S.rdraft, base: RULES_AT }).catch(() => null); t.disabled = false;
      if (r && r.ok) { RULES = normRules(S.rdraft); RULES_AT = (await r.json()).updated_at; try { localStorage.setItem(RULES_KEY, JSON.stringify({ rules: S.rdraft, at: RULES_AT })); } catch (x) {} S.rdraft = null; toast(app, "저장했어요 · 모든 사람의 통계에 적용돼요"); renderSheet(app); rerender(); }
      else toast(app, r && r.status === 413 ? "단어가 너무 많거나 길어요 (한 묶음 400개 · 한 단어 30자까지)" : r && r.status === 409 ? "다른 관리자가 방금 저장했어요 · 닫았다 다시 열어 주세요" : r && r.status === 401 ? "비밀번호가 맞지 않아요 · 다시 들어가 주세요" : "저장하지 못했어요");
    }
  });
}

S.cats.forEach((c) => { c.count = artsOf(c.id).length; });

/* ── 분야 전체 보기: 그 분야 오늘 기사 전체 ── */
S.catView = { id: null, sort: "new", unread: false };
function catDetailHTML(id, wide) {
  const c = cat(id); if (!c) return "";
  let list = artsOf(id).slice();
  const unreadN = list.filter((a) => !S.read.has(a.id)).length;
  if (S.catView.unread) list = list.filter((a) => !S.read.has(a.id));
  list.sort(S.catView.sort === "new" ? (a, b) => (b.t || 0) - (a.t || 0) : (a, b) => (b.media || 1) - (a.media || 1) || (b.t || 0) - (a.t || 0));
  const issue = S.catView.unread ? null : artsOf(id).filter((a) => (a.media || 0) >= 3).sort((a, b) => b.media - a.media)[0];
  if (issue) list = list.filter((a) => a.id !== issue.id);
  return `<div class="cd" style="${cvars(c)}">
    <div class="cd-h"><div><span class="cd-nm">${esc(c.name)}</span><small>오늘 ${c.count}건 · 검색어 ${(c.words || []).map(esc).join(", ")}</small></div><button type="button" class="cd-edit" data-edit="${c.id}">수정</button></div>
    <div class="cd-bar">
      <div class="cd-seg"><button type="button" data-cdsort="new" aria-pressed="${S.catView.sort === "new"}">최신순</button><button type="button" data-cdsort="media" aria-pressed="${S.catView.sort === "media"}">많이 보도된 순</button></div>
      <button type="button" class="cd-unread" data-cdunread aria-pressed="${S.catView.unread}">안 읽은 것만 ${unreadN}</button></div>
    ${issue ? `<div class="cd-issue"><span class="chip issue">이 분야 오늘의 이슈 · ${issue.media}개 매체</span><button type="button" class="t" data-open="${issue.id}">${esc(issue.title)}</button></div>` : ""}
    ${list.length ? `<div class="list">${list.map((a) => itemHTML(a, { chip: false })).join("")}</div>` : `<div class="none">안 읽은 기사가 없어요. 오늘 이 분야는 다 읽었어요!</div>`}
    <div class="st-note small" style="text-align:center">어제 기사는 다음 날 아침까지 이곳에 남아 있어요.</div></div>`;
}
function bindCat(app, rerender) {
  app.addEventListener("click", (e) => {
    const t = e.target.closest("button"); if (!t || !app.contains(t)) return;
    if (t.dataset.cdsort) { S.catView.sort = t.dataset.cdsort; rerender(); }
    if (t.dataset.cdunread !== undefined) { S.catView.unread = !S.catView.unread; rerender(); }
  });
}


/* ── 실제 화면 모션: 렌더 직후 이번 동작에 맞는 효과만 붙인다 ── */
const FX = {};
let freshLeft = true;
function applyFX(app) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (Date.now() - S.sqAt < 5000) { const i = app.querySelector("#sq-in"); if (i && document.activeElement !== i) { i.focus({ preventScroll: true }); i.setSelectionRange(i.value.length, i.value.length); } } // 검색어를 쓰는 중에 화면이 다시 그려져도 이어서 쓰게
  if (FX.read) { const el = app.querySelector(`.it[data-aid="${FX.read}"]`); if (el) el.classList.add("justread"); }
  if (FX.att) { const d = app.querySelectorAll(".att .dots i")[FX.att - 1]; if (d) d.classList.add("fill"); if (FX.attDone) { const a = app.querySelector(".att"); if (a) setTimeout(() => a.classList.add("done"), 380); } }
  if (FX.star) { app.querySelectorAll(`[data-scrap="${FX.star}"]`).forEach((b) => b.classList.add("pop")); const nb = app.querySelector('.nav [data-tab="scrap"], .pnav [data-tab="scrap"]'); if (nb) nb.classList.add("bump"); }
  if (!FX.seenToday) {
    const mix = app.querySelector(".mix"); const num = app.querySelector(".top .num");
    if (mix || num) { FX.seenToday = true; if (mix) mix.classList.add("play");
      if (num && !reduce) { const end = +num.textContent, t0 = performance.now(); const step = (t) => { const p = Math.min(1, (t - t0) / 700); num.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); }; num.textContent = "0"; requestAnimationFrame(step); } }
  }
  if (FX.relAnim) { const rb = app.querySelector(".relbox"); if (rb) requestAnimationFrame(() => requestAnimationFrame(() => rb.classList.add("open"))); }
  if (FX.enter) { const sc = app.querySelector(FX.enter); if (sc) sc.classList.add("enter"); }
  const hatch = FX.hatch, goldNew = FX.goldNew;
  ["read", "att", "attDone", "star", "relAnim", "enter", "hatch", "goldNew"].forEach((k) => delete FX[k]);
  /* 새 친구·랜덤 전설·조건 전설 황금알을 모두 한 줄로 세워 차례로 한 장씩 보여 줌.
     이미 화면이 떠 있거나 대기 중이면 뒤에 붙이기만 함 (덮어쓰거나 토스트로 흘려보내지 않음) */
  const add = [...(hatch || []), ...(goldNew || []).map((id) => "!gold:" + id)];
  if (add.length) {
    const busy = HXQ.length || HXT || $$(".hx", app).length;
    HXQ.push(...add);
    if (!busy) HXT = setTimeout(() => { HXT = 0; hatchNext(app); }, 900);
  }
}
let HXQ = [], HXT = 0;
function hatchNext(app) { const id = HXQ.shift(); if (id) showHatch(app, id); }
function showHatch(app, id) {
  if (id === "!found") return showFound(app);
  if (id.startsWith("!gold:")) return showGoldGot(app, id.slice(6));
  const x = DEX.items.find((y) => y.id === id);
  $$(".hx", app).forEach((n) => n.remove());
  const gold = x.kind === "legend";
  const el = document.createElement("div"); el.className = "hx" + (gold ? " gold" : ""); el.setAttribute("role", "dialog"); el.setAttribute("aria-label", "새 친구를 만났어요");
  el.innerHTML = `<div class="hx-card"><div class="hx-top">${gold ? "황금알이 깨어났어요!" : `출석 ${DEX.days}일 달성!`}</div>
    <div class="hx-stage"><div class="hx-egg"><img class="w" src="${gold ? IMG.gEgg : IMG.egg}" alt=""><img class="b" src="${gold ? IMG.gEggBot : IMG.eggBot}" alt=""><img class="a" src="${gold ? IMG.gEggTop : IMG.eggTop}" alt=""></div>${x.img ? `<img src="${IMG[x.img]}" alt="${esc(x.name)}">` : `<span class="hx-sp">${dexArt(x, true)}</span>`}</div>
    <div class="hx-txt"><small>${dexNo(x)}</small><b>${esc(x.name)}</b><span>${gold ? "전설 친구를 만났어요" : "새 친구를 만났어요"}</span></div>
    <div class="hx-btns"><button type="button" class="cta" data-hxgo>도감에서 보기</button><button type="button" class="hx-x" data-hxclose>닫기</button></div></div>`;
  app.append(el);
  setTimeout(() => el.classList.add("shake"), 250);
  setTimeout(() => el.classList.add("open"), 1500);
}

/* 랜덤 전설: 일반 알이 흔들리다 황금알로 바뀌는 장면 */
function showFound(app) {
  $$(".hx", app).forEach((n) => n.remove());
  const el = document.createElement("div"); el.className = "hx gold found"; el.setAttribute("role", "dialog"); el.setAttribute("aria-label", "반짝이는 알을 발견했어요");
  el.innerHTML = `<div class="hx-card"><div class="hx-top">출석 ${DEX.days}일 달성!</div>
    <div class="hx-stage"><div class="hx-egg"><img class="w" src="${IMG.egg}" alt=""><img class="g" src="${IMG.gEgg}" alt=""><i class="sp s1">✦</i><i class="sp s2">✦</i><i class="sp s3">✦</i></div></div>
    <div class="hx-txt"><b>앗, 이 알… 뭔가 달라요!</b><span>반짝이는 알을 발견했어요<br>${DEX.goldQ.length ? "지금 품는 황금알이 깨어나면 이어서 품어요" : `출석 ${GOLD_NEED}일 동안 품으면 깨어나요`}</span></div>
    <div class="hx-btns"><button type="button" class="cta" data-hxgo>품기</button></div></div>`;
  app.append(el);
  setTimeout(() => el.classList.add("shake"), 250);
  setTimeout(() => el.classList.add("open"), 1500);
}

/* 조건 전설: 기록을 채워 황금알을 받은 장면 (출석 친구 화면과 따로 한 장) */
function showGoldGot(app, id) {
  const x = DEX.items.find((y) => y.id === id); if (!x) return hatchNext(app);
  $$(".hx", app).forEach((n) => n.remove());
  const now = DEX.goldEgg && DEX.goldEgg.id === id;
  const el = document.createElement("div"); el.className = "hx gold found"; el.setAttribute("role", "dialog"); el.setAttribute("aria-label", "황금알을 받았어요");
  el.innerHTML = `<div class="hx-card"><div class="hx-top">전설 조건 달성!</div>
    <div class="hx-stage"><div class="hx-egg"><img class="w" src="${IMG.egg}" alt=""><img class="g" src="${IMG.gEgg}" alt=""><i class="sp s1">✦</i><i class="sp s2">✦</i><i class="sp s3">✦</i></div></div>
    <div class="hx-txt"><b>황금알을 받았어요!</b><span>‘${esc(x.cond || "")}’ 달성<br>${now ? `출석 ${GOLD_NEED}일 동안 품으면 깨어나요` : "지금 품는 황금알이 깨어나면 이어서 품어요"}</span></div>
    <div class="hx-btns"><button type="button" class="cta" data-hxgo>도감에서 보기</button><button type="button" class="hx-x" data-hxclose>닫기</button></div></div>`;
  app.append(el);
  setTimeout(() => el.classList.add("shake"), 250);
  setTimeout(() => el.classList.add("open"), 1500);
}

/* ── 빈 분야 칸: 분야를 더 넣을 수 있다는 걸 보여 줌 ── */
function addSlotHTML() {
  return `<button type="button" class="addslot" data-addopen><span class="as-plus" aria-hidden="true">+</span><b>분야 추가</b>
    <span class="as-t">관심 있는 주제를 검색어로 모아 볼 수 있어요</span><span class="as-ex" aria-hidden="true"><i>스마트팜</i><i>탄소중립</i><i>R&amp;D 예산</i></span></button>`;
}

/* ── 처음 접속 안내: 화면마다 한 번씩 보여 주고, 마지막에 분야별 검색어를 정함 ── */
const TOUR_KEY = "daily-briefing-tour";
const TOUR = [
  { tab: "today", img: "wave", t: "반가워요! DAILY BRIEFING이에요", d: "매일 내 분야 뉴스를 한곳에 모아 보여 드려요.<br>화면마다 무엇을 하는지 짧게 알려 드릴게요." },
  { tab: "today", img: "megaphone", t: "오늘", d: "여러 매체가 함께 다룬 소식을 먼저 골라 <b>오늘 꼭 볼 기사 5개</b>로 보여 줘요. 오른쪽 위 새로고침으로 최신 기사를 다시 불러와요." },
  { tab: "topics", img: "magnifier", t: "분야별", d: "분야마다 <b>검색어</b>로 기사를 모아요. 검색어가 하나라도 들어간 기사가 모이고, <b>빼는 말</b>이 들어간 기사는 빠져요." },
  { tab: "stats", img: "report", t: "농촌진흥청 기사 통계", d: "<b>농진청 통계</b> 화면에서 '농촌진흥청'이 들어간 기사를 날마다 세어 보여 줘요. 맨 위 <b>검색창</b>으로 최근 3개월 기사도 찾을 수 있어요. 최근 1주·1개월·3개월 추이와 많이 다룬 매체를 볼 수 있고, 막대를 누르면 그날 기사가 나와요. 모든 직원이 같은 숫자를 봐요." },
  { tab: "stats", img: "s_detective", t: "긍정·부정 기사 모니터링", d: "기사 제목의 단어로 <b>부정</b>(기관 평판)·<b>현장피해</b>(재해·병해)·<b>긍정</b>을 나눠요. 부정 기사는 <b>확인이 필요한 기사</b>에 따로 모이고, 그래프 아래 원이 클수록 그날 많았다는 뜻이에요. 나누는 규칙은 매달 점검해 다듬어요." },
  { tab: "scrap", img: "basket", t: "스크랩함", d: "기사 옆 <b>별표</b>를 누르면 여기에 모여요. 다음 날에도 그대로 남아 있어요." },
  { tab: "dex", img: "sprout", t: "도감", d: "하루에 기사 <b>3개</b>를 읽으면 출석이에요. 출석 5일마다 이삭이나 새싹이 친구가 찾아오고, 특별한 기록을 세우면 황금 알이 나와요." },
  { tab: "topics", img: "think", t: "내 분야 검색어 정하기", setup: true, d: "검색어를 지우거나 더해 보세요. 나중에 분야별 화면의 <b>수정</b>이나 설정에서 언제든 바꿀 수 있어요." },
];
function tourSeen() { try { return !!localStorage.getItem(TOUR_KEY); } catch (e) { return true; } }
function startTour(app, goTab, rerender) {
  let i = 0;
  const draft = S.cats.map((c) => ({ id: c.id, words: (c.words || []).slice() }));
  const el = document.createElement("div"); el.className = "tour";
  $$(".tour", app).forEach((n) => n.remove());
  app.append(el);
  const draw = (focusId) => {
    const st = TOUR[i];
    goTab(st.tab);
    const setup = st.setup ? `<div class="tr-cats">${S.cats.map((c) => { const d = draft.find((x) => x.id === c.id); return `<div class="tr-cat" style="${cvars(c)}"><div class="tr-nm"><i></i>${esc(c.name)}</div>
        <div class="kws">${d.words.map((w, k) => `<button type="button" class="kw" data-twdel="${c.id}:${k}" aria-label="${esc(w)} 지우기">${esc(w)} <span style="opacity:.6">×</span></button>`).join("")}<form class="kwf" data-twf><input class="kw-in" data-twin="${c.id}" id="tw-${c.id}" placeholder="+ 검색어" enterkeyhint="done" autocomplete="off"><button type="submit" class="kw-add">추가</button></form></div></div>`; }).join("")}
        <button type="button" class="tr-add" data-tadd>+ 새 분야 만들기</button></div>` : "";
    el.innerHTML = `<div class="tr-dim"></div><section class="tr-card${focusId ? " still" : ""}" role="dialog" aria-modal="true" aria-label="사용 안내 ${i + 1} / ${TOUR.length}">
      <div class="tr-top">${IMG[st.img] ? `<img src="${IMG[st.img]}" alt="">` : ""}<div class="tr-dots" aria-hidden="true">${TOUR.map((_, k) => `<i${k === i ? ' class="on"' : ""}></i>`).join("")}</div>${st.setup ? "" : `<button type="button" class="tr-skip" data-tskip>건너뛰기</button>`}</div>
      <h2>${st.t}</h2><p>${st.d}</p>${setup}
      <div class="tr-btns">${i ? `<button type="button" class="tr-prev" data-tprev>이전</button>` : ""}<button type="button" class="tr-next" data-tnext>${st.setup ? "이대로 시작하기" : i === TOUR.length - 2 ? "검색어 정하기" : "다음"}</button></div></section>`;
    if (focusId) { const f = $("#" + focusId, el); if (f) f.focus(); }
  };
  const finish = (openAdd) => {
    try { localStorage.setItem(TOUR_KEY, todayKey()); } catch (e) {}
    let changed = false;
    draft.forEach((d) => { const c = cat(d.id); if (c && c.words.join() !== d.words.join()) { c.words = d.words; changed = true; } });
    el.remove(); savePrefs(); goTab("today");
    if (changed) { rerender(); fetchNews().then((n) => { applyNews(n); rerender(); }).catch(() => {}); }
    if (openAdd) openSheet(app, "add"); else if (S.afterTour) setTimeout(S.afterTour, 600);
  };
  const addWord = (inp) => { const d = draft.find((x) => x.id === inp.dataset.twin); if (pushWord(d.words, inp.value, app)) draw(inp.id); };
  el.addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.tnext !== undefined) {
      if (TOUR[i].setup) { const pend = $$(".kw-in", el).filter((x) => x.value.trim()); pend.forEach((x) => pushWord(draft.find((y) => y.id === x.dataset.twin).words, x.value, app)); finish(false); }
      else { i++; draw(); }
      return;
    }
    if (b.dataset.tprev !== undefined) { i = Math.max(0, i - 1); draw(); return; }
    if (b.dataset.tskip !== undefined) { i = TOUR.length - 1; draw(); return; }
    if (b.dataset.tadd !== undefined) { finish(true); return; }
    if (b.dataset.twdel) { const [id, k] = b.dataset.twdel.split(":"), d = draft.find((x) => x.id === id); if (d.words.length <= 1) { toast(app, "검색어는 하나 이상 있어야 해요"); return; } d.words.splice(+k, 1); draw("tw-" + id); return; }
  });
  el.addEventListener("submit", (e) => { const f = e.target.closest("[data-twf]"); if (!f) return; e.preventDefault(); e.stopPropagation(); addWord($("input", f)); });
  draw();
}

/* ── 홈 화면에 추가 안내 (모바일) ──
   - 안드로이드: 브라우저가 허락하면 바로 설치 창을 띄움, 안 되면 메뉴 위치를 안내
   - 아이폰: 웹에서 직접 추가할 수 없어서 Safari 공유 버튼 순서를 그림으로 안내 */
const A2HS_KEY = "daily-briefing-a2hs";
let installEvt = null;
window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); installEvt = e; });
window.addEventListener("appinstalled", () => { try { localStorage.setItem(A2HS_KEY, "done"); } catch (e) {} });
if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("/sw.js").catch(() => {});
const isStandalone = () => window.matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
const UA = navigator.userAgent;
const guessOS = () => (/iPhone|iPad|iPod/.test(UA) || (/Macintosh/.test(UA) && navigator.maxTouchPoints > 1) ? "ios" : /Android/.test(UA) ? "android" : "");
const inApp = () => /KAKAOTALK|NAVER\(inapp|Instagram|FBAN|FBAV|Line\//i.test(UA);
function a2hsDue() {
  if (isStandalone()) return false;
  try { const v = localStorage.getItem(A2HS_KEY); if (v === "done") return false; if (v && Date.now() - +v < 7 * 864e5) return false; } catch (e) { return false; }
  return true;
}
const SHARE_IC = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12M8 7l4-4 4 4"/><path d="M6 11H5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1h-1"/></svg>`;
function showA2HS(app) {
  let os = guessOS();
  const el = document.createElement("div"); el.className = "tour a2hs";
  $$(".a2hs", app).forEach((n) => n.remove());
  app.append(el);
  const close = (later) => { try { localStorage.setItem(A2HS_KEY, later ? String(Date.now()) : "done"); } catch (e) {} el.remove(); };
  const steps = () => {
    if (os === "ios") return `${inApp() ? `<div class="a2-warn">지금은 앱 안 브라우저예요. 오른쪽 아래(또는 위) <b>⋯</b> 메뉴에서 <b>Safari로 열기</b>를 먼저 눌러 주세요.</div>` : ""}
      <ol class="a2-steps"><li>화면 아래(아이패드는 위)의 <b class="a2-ic">${SHARE_IC} 공유</b> 버튼을 눌러요</li><li>목록을 올려 <b>홈 화면에 추가</b>를 눌러요</li><li>오른쪽 위 <b>추가</b>를 누르면 끝!</li></ol>`;
    if (installEvt) return `<p class="a2-p">아래 버튼을 누르고 <b>설치</b>(또는 추가)를 고르면 홈 화면에 아이콘이 생겨요.</p><button type="button" class="tr-next a2-go" data-a2install>홈 화면에 추가하기</button>`;
    return `${inApp() ? `<div class="a2-warn">지금은 앱 안 브라우저예요. 메뉴 <b>⋮</b>에서 <b>다른 브라우저로 열기</b>(Chrome)를 먼저 눌러 주세요.</div>` : ""}
      <ol class="a2-steps"><li><b>Chrome</b>: 오른쪽 위 <b>⋮</b> 메뉴 → <b>홈 화면에 추가</b> → <b>설치</b>(또는 추가)</li><li><b>삼성 인터넷</b>: 아래 <b>≡</b> 메뉴 → <b>현재 페이지 추가</b> → <b>홈 화면</b></li></ol>`;
  };
  const draw = () => {
    el.innerHTML = `<div class="tr-dim" data-a2later></div><section class="tr-card" role="dialog" aria-modal="true" aria-label="홈 화면에 추가">
      <div class="tr-top"><img src="/icon-192.png" alt="" style="width:56px;height:56px;border-radius:14px"><div><h2 style="font-size:18px">홈 화면에 추가할까요?</h2><p style="font-size:13.5px">앱처럼 아이콘을 눌러 바로 열 수 있어요.</p></div></div>
      <div class="pills a2-os" role="tablist"><button type="button" role="tab" data-a2os="ios" aria-pressed="${os === "ios"}">아이폰 (애플)</button><button type="button" role="tab" data-a2os="android" aria-pressed="${os === "android"}">안드로이드</button></div>
      ${os ? steps() : `<p class="a2-p">쓰고 계신 휴대폰을 골라 주세요.</p>`}
      <div class="tr-btns"><button type="button" class="tr-prev" style="flex:1" data-a2later>다음에 할게요</button>${os && !(os === "android" && installEvt) ? `<button type="button" class="tr-next" data-a2done>추가했어요</button>` : ""}</div></section>`;
  };
  el.addEventListener("click", async (e) => {
    const b = e.target.closest("[data-a2os],[data-a2install],[data-a2later],[data-a2done]"); if (!b) return;
    if (b.dataset.a2os) { os = b.dataset.a2os; draw(); return; }
    if (b.dataset.a2later !== undefined) { close(true); return; }
    if (b.dataset.a2done !== undefined) { close(false); toast(app, "홈 화면 아이콘으로 열어 보세요"); return; }
    if (b.dataset.a2install !== undefined && installEvt) {
      installEvt.prompt(); const { outcome } = await installEvt.userChoice; installEvt = null;
      if (outcome === "accepted") { close(false); toast(app, "홈 화면에 추가했어요"); } else draw();
    }
  });
  draw();
}

/* ── 카카오톡 공유 (카카오 JavaScript SDK) ──
   - 서버 환경변수 KAKAO_JS_KEY가 있으면 카카오톡으로 바로 공유(카드 모양 메시지), 없거나 실패하면 휴대폰 공유 창/복사로 대신
   - 메시지 링크는 등록한 우리 사이트 주소만 허용돼서 기사는 /api/go?u=… 를 거쳐 열림 */
const KAKAO_SDK = { src: "https://t1.kakaocdn.net/kakao_js_sdk/2.8.4/kakao.min.js", integrity: "sha384-BGX7Wb16GmRFagri4bLJV2DgipVZaU2AI812GZtHtHzzDQJnfHasDXN5houxv45w" };
let kakaoReady = null;
function kakaoInit() {
  if (kakaoReady) return kakaoReady;
  kakaoReady = (async () => {
    const cfg = await fetch("/api/config").then((r) => r.json()).catch(() => ({}));
    if (!cfg.kakao) return false;
    if (!window.Kakao) await new Promise((ok, no) => { const sc = document.createElement("script"); sc.src = KAKAO_SDK.src; sc.integrity = KAKAO_SDK.integrity; sc.crossOrigin = "anonymous"; sc.onload = ok; sc.onerror = no; document.head.append(sc); });
    if (!window.Kakao.isInitialized()) window.Kakao.init(cfg.kakao);
    return true;
  })().catch(() => false);
  return kakaoReady;
}
// 버튼을 누른 그 순간에 바로 열어야 PC 팝업이 막히지 않아서, 미리 준비해 두고 준비된 경우에만 카카오로 보냄
const kakaoOn = () => !!(window.Kakao && window.Kakao.isInitialized && window.Kakao.isInitialized());
if (typeof window !== "undefined") setTimeout(() => kakaoInit().then((ok) => { S.kakaoOK = ok; }), 1500);
const goUrl = (u) => `${location.origin}/api/go?u=${encodeURIComponent(u)}`;
// 기사 공유: 성공하면 true
function kakaoShareArticle(a) {
  if (!kakaoOn()) return false;
  const link = safeUrl(a.link) ? goUrl(safeUrl(a.link)) : location.origin + "/";
  const d = a.t ? new Date(a.t) : new Date();
  try {
    window.Kakao.Share.sendDefault({ objectType: "feed",
      content: { title: a.title, description: `${a.src || ""} · ${d.getMonth() + 1}.${d.getDate()}.${a.media > 1 ? ` · ${a.media}개 매체 보도` : ""}`, imageUrl: location.origin + "/icon-512.png", imageWidth: 512, imageHeight: 512, link: { mobileWebUrl: link, webUrl: link } },
      buttons: [{ title: "기사 보기", link: { mobileWebUrl: link, webUrl: link } }, { title: "DAILY BRIEFING", link: { mobileWebUrl: location.origin + "/", webUrl: location.origin + "/" } }] });
    return true;
  } catch (e) { return false; }
}
// 팀 초대 공유
function kakaoShareInvite(t) {
  if (!kakaoOn()) return false;
  const link = `${location.origin}/#join=${t.code}`;
  try {
    window.Kakao.Share.sendDefault({ objectType: "feed",
      content: { title: `'${t.name}' 팀 스크랩함 초대`, description: `DAILY BRIEFING에서 기사를 함께 모아요 · 초대 코드 ${t.code}`, imageUrl: location.origin + "/icon-512.png", imageWidth: 512, imageHeight: 512, link: { mobileWebUrl: link, webUrl: link } },
      buttons: [{ title: "팀에 참여하기", link: { mobileWebUrl: link, webUrl: link } }] });
    return true;
  } catch (e) { return false; }
}
// 동기화 코드 나에게 보내기
function kakaoShareText(text) {
  if (!kakaoOn()) return false;
  try { window.Kakao.Share.sendDefault({ objectType: "text", text, link: { mobileWebUrl: location.origin + "/", webUrl: location.origin + "/" }, buttonTitle: "DAILY BRIEFING 열기" }); return true; } catch (e) { return false; }
}
