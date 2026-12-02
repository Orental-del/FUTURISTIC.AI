# NewsGR

**Every story. Every place. Every detail.**

NewsGR is a global news aggregator that tracks *everything* — not just what
happened, but **where it happened** and the complete full detail behind every
story. Every article is automatically geo-tagged from its text, plotted on a
live world map, and illustrated with **branded NewsGR imagery generated from
the story's title** (`news.Name`).

## Features

- **Live multi-source aggregation** — 24 RSS feeds (BBC, Reuters, AP,
  Al Jazeera, The Guardian, DW, France 24, The Verge, Nature, ESPN, Greek
  Reporter, Kathimerini…) refreshed every 10 minutes.
- **Geo-location engine** — a built-in gazetteer of ~200 countries and world
  cities detects datelines ("ATHENS (Reuters) — …") and place mentions in
  every headline and body, then ranks them to find where the story happened.
- **Live world map** — every story is pinned on an interactive Leaflet map;
  click a pin to open the full story.
- **Branded imagery** — stories without photos get a deterministic NewsGR
  SVG card generated from the title, category and source.
- **Full detail view** — every story opens with its complete text, every
  location mentioned (with coordinates and mention counts), the original
  source link, and related coverage.
- **Filters** — by category, country, and free-text search.
- **Offline-ready** — a built-in wire-desk dataset keeps NewsGR fully
  functional when feeds are unreachable.
- **Static snapshot** — `npm run export` builds a publishable `docs/`
  snapshot for GitHub Pages.

## Run it

```bash
npm install
npm start          # http://localhost:3000
```

Environment variables:

| Variable | Default | Purpose |
|---|---|---|
| `PORT` | `3000` | Server port |
| `REFRESH_MINUTES` | `10` | How often to re-fetch feeds |

## API

| Endpoint | Description |
|---|---|
| `GET /api/articles?category=&country=&q=&limit=&offset=` | Filtered story list |
| `GET /api/article/:id` | One story + related coverage |
| `GET /api/stats` | Totals, category/country/source breakdowns, place list |
| `GET /api/image/:id.svg` | Branded NewsGR image for a story |
| `POST /api/refresh` | Force a re-aggregation |
| `GET /api/health` | Liveness check |

## Project layout

```
server.js              Express server + API
src/aggregator.js      RSS fetching, normalization, dedup, store
src/gazetteer.js       Countries + world cities with coordinates
src/geo.js             Place extraction from article text
src/images.js          Branded SVG imagery from story titles
src/seed.js            Built-in wire-desk dataset (offline fallback)
public/                Live web UI (feed + map + detail view)
scripts/export-static.js  Static snapshot builder → docs/
```

## Publish

```bash
npm run export   # builds docs/index.html
```

Enable GitHub Pages with source `docs/` on your branch to publish the static
snapshot, or deploy `server.js` anywhere Node runs for the live version.

---

© NewsGR — newsgr.ag
