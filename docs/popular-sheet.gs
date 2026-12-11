/**
 * Kyun "most read / most loved today" counter.
 * Anonymous: the app sends {k, id} per action (read, love, read to the end, share, not for me, shown) plus where the tap came from;
 * the weekly "Top readers" total uses a random device id. No names, nothing about the child.
 * Setup: new Google Sheet → Extensions → Apps Script → paste this → Deploy → Web app
 *        (Execute as: Me, Who has access: Anyone) → copy the /exec URL into POP_URL in app/main.js.
 */
const TZ = "Asia/Kolkata";
const today = () => Utilities.formatDate(new Date(), TZ, "yyyy-MM-dd");
/* one row per story per day: reads, loves (Mind-blowing), read to the end, shares, "not for me", times shown in Trending */
const COLS = { r: 3, l: 4, f: 5, s: 6, d: 7, i: 8 };
const sheet = () => { const ss = SpreadsheetApp.getActive(); return ss.getSheetByName("pop") || ss.insertSheet("pop").appendRow(["day", "id", "reads", "loves", "finished", "shares", "not_for_me", "shown"]) && ss.getSheetByName("pop"); };
const hsheet = () => { const ss = SpreadsheetApp.getActive(); return ss.getSheetByName("health") || ss.insertSheet("health").appendRow(["day", "src", "reads", "topical_reads"]) && ss.getSheetByName("health"); };

function doPost(e) {
  let evs = [], b;
  try { b = JSON.parse(e.postData.contents); evs = (b.e || [b]).slice(0, 40); } catch (x) { return out({ ok: 0 }); }
  if (b.k === "w") return weekly(b);
  evs = evs.filter(v => v && /^[a-z0-9-]{2,60}$/.test(v.id) && COLS[v.k]);
  if (!evs.length) return out({ ok: 0 });
  const lock = LockService.getScriptLock(); lock.waitLock(8000);
  try {
    const sh = sheet(), d = today(), rows = sh.getDataRange().getValues(), at = {};
    rows.forEach((r, i) => { if (i && Utilities.formatDate(new Date(r[0]), TZ, "yyyy-MM-dd") === d || r[0] === d) at[r[1]] = i + 1; });
    evs.forEach(v => {
      let row = at[v.id];
      if (!row) { sh.appendRow([d, v.id, 0, 0, 0, 0, 0, 0]); row = at[v.id] = sh.getLastRow(); }
      const c = sh.getRange(row, COLS[v.k]); c.setValue((+c.getValue() || 0) + 1);
    });
    /* health check: how many reads came from each place, and how many of them were topical */
    const reads = evs.filter(v => v.k === "r"); if (reads.length) { const hs = hsheet(), hr = hs.getDataRange().getValues(), hat = {};
      hr.forEach((r, i) => { if (i) hat[(r[0] instanceof Date ? Utilities.formatDate(r[0], TZ, "yyyy-MM-dd") : String(r[0]).replace("'", "")) + "|" + r[1]] = i + 1; });
      reads.forEach(v => { const src = /^[a-z]{2,10}$/.test(v.src || "") ? v.src : "other"; let row = hat[d + "|" + src];
        if (!row) { hs.appendRow(["'" + d, src, 0, 0]); row = hat[d + "|" + src] = hs.getLastRow(); }
        hs.getRange(row, 3).setValue((+hs.getRange(row, 3).getValue() || 0) + 1); if (v.tp) hs.getRange(row, 4).setValue((+hs.getRange(row, 4).getValue() || 0) + 1); }); }
    CacheService.getScriptCache().remove("top-" + d);
  } finally { lock.releaseLock(); }
  return out({ ok: 1 });
}

/* GET → today's top lists (yesterday's too, used early in the morning while counts are small) */
function doGet() {
  const d = today(), cache = CacheService.getScriptCache(), hit = cache.get("top-" + d);
  if (hit) return ContentService.createTextOutput(hit).setMimeType(ContentService.MimeType.JSON);
  const dayOf = (v) => v instanceof Date ? Utilities.formatDate(v, TZ, "yyyy-MM-dd") : String(v).replace("'", "");
  const back = (n) => Utilities.formatDate(new Date(Date.now() - n * 864e5), TZ, "yyyy-MM-dd"), y = back(1), week = {}; for (let i = 1; i <= 7; i++) week[back(i)] = 1;
  const T = {}, Y = {}, B = {}, W7 = {};   // today, yesterday, previous-7-day weighted totals, 7-day loves/reads
  const wt = (r) => (+r[2] || 0) + 2 * (+r[4] || 0) + 3 * (+r[3] || 0) + 5 * (+r[5] || 0) - 3 * (+r[6] || 0);
  sheet().getDataRange().getValues().slice(1).forEach(r => { const k = dayOf(r[0]), id = r[1];
    if (k === d) T[id] = r; if (k === y) Y[id] = r;
    if (week[k]) { B[id] = (B[id] || 0) + wt(r); }
    if (k === d || week[k]) { const w = W7[id] || (W7[id] = { l: 0, r: 0, dz: 0 }); w.l += +r[3] || 0; w.r += +r[2] || 0; w.dz += +r[6] || 0; } });
  const top = (rows, col) => Object.values(rows).filter(r => +r[col] > 0).sort((a, b) => b[col] - a[col]).slice(0, 10).map(r => [r[1], +r[col]]);
  /* rising: today's weighted actions (+ a quarter of yesterday's, so mornings aren't empty) over the story's usual level */
  let sr = 0, ss = 0; Object.values(T).forEach(r => { sr += +r[2] || 0; ss += +r[7] || 0; }); const avgCtr = ss ? sr / ss : 0;
  const ids = {}; Object.keys(T).concat(Object.keys(Y)).forEach(id => ids[id] = 1);
  const hot = Object.keys(ids).map(id => { const now = (T[id] ? wt(T[id]) : 0) + .25 * (Y[id] ? wt(Y[id]) : 0), base = (B[id] || 0) / 7;
    let sc = now / Math.sqrt(base + 5); const shown = T[id] ? +T[id][7] || 0 : 0;
    if (shown >= 20 && avgCtr > 0) sc *= Math.max(.5, Math.min(2, ((+T[id][2] || 0) / shown) / avgCtr));
    return [id, Math.round(sc * 100) / 100, now >= 5 && now >= 3 * base ? 1 : 0]; }).filter(x => x[1] > 0).sort((a, b) => b[1] - a[1]).slice(0, 60);
  const shown = {}; Object.values(T).forEach(r => { if (+r[7]) shown[r[1]] = +r[7]; });
  /* most loved this week: Wilson lower bound of loves out of reads (dislikes count against) */
  const wilson = (p, n) => { if (!n) return 0; const z = 1.96, ph = p / n; return (ph + z * z / (2 * n) - z * Math.sqrt((ph * (1 - ph) + z * z / (4 * n)) / n)) / (1 + z * z / n); };
  const loved7 = Object.keys(W7).map(id => { const w = W7[id], n = Math.max(w.r, w.l + w.dz); return [id, wilson(w.l, n + w.dz), w.l, n]; })
    .filter(x => x[3] >= 10 && x[2] >= 3).sort((a, b) => b[1] - a[1]).slice(0, 20).map(x => [x[0], Math.round(x[2] / x[3] * 100), x[2]]);
  const health = { home: 0, homeTp: 0 }; hsheet().getDataRange().getValues().slice(1).forEach(r => { if (dayOf(r[0]) === d && ["trend", "issue", "feed"].includes(r[1])) { health.home += +r[2] || 0; health.homeTp += +r[3] || 0; } });
  const body = JSON.stringify({ day: d, read: top(T, 2), loved: top(T, 3), yread: top(Y, 2), yloved: top(Y, 3), hot, shown, loved7, health, rank: rank() });
  cache.put("top-" + d, body, 300);
  return ContentService.createTextOutput(body).setMimeType(ContentService.MimeType.JSON);
}
/* Weekly totals for "Top readers": one row per anonymous device id per week, keeping the highest total sent */
const wsheet = () => { const ss = SpreadsheetApp.getActive(); return ss.getSheetByName("weeks") || ss.insertSheet("weeks").appendRow(["week", "id", "stories"]) && ss.getSheetByName("weeks"); };
function weekly(b) {
  if (!/^[a-z0-9]{4,16}$/.test(b.id || "")) return out({ ok: 0 });
  const lock = LockService.getScriptLock(); lock.waitLock(8000);
  try {
    const sh = wsheet(), rows = sh.getDataRange().getValues(), at = {};
    rows.forEach((r, i) => { if (i) at[(r[0] instanceof Date ? Utilities.formatDate(r[0], TZ, "yyyy-MM-dd") : r[0]) + "|" + r[1]] = i + 1; });
    (b.e || []).slice(0, 2).forEach(v => { if (!/^\d{4}-\d{2}-\d{2}$/.test(v.wk) || !(v.n >= 0 && v.n < 2000)) return;
      const row = at[v.wk + "|" + b.id];
      if (row) { const c = sh.getRange(row, 3); if (v.n > +c.getValue()) c.setValue(v.n); } else if (v.n > 0) sh.appendRow(["'" + v.wk, b.id, v.n]); });
  } finally { lock.releaseLock(); }
  return out({ ok: 1 });
}
/* cut-offs for last week (Monday to Sunday, IST) */
function rank() {
  const now = new Date(Utilities.formatDate(new Date(), TZ, "yyyy/MM/dd") + " 12:00"), dow = (now.getDay() + 6) % 7;
  const mon = new Date(now.getTime() - (dow + 7) * 864e5), wk = Utilities.formatDate(mon, TZ, "yyyy-MM-dd");
  const ns = wsheet().getDataRange().getValues().slice(1).filter(r => (r[0] instanceof Date ? Utilities.formatDate(r[0], TZ, "yyyy-MM-dd") : String(r[0]).replace("'", "")) === wk).map(r => +r[2]).filter(n => n > 0).sort((a, b) => b - a);
  const at = (q) => ns.length ? ns[Math.max(0, Math.ceil(ns.length * q) - 1)] : 0;
  return { wk, kids: ns.length, p5: at(.05), p10: at(.10), p25: at(.25), p50: at(.5) };
}
const out = (o) => ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
