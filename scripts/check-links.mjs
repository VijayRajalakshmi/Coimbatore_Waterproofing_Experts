import { readdir, readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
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
let brokenLinks = 0;
let checkedLinks = 0;

for (const file of htmlFiles) {
  const html = await readFile(file, 'utf8');
  const links = html.matchAll(/<a[^>]*href=["']([^"']*)["']/gi);

  for (const match of links) {
    const href = match[1];

    // Check internal links only
    if (href.startsWith('/') && !href.startsWith('//')) {
      checkedLinks++;
      const cleanPath = href.split('?')[0].split('#')[0];
      
      let targetFile;
      if (cleanPath.endsWith('/')) {
        targetFile = path.join(outDir, cleanPath, 'index.html');
      } else if (cleanPath.includes('.')) {
        targetFile = path.join(outDir, cleanPath);
      } else {
        targetFile = path.join(outDir, cleanPath, 'index.html');
        const altFile = path.join(outDir, `${cleanPath}.html`);
        if (!existsSync(targetFile) && existsSync(altFile)) {
          targetFile = altFile;
        }
      }

      if (!existsSync(targetFile)) {
        console.error(`❌ Broken internal link in ${path.relative(outDir, file)}: ${href} -> ${targetFile} not found`);
        brokenLinks++;
      }
    }
  }
}

console.log(`Checked ${checkedLinks} internal links across ${htmlFiles.length} pages.`);
if (brokenLinks === 0) {
  console.log('✓ All internal links resolve to valid generated static targets!');
} else {
  console.error(`Found ${brokenLinks} broken internal links.`);
  process.exit(1);
}
