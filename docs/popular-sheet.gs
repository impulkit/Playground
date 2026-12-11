/**
 * Kyun "most read / most loved today" counter.
 * Anonymous: the app sends only {k: "r"|"l", id: story-id} — no device id, no names.
 * Setup: new Google Sheet → Extensions → Apps Script → paste this → Deploy → Web app
 *        (Execute as: Me, Who has access: Anyone) → copy the /exec URL into POP_URL in app/main.js.
 */
const TZ = "Asia/Kolkata";
const today = () => Utilities.formatDate(new Date(), TZ, "yyyy-MM-dd");
const sheet = () => { const ss = SpreadsheetApp.getActive(); return ss.getSheetByName("pop") || ss.insertSheet("pop").appendRow(["day", "id", "reads", "loves"]) && ss.getSheetByName("pop"); };

function doPost(e) {
  let evs = [], b;
  try { b = JSON.parse(e.postData.contents); evs = (b.e || [b]).slice(0, 40); } catch (x) { return out({ ok: 0 }); }
  if (b.k === "w") return weekly(b);
  evs = evs.filter(v => v && /^[a-z0-9-]{2,60}$/.test(v.id) && (v.k === "r" || v.k === "l"));
  if (!evs.length) return out({ ok: 0 });
  const lock = LockService.getScriptLock(); lock.waitLock(8000);
  try {
    const sh = sheet(), d = today(), rows = sh.getDataRange().getValues(), at = {};
    rows.forEach((r, i) => { if (i && Utilities.formatDate(new Date(r[0]), TZ, "yyyy-MM-dd") === d || r[0] === d) at[r[1]] = i + 1; });
    evs.forEach(v => {
      let row = at[v.id];
      if (!row) { sh.appendRow([d, v.id, 0, 0]); row = at[v.id] = sh.getLastRow(); }
      const c = sh.getRange(row, v.k === "r" ? 3 : 4); c.setValue((+c.getValue() || 0) + 1);
    });
    CacheService.getScriptCache().remove("top-" + d);
  } finally { lock.releaseLock(); }
  return out({ ok: 1 });
}

/* GET → today's top lists (yesterday's too, used early in the morning while counts are small) */
function doGet() {
  const d = today(), cache = CacheService.getScriptCache(), hit = cache.get("top-" + d);
  if (hit) return ContentService.createTextOutput(hit).setMimeType(ContentService.MimeType.JSON);
  const y = Utilities.formatDate(new Date(Date.now() - 864e5), TZ, "yyyy-MM-dd"), by = { [d]: [], [y]: [] };
  sheet().getDataRange().getValues().slice(1).forEach(r => { const k = r[0] instanceof Date ? Utilities.formatDate(r[0], TZ, "yyyy-MM-dd") : r[0]; if (by[k]) by[k].push(r); });
  const top = (rows, col) => rows.filter(r => +r[col] > 0).sort((a, b) => b[col] - a[col]).slice(0, 10).map(r => [r[1], +r[col]]);
  const body = JSON.stringify({ day: d, read: top(by[d], 2), loved: top(by[d], 3), yread: top(by[y], 2), yloved: top(by[y], 3), rank: rank() });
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
