/* NewsGR client — renders the live feed, geo-map and full-detail view. */
(function () {
  'use strict';

  const CATEGORIES = [
    ['all', '🌍 All'], ['world', '🌐 World'], ['greece', '🇬🇷 Greece'],
    ['politics', '🏛️ Politics'], ['business', '📈 Business'],
    ['technology', '💻 Tech'], ['science', '🔬 Science'],
    ['health', '🩺 Health'], ['sports', '⚽ Sports'],
    ['entertainment', '🎬 Culture'], ['environment', '🌱 Environment'],
  ];

  const state = { category: 'all', country: 'all', q: '', stats: null, articles: [] };
  const $ = (id) => document.getElementById(id);

  /* ---------- helpers ---------- */
  function timeAgo(iso) {
    const s = Math.max(0, (Date.now() - new Date(iso).getTime()) / 1000);
    if (s < 60) return 'just now';
    if (s < 3600) return Math.floor(s / 60) + ' min ago';
    if (s < 86400) return Math.floor(s / 3600) + ' hr ago';
    return Math.floor(s / 86400) + ' days ago';
  }
  function esc(s) {
    return String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }
  function imgFor(a) {
    return a.image ? a.image : `/api/image/${a.id}.svg`;
  }

  /* ---------- clock ---------- */
  setInterval(() => {
    $('clock').textContent = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  }, 1000);

  /* ---------- data ---------- */
  async function loadStats() {
    const res = await fetch('/api/stats');
    state.stats = await res.json();
    $('statTotal').textContent = state.stats.total;
    $('statPlaces').textContent = state.stats.places.length;
    $('statCountries').textContent = Object.keys(state.stats.byCountry).length;
    $('statSources').textContent = Object.keys(state.stats.bySource).length;
    $('statUpdated').textContent = state.stats.lastRefresh ? timeAgo(state.stats.lastRefresh) : '—';
    renderChips();
    renderCountries();
    renderPlaces();
  }

  async function loadArticles() {
    const params = new URLSearchParams({
      category: state.category, country: state.country, q: state.q, limit: 120,
    });
    const res = await fetch('/api/articles?' + params.toString());
    const data = await res.json();
    state.articles = data.articles;
    renderFeed();
    renderMap();
  }

  async function loadAll() {
    await Promise.all([loadStats(), loadArticles()]);
  }

  /* ---------- rendering ---------- */
  function renderChips() {
    const counts = state.stats.byCategory || {};
    $('categoryChips').innerHTML = CATEGORIES.map(([key, label]) => {
      const n = key === 'all' ? state.stats.total : (counts[key] || 0);
      return `<button class="chip ${state.category === key ? 'active' : ''}" data-cat="${key}">${label}<span class="n">${n}</span></button>`;
    }).join('');
    document.querySelectorAll('.chip').forEach((c) =>
      c.addEventListener('click', () => { state.category = c.dataset.cat; loadAll(); }));
  }

  function renderCountries() {
    const sel = $('countrySelect');
    const current = sel.value || 'all';
    const entries = Object.entries(state.stats.byCountry || {}).sort((a, b) => b[1] - a[1]);
    sel.innerHTML = '<option value="all">All countries</option>' +
      entries.map(([cc, n]) => `<option value="${cc}">${esc(cc)} (${n})</option>`).join('');
    sel.value = current;
  }

  function renderFeed() {
    const feed = $('feed');
    if (!state.articles.length) {
      feed.innerHTML = '<div class="empty">No stories match this filter yet. Try another category or place.</div>';
      return;
    }
    feed.innerHTML = state.articles.map((a) => `
      <article class="card" data-id="${a.id}">
        <img src="${esc(imgFor(a))}" alt="" loading="lazy" onerror="this.onerror=null;this.src='/api/image/${a.id}.svg'">
        <div class="card-body">
          <div class="badges">
            <span class="badge">${esc(a.category)}</span>
            ${a.location ? `<span class="badge loc">📍 ${esc(a.location.label)}</span>` : ''}
          </div>
          <h3>${esc(a.title)}</h3>
          <p>${esc(a.snippet)}</p>
          <div class="meta">
            <span>${esc(a.source)} · ${timeAgo(a.publishedAt)}</span>
            <span class="detail">Full detail →</span>
          </div>
        </div>
      </article>`).join('');
    feed.querySelectorAll('.card').forEach((c) =>
      c.addEventListener('click', () => openDetail(c.dataset.id)));
  }

  /* ---------- map ---------- */
  let map = null;
  let markers = [];
  function renderMap() {
    const withLoc = state.articles.filter((a) => a.location);
    $('mapCount').textContent = withLoc.length + ' pinned';
    if (typeof L === 'undefined') {
      $('map').hidden = true;
      $('mapFallback').hidden = false;
      $('mapFallback').textContent = 'Map library unavailable offline — use the place list below.';
      return;
    }
    if (!map) {
      map = L.map('map', { worldCopyJump: true }).setView([30, 10], 2);
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
      }).addTo(map);
    }
    markers.forEach((m) => map.removeLayer(m));
    markers = [];
    const bounds = [];
    for (const a of withLoc) {
      const { lat, lng } = a.location;
      const marker = L.marker([lat, lng]).addTo(map);
      marker.bindPopup(`<strong>${esc(a.title)}</strong><br>📍 ${esc(a.location.label)}<br><em>${esc(a.source)} · ${timeAgo(a.publishedAt)}</em>`);
      marker.on('click', () => openDetail(a.id));
      markers.push(marker);
      bounds.push([lat, lng]);
    }
    if (bounds.length > 1) map.fitBounds(bounds, { padding: [24, 24] });
    else if (bounds.length === 1) map.setView(bounds[0], 4);
  }

  function renderPlaces() {
    const places = (state.stats.places || []).slice(0, 30);
    $('placesList').innerHTML = places.map((p) => `
      <div class="place-row" data-cc="${esc(p.cc)}" data-lat="${p.lat}" data-lng="${p.lng}">
        <span>📍 ${esc(p.name)}, ${esc(p.country)}</span>
        <span class="count">${p.count}</span>
      </div>`).join('');
    document.querySelectorAll('.place-row').forEach((r) =>
      r.addEventListener('click', () => {
        state.country = r.dataset.cc;
        $('countrySelect').value = r.dataset.cc;
        loadArticles();
        if (map) map.setView([Number(r.dataset.lat), Number(r.dataset.lng)], 5);
      }));
  }

  /* ---------- full detail ---------- */
  async function openDetail(id) {
    const res = await fetch('/api/article/' + encodeURIComponent(id));
    if (!res.ok) return;
    const a = await res.json();
    const locRows = (a.locations || []).map((l) =>
      `<tr><td>📍 ${esc(l.label)}</td><td>${l.lat.toFixed(2)}, ${l.lng.toFixed(2)}</td><td>${l.mentions} mention${l.mentions > 1 ? 's' : ''}</td></tr>`).join('');
    $('modalContent').innerHTML = `
      <img class="hero" src="${esc(imgFor(a))}" alt="" onerror="this.onerror=null;this.src='/api/image/${a.id}.svg'">
      <div class="content">
        <div class="badges">
          <span class="badge">${esc(a.category)}</span>
          ${a.location ? `<span class="badge loc">📍 ${esc(a.location.label)}</span>` : ''}
          <span class="badge">${esc(a.source)}</span>
        </div>
        <h2>${esc(a.title)}</h2>
        <p style="color:var(--muted);margin:0 0 8px">${esc(a.source)} · ${new Date(a.publishedAt).toLocaleString()} (${timeAgo(a.publishedAt)})</p>
        ${locRows ? `<h3 style="margin:14px 0 4px">Where it happened — every location mentioned</h3>
        <table class="loc-table"><tr><th>Place</th><th>Coordinates</th><th>Evidence</th></tr>${locRows}</table>` : '<p style="color:var(--muted)">No specific location detected in this story.</p>'}
        <h3 style="margin:16px 0 4px">Full story</h3>
        <p class="full-body">${esc(a.body)}</p>
        <a class="read-full" href="${esc(a.link)}" target="_blank" rel="noopener">Read the original at ${esc(a.source)} ↗</a>
        ${a.related && a.related.length ? `<h3 style="margin:20px 0 4px">Related coverage</h3>
        <div class="related">${a.related.map((r) => `<a href="#" data-id="${r.id}">📍 ${esc(r.location ? r.location.label : '—')} — ${esc(r.title)}</a>`).join('')}</div>` : ''}
      </div>`;
    $('modalBackdrop').hidden = false;
    $('modalContent').querySelectorAll('.related a').forEach((el) =>
      el.addEventListener('click', (e) => { e.preventDefault(); openDetail(el.dataset.id); }));
  }

  function closeDetail() { $('modalBackdrop').hidden = true; }
  $('modalClose').addEventListener('click', closeDetail);
  $('modalBackdrop').addEventListener('click', (e) => { if (e.target === e.currentTarget) closeDetail(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeDetail(); });

  /* ---------- controls ---------- */
  let searchTimer;
  $('searchInput').addEventListener('input', (e) => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => { state.q = e.target.value.trim(); loadArticles(); }, 350);
  });
  $('countrySelect').addEventListener('change', (e) => { state.country = e.target.value; loadArticles(); });
  $('refreshBtn').addEventListener('click', async () => {
    $('refreshBtn').textContent = '⟳ Refreshing…';
    await fetch('/api/refresh', { method: 'POST' });
    $('refreshBtn').textContent = '⟳ Refresh';
    loadAll();
  });

  /* ---------- boot ---------- */
  loadAll();
  setInterval(loadAll, 5 * 60 * 1000);
})();