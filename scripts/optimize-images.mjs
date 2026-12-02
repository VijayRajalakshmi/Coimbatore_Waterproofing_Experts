/**
 * Image pipeline: converts source images in assets-src/ into optimised,
 * descriptively-named AVIF + WebP files in public/images/, and generates
 * favicons and the default Open Graph image.
 *
 * Usage: npm run images
 * Add new real project photos to assets-src/projects/ and register them in
 * the `jobs` list (or src/data/projects.js) – then re-run.
 */
import sharp from 'sharp';
import { mkdir, writeFile, readFile } from 'node:fs/promises';
import path from 'node:path';

const root = process.cwd();
const src = (p) => path.join(root, 'assets-src', p);
const out = (p) => path.join(root, 'public', p);
const ensure = (p) => mkdir(path.dirname(p), { recursive: true });

/** Responsive content images: [source, output basename, widths] */
const jobs = [
  ['services/crack-filling-source.jpeg', 'services/wall-crack-inspection', [480, 612]],
  ['services/pu-injection-source.jpeg', 'services/pu-injection-packers-concrete', [400]],
  ['services/epoxy-flooring-source.png', 'services/epoxy-floor-coating-application', [344]],
  ['services/anti-corrosive-source.jpg', 'services/anti-corrosive-coating-spray-steel', [480, 800]],
  ['services/spalling-source.jpg', 'services/spalled-concrete-ceiling-exposed-rebar', [480, 960]],
  ['services/waterproofing-source.jpg', 'services/waterproofing-coat-wall-base', [480, 612]],
  ['services/joint-treatment-source.webp', 'services/joint-sealant-application', [480, 800]],
];

const manifest = {};

for (const [input, base, widths] of jobs) {
  const img = sharp(src(input));
  const meta = await img.metadata();
  const entry = { width: meta.width, height: meta.height, sources: [] };
  for (const w of widths) {
    const width = Math.min(w, meta.width);
    for (const fmt of ['avif', 'webp']) {
      const file = `images/${base}-${width}.${fmt}`;
      await ensure(out(file));
      const pipeline = sharp(src(input)).resize({ width, withoutEnlargement: true });
      if (fmt === 'avif') await pipeline.avif({ quality: 50, effort: 6 }).toFile(out(file));
      else await pipeline.webp({ quality: 72, effort: 6 }).toFile(out(file));
      entry.sources.push({ fmt, width, src: '/' + file });
    }
  }
  manifest['/images/' + base] = entry;
  console.log('✓', base);
}

// Logos (trimmed, transparent)
for (const [input, name] of [
  ['logo/logo-yellow-white.png', 'logo-coimbatore-waterproofing-experts'],
]) {
  const trimmed = await sharp(src(input)).trim().toBuffer();
  const meta = await sharp(trimmed).metadata();
  for (const h of [96, 192]) {
    const file = `images/brand/${name}-${h}.webp`;
    await ensure(out(file));
    await sharp(trimmed).resize({ height: h }).webp({ quality: 85 }).toFile(out(file));
  }
  await sharp(trimmed).resize({ height: 192 }).png({ compressionLevel: 9 }).toFile(out(`images/brand/${name}.png`));
  manifest['/images/brand/' + name] = { width: meta.width, height: meta.height };
  console.log('✓ logo', meta.width, 'x', meta.height);
}

// Favicons
const fav = src('logo/favicon-yellow-white.png');
await sharp(fav).resize(512, 512).png().toFile(path.join(root, 'src/app/icon.png'));
await sharp(fav).resize(180, 180).png().toFile(path.join(root, 'src/app/apple-icon.png'));
await sharp(fav).resize(192, 192).png().toFile(out('images/brand/icon-192.png'));
await sharp(fav).resize(512, 512).png().toFile(out('images/brand/icon-512.png'));
// favicon.ico containing a single 48px PNG entry
const png48 = await sharp(fav).resize(48, 48).png().toBuffer();
const header = Buffer.alloc(22);
header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(1, 4);
header.writeUInt8(48, 6); header.writeUInt8(48, 7); header.writeUInt8(0, 8); header.writeUInt8(0, 9);
header.writeUInt16LE(1, 10); header.writeUInt16LE(32, 12);
header.writeUInt32LE(png48.length, 14); header.writeUInt32LE(22, 18);
await writeFile(path.join(root, 'src/app/favicon.ico'), Buffer.concat([header, png48]));
console.log('✓ favicons');

// Default Open Graph image 1200x630
const logo = await sharp(src('logo/logo-yellow-white.png')).trim().resize({ height: 230 }).png().toBuffer();
const logoMeta = await sharp(logo).metadata();
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <rect width="1200" height="630" fill="#1F1F1F"/>
  <rect x="0" y="0" width="1200" height="14" fill="#F7C600"/>
  <rect x="0" y="616" width="1200" height="14" fill="#F7C600"/>
  <text x="80" y="390" font-family="Arial, Helvetica, sans-serif" font-size="50" font-weight="700" fill="#FFFFFF">Waterproofing &amp; Leak Repair Services</text>
  <text x="80" y="455" font-family="Arial, Helvetica, sans-serif" font-size="34" fill="#F7C600">Coimbatore · Pollachi · Udumalpet · Tiruppur</text>
  <text x="80" y="540" font-family="Arial, Helvetica, sans-serif" font-size="34" font-weight="700" fill="#FFFFFF">Call / WhatsApp: +91 84894 68823</text>
</svg>`;
await ensure(out('images/og/og-default.jpg'));
await sharp(Buffer.from(svg))
  .composite([{ input: logo, top: 70, left: 80 }])
  .jpeg({ quality: 82, mozjpeg: true })
  .toFile(out('images/og/og-default.jpg'));
console.log('✓ og image (logo', logoMeta.width, 'x', logoMeta.height, ')');

await writeFile(path.join(root, 'src/data/image-manifest.json'), JSON.stringify(manifest, null, 2));
console.log('✓ manifest written');
