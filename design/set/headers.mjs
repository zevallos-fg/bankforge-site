// GTM9.D.1: page headers as ONE picture. Takes the approved shots and lays them on a wider piece of the same ground, matched in
// tone row by row, so no seam or fade is needed in the browser. Run: node design/set/headers.mjs
import sharp from 'sharp';
const L = 'public/looks/';
async function raw(file, w, h) { const { data } = await sharp(L + file).resize(w, h, { fit: 'fill' }).removeAlpha().raw().toBuffer({ resolveWithObject: true }); return data; }
async function compose(file, out, { w, h, off, W }) {
  const p = await raw(file, w, h), g = await raw('ground-dark.webp', W, h), o = Buffer.alloc(W * h * 3), B = 40, BLEND = 90;
  const edge = (d, width, x0, x1, c) => { const m = new Float64Array(h); for (let y = 0; y < h; y++) { let s = 0; for (let x = x0; x < x1; x++) s += d[(y * width + x) * 3 + c]; m[y] = s / (x1 - x0); } const r = new Float64Array(h); for (let y = 0; y < h; y++) { let s = 0, n = 0; for (let k = -B; k <= B; k++) if (y + k >= 0 && y + k < h) { s += m[y + k]; n++; } r[y] = s / n; } return r; };
  for (let c = 0; c < 3; c++) { const a = edge(p, w, 0, 40, c), b = edge(g, W, off, off + 40, c);
    for (let y = 0; y < h; y++) for (let x = 0; x < W; x++) { const i = (y * W + x) * 3 + c; const near = Math.min(1, Math.max(0, 1 - (off - x) / off)); const ease = near * near * (3 - 2 * near); const ground = g[i] * (1 + (a[y] / b[y] - 1) * ease);
      if (x < off) o[i] = Math.max(0, Math.min(255, ground)); else { const t = Math.min(1, (x - off) / BLEND); o[i] = Math.max(0, Math.min(255, ground * (1 - t) + p[(y * w + x - off) * 3 + c] * t)); } } }
  await sharp(o, { raw: { width: W, height: h, channels: 3 } }).webp({ quality: 86 }).toFile(L + out);
}
await compose('hero-dark.webp', 'head-papers.webp', { w: 2600, h: 1354, off: 1130, W: 2730 });
await compose('review-dark.webp', 'head-review.webp', { w: 1320, h: 1320, off: 1230, W: 2550 });
await compose('brief-dark.webp', 'head-brief.webp', { w: 1320, h: 1320, off: 1230, W: 2550 });
