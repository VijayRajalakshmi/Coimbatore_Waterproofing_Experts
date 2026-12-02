import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';

const outDir = path.join(process.cwd(), 'out');

async function getHtmlFiles(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await getHtmlFiles(full)));
    } else if (entry.name.endsWith('.html')) {
      files.push(full);
    }
  }
  return files;
}

const htmlFiles = await getHtmlFiles(outDir);
console.log(`Found ${htmlFiles.length} HTML files in out/ to validate.`);

let totalErrors = 0;
let totalWarnings = 0;
const auditedRoutes = [];

for (const file of htmlFiles) {
  const relPath = path.relative(outDir, file).replace(/\\/g, '/');

  // Verify Google Site Verification token files without requiring on-page SEO tags
  if (relPath.startsWith('google') && relPath.endsWith('.html')) {
    console.log(`✓ Google verification file found: ${relPath}`);
    continue;
  }

  const html = await readFile(file, 'utf8');

  // Skip 404 for certain SEO checks (like canonical / sitemap indexability)
  const is404 = relPath.includes('404');

  const titleMatch = html.match(/<title>([^<]*)<\/title>/i);
  const descMatch = html.match(/<meta[^>]*name=["']description["'][^>]*content=["']([^"']*)["']/i);
  const canonicalMatch = html.match(/<link[^>]*rel=["']canonical["'][^>]*href=["']([^"']*)["']/i);
  const h1Matches = html.match(/<h1[^>]*>.*?<\/h1>/gis) || [];
  const jsonLdMatches = html.match(/<script[^>]*type=["']application\/ld\+json["'][^>]*>(.*?)<\/script>/gis) || [];

  const issues = [];

  if (!titleMatch || !titleMatch[1].trim()) {
    issues.push('Missing <title>');
  }

  if (!is404 && (!descMatch || !descMatch[1].trim())) {
    issues.push('Missing <meta name="description">');
  }

  if (!is404 && (!canonicalMatch || !canonicalMatch[1].startsWith('https://coimbatorewaterproofingexperts.com'))) {
    issues.push(`Invalid canonical: ${canonicalMatch ? canonicalMatch[1] : 'NONE'}`);
  }

  if (!is404 && h1Matches.length !== 1) {
    issues.push(`Expected 1 <h1>, found ${h1Matches.length}`);
  }

  // Check Schema JSON-LD validity
  for (const block of jsonLdMatches) {
    const jsonStr = block.replace(/<script[^>]*>|<\/script>/gis, '').trim();
    try {
      JSON.parse(jsonStr);
    } catch (e) {
      issues.push(`Malformed JSON-LD schema: ${e.message}`);
    }
  }

  // Check for missing image alt tags
  const imgMatches = html.matchAll(/<img([^>]*)>/gi);
  for (const match of imgMatches) {
    const attrs = match[1];
    if (!attrs.includes('alt="') && !attrs.includes("alt='")) {
      issues.push(`<img> missing alt: ${match[0].slice(0, 50)}...`);
    }
  }

  if (issues.length > 0) {
    console.error(`❌ ${relPath}:`);
    for (const issue of issues) {
      console.error(`   - ${issue}`);
    }
    totalErrors += issues.length;
  } else {
    auditedRoutes.push({
      route: relPath.replace('index.html', '').replace('.html', ''),
      title: titleMatch ? titleMatch[1] : '',
      descLen: descMatch ? descMatch[1].length : 0,
      h1Count: h1Matches.length,
      schemas: jsonLdMatches.length,
    });
  }
}

// Validate robots.txt
try {
  const robots = await readFile(path.join(outDir, 'robots.txt'), 'utf8');
  if (!robots.includes('sitemap.xml')) {
    console.error('❌ robots.txt does not reference sitemap.xml');
    totalErrors++;
  } else {
    console.log('✓ robots.txt is valid.');
  }
} catch (e) {
  console.error('❌ Missing robots.txt:', e.message);
  totalErrors++;
}

// Validate sitemap.xml
try {
  const sitemap = await readFile(path.join(outDir, 'sitemap.xml'), 'utf8');
  const urlCount = (sitemap.match(/<loc>/g) || []).length;
  console.log(`✓ sitemap.xml is valid with ${urlCount} indexed URLs.`);
  if (urlCount < 25) {
    console.error(`⚠️ Expected at least 25 URLs in sitemap, found ${urlCount}`);
    totalWarnings++;
  }
} catch (e) {
  console.error('❌ Missing sitemap.xml:', e.message);
  totalErrors++;
}

console.log('\n--- VALIDATION SUMMARY ---');
console.log(`Audited HTML pages: ${htmlFiles.length}`);
console.log(`Pages passing 100% SEO checks: ${auditedRoutes.length}`);
console.log(`Total Errors: ${totalErrors}`);
console.log(`Total Warnings: ${totalWarnings}`);

if (totalErrors === 0) {
  console.log('\n🎉 ALL TECHNICAL AND ON-PAGE SEO VALIDATIONS PASSED PERFECTLY!\n');
} else {
  process.exit(1);
}
