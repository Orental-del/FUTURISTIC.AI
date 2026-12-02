/* NewsGR branded imagery — generates an SVG "news card" image for any
 * story that has no photo. Deterministic: same input → same image. */
const crypto = require('crypto');

const PALETTES = {
  world: ['#0b3d91', '#1565d8'],
  politics: ['#5b21b6', '#8b5cf6'],
  business: ['#065f46', '#10b981'],
  technology: ['#0e7490', '#22d3ee'],
  science: ['#1e3a8a', '#6366f1'],
  health: ['#9f1239', '#fb7185'],
  sports: ['#b45309', '#f59e0b'],
  entertainment: ['#a21caf', '#e879f9'],
  environment: ['#166534', '#4ade80'],
  greece: ['#0b5cad', '#38bdf8'],
  default: ['#111827', '#374151'],
};

function esc(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function initials(title) {
  const words = String(title)
    .replace(/[^\p{L}\p{N} ]/gu, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 2 && !/^(the|and|for|with|from|that|this|after|over|into|amid|says|said|will|has|have|are|was|were)$/i.test(w));
  const letters = (words.length ? words : String(title).split(/\s+/)).slice(0, 3).map((w) => w[0]);
  return (letters.join('') || 'N').toUpperCase();
}

function imageId(title, category) {
  return crypto.createHash('sha1').update(`${category}|${title}`).digest('hex').slice(0, 12);
}

/** Returns an SVG string, 1200x675 (16:9 social-card ratio). */
function generateSVG(title = 'NewsGR', category = 'default', source = 'NewsGR') {
  const key = PALETTES[category] ? category : 'default';
  const [c1, c2] = PALETTES[key];
  const mono = initials(title);
  const label = (key === 'default' ? 'News' : key).toUpperCase();
  const safeSource = esc(source).slice(0, 40);
  const safeTitle = esc(String(title).slice(0, 90));
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="675" viewBox="0 0 1200 675" role="img" aria-label="NewsGR">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${c1}"/>
      <stop offset="1" stop-color="${c2}"/>
    </linearGradient>
    <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
      <path d="M60 0H0V60" fill="none" stroke="#ffffff" stroke-opacity="0.06" stroke-width="1"/>
    </pattern>
  </defs>
  <rect width="1200" height="675" fill="url(#bg)"/>
  <rect width="1200" height="675" fill="url(#grid)"/>
  <circle cx="1010" cy="120" r="230" fill="#ffffff" fill-opacity="0.05"/>
  <circle cx="1010" cy="120" r="150" fill="#ffffff" fill-opacity="0.05"/>
  <g font-family="Arial, Helvetica, sans-serif">
    <g transform="translate(64,64)">
      <rect x="0" y="0" width="58" height="58" rx="14" fill="#ffffff"/>
      <text x="29" y="41" font-size="34" font-weight="800" text-anchor="middle" fill="${c1}">N</text>
      <text x="76" y="42" font-size="40" font-weight="800" fill="#ffffff" letter-spacing="-1">News<tspan fill="#7dd3fc">GR</tspan></text>
    </g>
    <text x="64" y="400" font-size="190" font-weight="800" fill="#ffffff" fill-opacity="0.95" letter-spacing="-6">${esc(mono)}</text>
    <rect x="64" y="440" width="120" height="8" rx="4" fill="#ffffff" fill-opacity="0.9"/>
    <text x="64" y="500" font-size="30" font-weight="700" fill="#ffffff" fill-opacity="0.92" letter-spacing="4">${esc(label)}</text>
    <text x="64" y="560" font-size="27" fill="#ffffff" fill-opacity="0.85">${safeTitle}</text>
    <text x="64" y="620" font-size="22" fill="#ffffff" fill-opacity="0.7">${safeSource} · newsgr.ag</text>
  </g>
</svg>`;
}

module.exports = { generateSVG, imageId, initials, PALETTES };