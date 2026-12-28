// 매일 새벽 0시 30분(한국 시간) Vercel 예약 실행: 어제까지 '다 센 날'의 통계를 Supabase stat_days 표에 저장
// - 네이버는 최신 1,000건(1~2주)만 주므로, 날마다 저장해 두어야 1개월·3개월 그래프가 채워짐
// - 낮에도 여러 번 실행해서(vercel.json) 농진청 기사를 날짜별로 쌓음: 2027-01-25 16시부터 네이버가 검색어마다 200건만 주기 때문
//   새 방식에서는 이미 저장된 날의 기사 수보다 적으면 덮어쓰지 않음
// - 예약 실행만 부를 수 있게 Authorization: Bearer <CRON_SECRET> 확인 (Vercel이 예약 실행 때 자동으로 보냄)
// - 이미 저장된 날도 다시 덮어씀(그사이 늦게 올라온 기사 반영). 오늘은 아직 집계 중이라 저장하지 않음
import { timingSafeEqual, createHash } from "node:crypto";
import { collect, dayKey } from "./stats.js";
import { supabase } from "./_supabase.js";
import { storeDays, claimRun, prune } from "./_naver.js";

const same = (a, b) => { const h = (s) => createHash("sha256").update(String(s)).digest(); return timingSafeEqual(h(a), h(b)); };

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  // 예약 실행(CRON_SECRET) 또는 관리자(통계 단어 규칙 화면의 '저장 점검' 버튼, STATS_ADMIN_KEY)만 실행 가능
  const secret = process.env.CRON_SECRET || "", admin = process.env.STATS_ADMIN_KEY || "";
  const byCron = !!secret && same(String(req.headers.authorization || ""), `Bearer ${secret}`);
  const byAdmin = req.method === "POST" && !!admin && !!req.headers["x-admin-key"] && same(String(req.headers["x-admin-key"]), admin);
  if (!byCron && !byAdmin) { if (req.headers["x-admin-key"]) await new Promise((ok) => setTimeout(ok, 600)); return res.status(401).json({ error: "unauthorized" }); }
  const id = process.env.NAVER_CLIENT_ID, key = process.env.NAVER_CLIENT_SECRET, sb = supabase();
  if (!id || !key || !sb) return res.status(503).json({ error: "not-configured" });
  try {
    const today = dayKey(Date.now());
    // 같은 저장소를 쓰는 배포가 여럿이면 예약 실행이 겹침 → 방금 쌓았으면 건너뜀 (관리자 점검 버튼은 항상 실행)
    if (byCron && !(await claimRun())) return res.status(200).json({ skipped: true });
    const { all, out, limited } = await collect({ id, secret: key, legacy: process.env.NAVER_API_MODE === "legacy" }, { full: true });
    if (!limited) await storeDays(all, { days: 2 }).catch((e) => console.error("day store", e.message)); // 바뀌기 전에도 미리 쌓아 둠
    await prune().catch((e) => console.error("prune", e.message));
    const had = limited ? Object.fromEntries((await sb("GET", "stat_days", `?day=gte.${dayKey(Date.now() - 12 * 86400000)}&select=day,n`)).map((r) => [r.day, r.n])) : {};
    const rows = Object.entries(out).filter(([k, v]) => k < today && !(had[k] > v.n)).map(([day, v]) => ({ day, n: v.n, media: v.m, list: v.list, updated_at: new Date().toISOString() }));
    if (rows.length) await sb("POST", "stat_days", "?on_conflict=day", rows, "resolution=merge-duplicates");
    // 저장 뒤 표를 다시 읽어 실제로 들어갔는지 확인 (점검 버튼이 보여 줌)
    const stored = await sb("GET", "stat_days", "?select=day&order=day.asc");
    return res.status(200).json({ saved: rows.map((r) => r.day), stored: stored.length, first: stored[0]?.day || null, cron: !!secret });
  } catch (e) {
    console.error("stats-save", e);
    return res.status(502).json({ error: "server", where: /supabase/.test(e.message) ? "supabase" : "naver" });
  }
}
