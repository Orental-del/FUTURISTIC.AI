/* NewsGR aggregator — pulls live RSS feeds from world news sources,
 * normalizes them, geo-tags every story, and merges with the built-in
 * seed dataset when feeds are unreachable (offline / sandboxed). */
const Parser = require('rss-parser');
const { extractLocations } = require('./geo');
const { imageId } = require('./images');
const { seedArticles } = require('./seed');

const parser = new Parser({
  timeout: 12000,
  headers: { 'User-Agent': 'NewsGR-Aggregator/1.0 (+https://newsgr.ag)' },
  customFields: {
    item: [
      ['media:content', 'mediaContent'],
      ['media:thumbnail', 'mediaThumbnail'],
      ['itunes:image', 'itunesImage'],
    ],
  },
});

/* Live feeds, grouped by category. Works when the host has internet. */
const FEEDS = [
  { name: 'BBC News', url: 'http://feeds.bbci.co.uk/news/rss.xml', category: 'world' },
  { name: 'BBC Science', url: 'http://feeds.bbci.co.uk/news/science_and_environment/rss.xml', category: 'science' },
  { name: 'BBC Health', url: 'http://feeds.bbci.co.uk/news/health/rss.xml', category: 'health' },
  { name: 'BBC Sport', url: 'http://feeds.bbci.co.uk/sport/rss.xml', category: 'sports' },
  { name: 'The Guardian World', url: 'https://www.theguardian.com/world/rss', category: 'world' },
  { name: 'The Guardian Business', url: 'https://www.theguardian.com/business/rss', category: 'business' },
  { name: 'Al Jazeera', url: 'https://www.aljazeera.com/xml/rss/all.xml', category: 'world' },
  { name: 'Reuters', url: 'https://www.reuters.com/arc/outboundfeeds/rss/', category: 'world' },
  { name: 'AP News', url: 'https://apnews.com/rss', category: 'world' },
  { name: 'DW News', url: 'https://rss.dw.com/xml/rss/s_9097', category: 'world' },
  { name: 'France 24', url: 'https://www.france24.com/en/rss', category: 'world' },
  { name: 'Euronews', url: 'https://www.euronews.com/en/rss', category: 'world' },
  { name: 'Sky News', url: 'https://feeds.skynews.com/feeds/rss/home.xml', category: 'world' },
  { name: 'NPR World', url: 'https://feeds.npr.org/1001/rss.xml', category: 'world' },
  { name: 'Bloomberg', url: 'https://www.bloomberg.com/feeds/podcasts/newsroom/', category: 'business' },
  { name: 'The Verge', url: 'https://www.theverge.com/rss/index.xml', category: 'technology' },
  { name: 'TechCrunch', url: 'https://techcrunch.com/feed/', category: 'technology' },
  { name: 'WIRED', url: 'https://www.wired.com/feed/rss', category: 'technology' },
  { name: 'Ars Technica', url: 'https://feeds.arstechnica.com/arstechnica/index', category: 'technology' },
  { name: 'Nature', url: 'https://www.nature.com/articles.rss', category: 'science' },
  { name: 'ScienceDaily', url: 'https://www.sciencedaily.com/rss/headlines.xml', category: 'science' },
  { name: 'ESPN', url: 'https://www.espn.com/espn/rss/news', category: 'sports' },
  { name: 'Greek Reporter', url: 'https://greekreporter.com/feed/', category: 'greece' },
  { name: 'Kathimerini', url: 'https://www.ekathimerini.com/feed/', category: 'greece' },
];

/* Keyword fallback so a story lands in the right section even if its
 * feed category is generic ("world"). */
const KEYWORDS = {
  politics: ['election', 'parliament', 'president', 'minister', 'government', 'vote', 'summit', 'treaty', 'sanctions', 'protest', 'coup', 'referendum', 'senate', 'congress', 'chancellor', 'prime minister'],
  business: ['market', 'stock', 'shares', 'oil price', 'inflation', 'trade', 'economy', 'bank', 'shipping', 'exports', 'gdp', 'interest rate', 'investment', 'merger'],
  technology: ['ai', 'artificial intelligence', 'chip', 'software', 'robot', 'quantum', 'app', 'cyber', 'startup', 'tech', 'spacecraft', 'rocket', 'satellite'],
  science: ['discovery', 'study', 'research', 'scientists', 'telescope', 'fossil', 'species', 'climate model', 'vaccine trial', 'astronomers', 'exoplanet'],
  health: ['health', 'disease', 'hospital', 'virus', 'outbreak', 'vaccine', 'cancer', 'dementia', 'doctors', 'mental health', 'who'],
  sports: ['football', 'soccer', 'basketball', 'tennis', 'olympic', 'champions league', 'nba', 'goal', 'tournament', 'championship', 'wimbledon'],
  entertainment: ['film', 'festival', 'music', 'actor', 'album', 'concert', 'theatre', 'fashion week', 'cannes', 'hollywood'],
  environment: ['climate', 'wildfire', 'flood', 'drought', 'emissions', 'ocean', 'ice', 'storm', 'typhoon', 'hurricane', 'bleaching', 'deforestation'],
  greece: ['greece', 'greek', 'athens', 'thessaloniki', 'aegean', 'crete', 'piraeus', 'olympiacos', 'hellenic'],
};

function stripHtml(s = '') {
  return String(s)
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/script>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/\s+/g, ' ')
    .trim();
}

function firstImage(item) {
  const mc = item.mediaContent && item.mediaContent.url;
  if (mc) return mc;
  const mt = item.mediaThumbnail && item.mediaThumbnail.url;
  if (mt) return mt;
  const it = item.itunesImage && item.itunesImage.href;
  if (it) return it;
  if (item.enclosure && item.enclosure.url) return item.enclosure.url;
  const html = item.content || item['content:encoded'] || '';
  const m = /<img[^>]+src=["']([^"']+)["']/i.exec(html);
  return m ? m[1] : null;
}

function guessCategory(feedCategory, title, body) {
  const text = `${title} ${body}`.toLowerCase();
  let best = null;
  let bestScore = 0;
  for (const [cat, words] of Object.entries(KEYWORDS)) {
    let score = 0;
    for (const w of words) if (text.includes(w)) score += 1;
    if (score > bestScore) { bestScore = score; best = cat; }
  }
  if (bestScore >= 2) return best;
  return feedCategory || 'world';
}

function normalize(item, feed) {
  const title = stripHtml(item.title || 'Untitled');
  const body = stripHtml(item.contentSnippet || item.summary || item.content || item.description || '');
  const publishedAt = item.isoDate || item.pubDate || new Date().toISOString();
  const category = guessCategory(feed.category, title, body);
  const geo = extractLocations(title, body);
  return {
    id: imageId(title, category),
    title,
    link: item.link || '#',
    source: feed.name,
    category,
    publishedAt,
    snippet: body.slice(0, 600),
    body,
    image: firstImage(item),
    location: geo.primary,
    locations: geo.all,
    origin: 'live',
  };
}

const store = {
  articles: [],
  lastRefresh: null,
  lastError: null,
  liveCount: 0,
  seedCount: 0,
  refreshing: false,
};

function dedupe(list) {
  const seen = new Set();
  const out = [];
  for (const a of list) {
    const key = a.link && a.link !== '#' ? a.link : a.title.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(a);
  }
  return out;
}

async function refresh() {
  if (store.refreshing) return store;
  store.refreshing = true;
  const live = [];
  const errors = [];
  await Promise.all(
    FEEDS.map(async (feed) => {
      try {
        const feedData = await parser.parseURL(feed.url);
        for (const item of feedData.items || []) {
          try { live.push(normalize(item, feed)); } catch { /* skip bad item */ }
        }
      } catch (err) {
        errors.push(`${feed.name}: ${err.message}`);
      }
    })
  );

  const seeds = seedArticles().map((a, i) => {
    const geo = extractLocations(a.title, a.body);
    // Seed links point at source section pages shared by many stories —
    // uniquify so dedupe never drops a distinct story.
    return { ...a, link: `${a.link}#newsgr-${i + 1}`, id: imageId(a.title, a.category), location: geo.primary, locations: geo.all };
  });

  const merged = dedupe([...live, ...seeds])
    .sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt))
    .slice(0, 600);

  store.articles = merged;
  store.liveCount = live.length;
  store.seedCount = seeds.length;
  store.lastRefresh = new Date().toISOString();
  store.lastError = errors.length ? errors.slice(0, 5).join(' | ') : null;
  store.refreshing = false;
  return store;
}

function getArticles({ category, country, q, limit = 60, offset = 0 } = {}) {
  let list = store.articles;
  if (category && category !== 'all') list = list.filter((a) => a.category === category);
  if (country && country !== 'all') {
    list = list.filter((a) => a.location && (a.location.cc === country || a.locations.some((l) => l.cc === country)));
  }
  if (q) {
    const needle = String(q).toLowerCase();
    list = list.filter((a) =>
      a.title.toLowerCase().includes(needle) ||
      a.body.toLowerCase().includes(needle) ||
      a.source.toLowerCase().includes(needle) ||
      (a.location && a.location.label.toLowerCase().includes(needle))
    );
  }
  return { total: list.length, articles: list.slice(offset, offset + limit) };
}

function getStats() {
  const byCategory = {};
  const byCountry = {};
  const bySource = {};
  const placeCounts = new Map();
  for (const a of store.articles) {
    byCategory[a.category] = (byCategory[a.category] || 0) + 1;
    bySource[a.source] = (bySource[a.source] || 0) + 1;
    if (a.location) {
      byCountry[a.location.cc] = (byCountry[a.location.cc] || 0) + 1;
      const key = `${a.location.name}|${a.location.cc}`;
      const rec = placeCounts.get(key) || { name: a.location.name, cc: a.location.cc, country: a.location.country, lat: a.location.lat, lng: a.location.lng, count: 0 };
      rec.count += 1;
      placeCounts.set(key, rec);
    }
  }
  return {
    total: store.articles.length,
    live: store.liveCount,
    seed: store.seedCount,
    lastRefresh: store.lastRefresh,
    lastError: store.lastError,
    byCategory,
    byCountry,
    bySource,
    places: [...placeCounts.values()].sort((a, b) => b.count - a.count),
  };
}

function getArticle(id) {
  return store.articles.find((a) => a.id === id) || null;
}

module.exports = { refresh, getArticles, getStats, getArticle, store, FEEDS };