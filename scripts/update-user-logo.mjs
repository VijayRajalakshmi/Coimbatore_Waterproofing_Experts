import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

async function processNewLogo() {
  const input = 'C:/Users/admin/.gemini/antigravity/brain/c5b2c538-6f82-4d48-8971-15c3bfa71349/.user_uploaded/media_1795073631143_d2d51743.png';
  const trimmed = await sharp(input).trim().toBuffer();

  // Save source in assets-src
  fs.copyFileSync(input, 'assets-src/logo/user-uploaded-logo.png');

  // PNG master (transparent)
  await sharp(trimmed).png({ compressionLevel: 9 }).toFile('public/images/brand/logo-coimbatore-waterproofing-experts.png');

  // WebP sizes: height 96, 120, 192
  await sharp(trimmed).resize({ height: 96 }).webp({ quality: 90 }).toFile('public/images/brand/logo-coimbatore-waterproofing-experts-96.webp');
  await sharp(trimmed).resize({ height: 120 }).webp({ quality: 90 }).toFile('public/images/brand/logo-coimbatore-waterproofing-experts-120.webp');
  await sharp(trimmed).resize({ height: 192 }).webp({ quality: 90 }).toFile('public/images/brand/logo-coimbatore-waterproofing-experts-192.webp');

  // Square app icon on dark circular / rounded surface
  const squareIcon = await sharp(input)
    .resize(512, 512, { fit: 'contain', background: { r: 31, g: 31, b: 31, alpha: 1 } })
    .png()
    .toBuffer();

  await sharp(squareIcon).resize(192, 192).png().toFile('public/images/brand/icon-192.png');
  await sharp(squareIcon).resize(512, 512).png().toFile('public/images/brand/icon-512.png');
  await sharp(squareIcon).resize(512, 512).png().toFile('src/app/icon.png');
  await sharp(squareIcon).resize(180, 180).png().toFile('src/app/apple-icon.png');

  // Open Graph image with new logo
  const logoForOg = await sharp(trimmed).resize({ height: 230 }).png().toBuffer();
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
    <rect width="1200" height="630" fill="#1A1A1A"/>
    <rect x="0" y="0" width="1200" height="14" fill="#F7C600"/>
    <rect x="0" y="616" width="1200" height="14" fill="#F7C600"/>
    <text x="80" y="390" font-family="Arial, Helvetica, sans-serif" font-size="48" font-weight="700" fill="#FFFFFF">Waterproofing &amp; Leak Repair Services</text>
    <text x="80" y="455" font-family="Arial, Helvetica, sans-serif" font-size="34" fill="#F7C600">Coimbatore · Pollachi · Udumalpet · Tiruppur</text>
    <text x="80" y="540" font-family="Arial, Helvetica, sans-serif" font-size="32" font-weight="700" fill="#FFFFFF">Call / WhatsApp: +91 84894 68823</text>
  </svg>`;

  await sharp(Buffer.from(svg))
    .composite([{ input: logoForOg, top: 70, left: 80 }])
    .jpeg({ quality: 85, mozjpeg: true })
    .toFile('public/images/og/og-default.jpg');

  console.log('✓ All brand logo assets updated successfully with the user-provided logo!');
}

processNewLogo().catch(console.error);
