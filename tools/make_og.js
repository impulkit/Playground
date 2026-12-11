// Link-preview pictures (1200x630) shown when a Kyun link is shared on WhatsApp and elsewhere.
//   node tools/make_og.js            -> web/og/kyun.jpg (home), web/og/<subject>.jpg, web/og/news/<id>.jpg (each In the News edition)
// Run after a build (it reads dist-web/shell.*.json for questions and edition dates). Positioning: "For anyone curious, 8 to 80."
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const ROOT = path.join(__dirname, '..');
const yaml = (s) => s.split('\n- ').slice(1).map(b => Object.fromEntries(b.split('\n').map(l => l.trim().match(/^(\w+):\s*(.*)$/)).filter(Boolean).map(m => [m[1], m[2].replace(/^["']|["']$/g, '')])));
const subs = yaml('\n' + fs.readFileSync(path.join(ROOT, 'content/subjects.yml'), 'utf8').replace(/^#.*\n/gm, ''));
const shell = fs.readdirSync(path.join(ROOT, 'dist-web')).find(f => /^shell\.[0-9a-f]+\.json$/.test(f));
const D = JSON.parse(fs.readFileSync(path.join(ROOT, 'dist-web', shell), 'utf8')), H = D.NODES[0], rows = D.NODES.slice(1).map(r => Object.fromEntries(H.map((k, i) => [k, r[i]])));
const plain = (t) => String(t || '').replace(/\[\[@?[a-z0-9-]+\|?([^\]]*)\]\]/g, '$1').replace(/\*+/g, '');
const pickQ = (w, n) => rows.filter(r => r.w === w && r.q && plain(r.q).length < 38).slice(0, 40).sort((a, b) => a.id.localeCompare(b.id)).slice(0, n).map(r => plain(r.q));
const news = rows.filter(r => r.dt).sort((a, b) => a.dt < b.dt ? 1 : -1);

const draw = ({ kind, color, title, tag, chips, kicker, dates = [] }) => {
  const c = document.createElement('canvas'); c.width = 1200; c.height = 630; const x = c.getContext('2d');
  const F = 'Inter, sans-serif', FD = '"Inter Display", Inter, sans-serif';
  const wrap = (t, maxW, font, lh, y0, maxLines, xx = 72) => { x.font = font; const words = t.split(' '); let line = '', y = y0, n = 0;
    for (let i = 0; i < words.length; i++) { const tt = line ? line + ' ' + words[i] : words[i];
      if (x.measureText(tt).width > maxW && line) { if (++n === maxLines) { while (x.measureText(line + '…').width > maxW) line = line.slice(0, -1); x.fillText(line + '…', xx, y); return y; } x.fillText(line, xx, y); y += lh; line = words[i]; } else line = tt; }
    x.fillText(line, xx, y); return y; };
  const rr = (X, Y, W, Hh, r) => { x.beginPath(); x.roundRect(X, Y, W, Hh, r); };
  // background: soft colour field with a big quiet "?"
  const g = x.createLinearGradient(0, 0, 1200, 630); g.addColorStop(0, color); g.addColorStop(1, '#16110e'); x.fillStyle = g; x.fillRect(0, 0, 1200, 630);
  const rg = x.createRadialGradient(1000, 80, 20, 1000, 80, 700); rg.addColorStop(0, 'rgba(255,255,255,.22)'); rg.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = rg; x.fillRect(0, 0, 1200, 630);
  // app icon + name
  const ig = x.createLinearGradient(72, 64, 156, 148); ig.addColorStop(0, '#ffb340'); ig.addColorStop(1, '#ff5f1f'); x.fillStyle = ig; rr(72, 64, 84, 84, 22); x.fill();
  x.fillStyle = '#fff'; x.textAlign = 'center'; x.font = `800 58px ${FD}`; x.fillText('?', 114, 126); x.textAlign = 'left';
  x.font = `800 46px ${FD}`; x.fillText('Kyun', 176, 122);
  if (kicker) { x.font = `700 24px ${F}`; x.fillStyle = 'rgba(255,255,255,.75)'; x.fillText(kicker.toUpperCase(), 72, 226); }
  // headline
  x.fillStyle = '#fff';
  const hFont = kind === 'news' ? `800 68px ${FD}` : kind === 'brand' ? `800 70px ${FD}` : `800 76px ${FD}`;
  const hy = wrap(title, kind === 'brand' ? 560 : 1000, hFont, kind === 'news' ? 80 : kind === 'brand' ? 78 : 86, kind === 'news' ? 306 : kind === 'brand' ? 262 : 290, kind === 'subject' ? 2 : 3);
  if (tag) { x.fillStyle = 'rgba(255,255,255,.82)'; wrap(tag, kind === 'brand' ? 580 : 900, `500 ${kind === 'brand' ? 30 : 34}px ${F}`, kind === 'brand' ? 40 : 44, hy + (kind === 'brand' ? 58 : 64), 2); }
  // question chips (brand: a stack on the right; subject: a row along the bottom)
  if (chips && chips.length) {
    if (kind === 'brand') chips.slice(0, 3).forEach((q, i) => { const y = 96 + i * 150, X = 680 + (i % 2) * 36; x.fillStyle = 'rgba(255,255,255,.95)'; rr(X, y, 450, 128, 28); x.fill();
      x.fillStyle = color; x.font = `700 18px ${F}`; x.fillText(`IN THE NEWS · ${dates[i]}`, X + 28, y + 36);
      x.fillStyle = '#1c1c1e'; wrap(q, 394, `700 27px ${F}`, 33, y + 74, 2, X + 28); });
    else { let X = 72; chips.forEach(q => { x.font = `600 26px ${F}`; const w = Math.min(520, x.measureText(q).width + 48); if (X + w > 1130) return;
      x.fillStyle = 'rgba(255,255,255,.95)'; rr(X, 470, w, 64, 32); x.fill(); x.fillStyle = '#1c1c1e'; wrap(q, w - 48, `600 26px ${F}`, 30, 512, 1, X + 24); X += w + 16; }); }
  }
  // footer
  x.fillStyle = 'rgba(255,255,255,.7)'; x.font = `600 26px ${F}`;
  x.fillText(kind === 'news' ? 'One big story every day · Free, no ads' : 'For anyone curious, 8 to 80 · Free, no ads', 72, 590);
  return c.toDataURL('image/jpeg', .88);
};

(async () => {
  const b = await chromium.launch({ executablePath: fs.existsSync('/usr/bin/google-chrome') ? '/usr/bin/google-chrome' : undefined });
  const p = await b.newPage({ viewport: { width: 1200, height: 630 } }); await p.setContent('<html><body style="font-family:Inter">.</body></html>');
  await p.evaluate(() => document.fonts.ready);
  const out = (rel, data) => { const f = path.join(ROOT, 'web/og', rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, Buffer.from(data.split(',')[1], 'base64')); };
  /* the home card leads with this week's news questions, so it stays topical; it is redrawn with each new edition */
  const brandQ = news.map(n => plain(n.q)).slice(0, 3), brandD = news.slice(0, 3).map(n => { const [y, m, d] = n.dt.split('-').map(Number); return new Date(y, m - 1, d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }).toUpperCase(); });
  out('kyun.jpg', await p.evaluate(draw, { kind: 'brand', color: '#e8590c', title: 'Big things, explained simply.', tag: 'Today’s news and the world’s big ideas, with checked facts.', chips: brandQ, dates: brandD }));
  for (const s of subs) out(`${s.id}.jpg`, await p.evaluate(draw, { kind: 'subject', color: s.color || '#e8590c', title: s.name, tag: s.tagline || '', chips: pickQ(s.id, 3) }));
  fs.rmSync(path.join(ROOT, 'web/og/news'), { recursive: true, force: true });
  for (const n of news) { const [y, m, d] = n.dt.split('-').map(Number), when = new Date(y, m - 1, d).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
    out(`news/${n.id}.jpg`, await p.evaluate(draw, { kind: 'news', color: '#c2410c', title: plain(n.q), kicker: `In the News · ${when}` })); }
  console.log('made', 1 + subs.length + news.length, 'preview images'); await b.close();
})();
