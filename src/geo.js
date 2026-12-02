/* NewsGR geo-extraction: finds where a story happened from its text. */
const { LOOKUP, MATCHER, COUNTRIES } = require('./gazetteer');

const COUNTRY_BY_CC = new Map(COUNTRIES.map((c) => [c.cc, c.name]));

const DATELINE = /^\s*([A-Z][A-Za-z .,'\-]{2,40}?)\s*(?:\((?:Reuters|AP|AFP|Bloomberg|dpa|ANSA|Xinhua|TASS|Kyodo|EFE|BNO|APNews)[^)]*\))?\s*[—–-]/;

function countryName(cc) {
  return COUNTRY_BY_CC.get(cc) || cc;
}

function display(place) {
  if (place.type === 'city') return `${titleCase(place.name)}, ${countryName(place.cc)}`;
  return countryName(place.cc);
}

function titleCase(s) {
  return s.replace(/\b\w/g, (c) => c.toUpperCase());
}

/**
 * Extract candidate locations from an article.
 * @returns {{primary: object|null, all: object[]}}
 */
function extractLocations(title = '', body = '') {
  const titleText = String(title);
  const bodyText = String(body);

  // Dateline ("ATHENS (Reuters) — ...") is the strongest signal.
  let datelinePlace = null;
  const dl = DATELINE.exec(bodyText);
  if (dl) {
    const probe = dl[1].toLowerCase().trim();
    datelinePlace = LOOKUP.get(probe) || null;
    if (!datelinePlace) {
      // try the last word of the dateline ("NEW DELHI" -> "delhi" is wrong, so
      // only fall back to a contained full place name)
      for (const [key, place] of LOOKUP) {
        if (key.length > 3 && probe.includes(key)) { datelinePlace = place; break; }
      }
    }
  }

  const found = new Map(); // canonical key -> scored record

  function scan(text, inTitle) {
    MATCHER.lastIndex = 0;
    let m;
    while ((m = MATCHER.exec(text)) !== null) {
      const key = m[1].toLowerCase();
      const place = LOOKUP.get(key);
      if (!place) continue;
      const canonical = place.aliasOf || place.name;
      const rec = found.get(canonical) || {
        place,
        canonical,
        count: 0,
        score: 0,
        index: m.index,
      };
      rec.count += 1;
      if (inTitle) rec.score += 3;
      if (place.type === 'city') rec.score += 1;
      rec.score += Math.max(0, 1 - m.index / 800);
      if (datelinePlace && (datelinePlace.name === place.name)) rec.score += 6;
      rec.index = Math.min(rec.index, m.index);
      found.set(canonical, rec);
    }
  }

  scan(titleText, true);
  scan(bodyText, false);
  if (datelinePlace) {
    const canonical = datelinePlace.aliasOf || datelinePlace.name;
    if (!found.has(canonical)) {
      found.set(canonical, { place: datelinePlace, canonical, count: 1, score: 10, index: 0 });
    }
  }

  const ranked = [...found.values()]
    .map((r) => ({
      name: titleCase(r.place.aliasOf || r.place.name),
      cc: r.place.cc,
      country: countryName(r.place.cc),
      lat: r.place.lat,
      lng: r.place.lng,
      type: r.place.type,
      label: display(r.place),
      mentions: r.count,
      score: r.score,
    }))
    .sort((a, b) => b.score - a.score);

  return { primary: ranked[0] || null, all: ranked.slice(0, 6) };
}

module.exports = { extractLocations, countryName, display };