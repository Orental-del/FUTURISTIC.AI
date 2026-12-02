/* NewsGR static export — builds a self-contained, publishable snapshot
 * into docs/ (suitable for GitHub Pages). Run: npm run export */
const fs = require('fs');
const path = require('path');
const { refresh, getArticles, getStats } = require('../src/aggregator');
const { generateSVG } = require('../src/images');

const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'docs');
const IMG_DIR = path.join(OUT, 'img');

function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

(async () => {
  console.log('NewsGR: aggregating for static export…');
  await refresh();
  const stats = getStats();
  const { articles } = getArticles({ limit: 300 });

  fs.mkdirSync(IMG_DIR, { recursive: true });

  // Branded imagery generated from each story title (news.Name).
  // Embedded as data URIs so the snapshot is ONE self-contained file.
  for (const a of articles) {
    if (!a.image) {
      const svg = generateSVG(a.title, a.category, a.source);
      fs.writeFileSync(path.join(IMG_DIR, `${a.id}.svg`), svg);
      a.image = `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`;
    }
  }

  const css = fs.readFileSync(path.join(ROOT, 'public', 'style.css'), 'utf8');
  const data = JSON.stringify({ articles, stats, exportedAt: new Date().toISOString() });

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>NewsGR — Every story. Every place. Every detail.</title>
<link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css">
<style>${css}</style>
</head>
<body>
<header class="topbar">
  <div class="brand"><div class="logo">N</div><div><h1>News<span class="gr">GR</span></h1><p>Every story. Every place. Every detail. (static snapshot)</p></div></div>
</header>
<section class="statsbar">
  <div class="stat"><strong>${stats.total}</strong><span>stories tracked</span></div>
  <div class="stat"><strong>${stats.places.length}</strong><span>places on the map</span></div>
  <div class="stat"><strong>${Object.keys(stats.byCountry).length}</strong><span>countries</span></div>
  <div class="stat"><strong>${Object.keys(stats.bySource).length}</strong><span>news sources</span></div>
</section>
<main class="layout">
  <section class="feed" id="feed"></section>
  <aside class="map-panel">
    <div class="map-head"><h2>📍 Where it happened</h2></div>
    <div id="map"></div>
    <div class="places-list" id="placesList"></div>
  </aside>
</main>
<footer class="footer"><p><strong>NewsGR</strong> static snapshot exported ${esc(new Date().toISOString())}. Run the live server for real-time aggregation.</p></footer>
<script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
<script>
const DATA = ${data};
const feed = document.getElementById('feed');
feed.innerHTML = DATA.articles.map(a => \`
  <article class="card">
    <img src="\${a.image ? a.image : 'img/' + a.id + '.svg'}" alt="" loading="lazy">
    <div class="card-body">
      <div class="badges"><span class="badge">\${a.category}</span>\${a.location ? '<span class="badge loc">📍 ' + a.location.label + '</span>' : ''}</div>
      <h3>\${a.title}</h3>
      <p>\${a.snippet}</p>
      <div class="meta"><span>\${a.source}</span><span><a style="color:var(--accent)" href="\${a.link}" target="_blank" rel="noopener">Read full story ↗</a></span></div>
    </div>
  </article>\`).join('');
document.getElementById('placesList').innerHTML = DATA.stats.places.slice(0,30).map(p =>
  '<div class="place-row"><span>📍 ' + p.name + ', ' + p.country + '</span><span class="count">' + p.count + '</span></div>').join('');
if (typeof L !== 'undefined') {
  const map = L.map('map').setView([30, 10], 2);
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { attribution: '© OpenStreetMap contributors' }).addTo(map);
  const bounds = [];
  for (const a of DATA.articles) {
    if (!a.location) continue;
    L.marker([a.location.lat, a.location.lng]).addTo(map).bindPopup('<strong>' + a.title + '</strong><br>📍 ' + a.location.label);
    bounds.push([a.location.lat, a.location.lng]);
  }
  if (bounds.length > 1) map.fitBounds(bounds, { padding: [24, 24] });
}
</script>
</body>
</html>`;

  fs.writeFileSync(path.join(OUT, 'index.html'), html);
  console.log(`NewsGR: static snapshot written to docs/ (${articles.length} stories, ${stats.places.length} places)`);
})();