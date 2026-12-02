import sharp from 'sharp';
import path from 'node:path';
import { mkdir } from 'node:fs/promises';

const root = process.cwd();
const srcDir = path.join(root, 'assets-src/generated');
const outDir = path.join(root, 'public/images/services');
await mkdir(outDir, { recursive: true });

const images = [
  { name: 'terrace-waterproofing', file: 'terrace-waterproofing.jpg' },
  { name: 'epoxy-flooring', file: 'epoxy-flooring.jpg' },
  { name: 'bathroom-waterproofing', file: 'bathroom-waterproofing.jpg' },
  { name: 'pu-injection-grouting', file: 'pu-injection-grouting.jpg' },
];

for (const img of images) {
  const input = path.join(srcDir, img.file);
  const metadata = await sharp(input).metadata();
  console.log(`Processing ${img.name} (${metadata.width}x${metadata.height})`);

  for (const w of [480, 800, 1200]) {
    const width = Math.min(w, metadata.width);
    
    // WebP
    await sharp(input)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 82, effort: 5 })
      .toFile(path.join(outDir, `${img.name}-${width}.webp`));

    // AVIF
    await sharp(input)
      .resize({ width, withoutEnlargement: true })
      .avif({ quality: 65, effort: 5 })
      .toFile(path.join(outDir, `${img.name}-${width}.avif`));
  }

  // Fallback JPEG
  await sharp(input)
    .resize({ width: 800, withoutEnlargement: true })
    .jpeg({ quality: 80, mozjpeg: true })
    .toFile(path.join(outDir, `${img.name}.jpg`));

  console.log(`✓ Generated AVIF/WebP/JPG variants for ${img.name}`);
}

console.log('All generated images processed successfully!');
