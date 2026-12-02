/* NewsGR — global news aggregator server.
 * Tracks what happened, where it happened, and every detail.
 * Branded imagery is generated from each story's title (news.Name). */
const path = require('path');
const express = require('express');
const { refresh, getArticles, getStats, getArticle, store } = require('./src/aggregator');
const { generateSVG } = require('./src/images');

const app = express();
const PORT = process.env.PORT || 3000;
const REFRESH_MINUTES = Number(process.env.REFRESH_MINUTES || 10);

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

/* ---------- API ---------- */

app.get('/api/health', (req, res) => {
  res.json({ ok: true, name: 'NewsGR', time: new Date().toISOString(), articles: store.articles.length });
});

app.get('/api/articles', (req, res) => {
  const { category, country, q, limit, offset } = req.query;
  res.json(
    getArticles({
      category,
      country,
      q,
      limit: Math.min(Number(limit) || 60, 300),
      offset: Number(offset) || 0,
    })
  );
});

app.get('/api/article/:id', (req, res) => {
  const article = getArticle(req.params.id);
  if (!article) return res.status(404).json({ error: 'not found' });
  const related = store.articles
    .filter((a) => a.id !== article.id && (a.category === article.category ||
      (article.location && a.location && a.location.cc === article.location.cc)))
    .slice(0, 4);
  res.json({ ...article, related });
});

app.get('/api/stats', (req, res) => res.json(getStats()));

/* Branded NewsGR image generated from the story title (news.Name).
 * Used whenever a story has no photo of its own. */
app.get('/api/image/:id.svg', (req, res) => {
  const article = getArticle(req.params.id);
  const title = article ? article.title : 'NewsGR';
  const category = article ? article.category : 'default';
  const source = article ? article.source : 'NewsGR';
  res.set('Content-Type', 'image/svg+xml');
  res.set('Cache-Control', 'public, max-age=86400');
  res.send(generateSVG(title, category, source));
});

app.post('/api/refresh', async (req, res) => {
  await refresh();
  res.json({ ok: true, lastRefresh: store.lastRefresh, total: store.articles.length });
});

/* ---------- boot ---------- */

(async () => {
  console.log('NewsGR: initial aggregation…');
  await refresh();
  console.log(`NewsGR: ${store.articles.length} stories tracked (${store.liveCount} live, ${store.seedCount} seed)`);
  if (store.lastError) console.log('NewsGR: feed notice:', store.lastError);

  setInterval(async () => {
    try { await refresh(); } catch (err) { console.error('NewsGR refresh failed:', err.message); }
  }, REFRESH_MINUTES * 60 * 1000);

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`NewsGR is live at http://0.0.0.0:${PORT}`);
  });
})();