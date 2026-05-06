// Builds COSMOS as a Chrome extension into dist-extension/
// Then copies manifest, background script, and icons; produces cosmos-extension.zip.
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const out = path.join(root, 'dist-extension');
const src = path.join(root, 'extension-src');
const pub = path.join(root, 'public');

console.log('▸ Building Vite bundle for extension...');
execSync('vite build --config vite.extension.config.ts', { cwd: root, stdio: 'inherit' });

console.log('▸ Copying manifest, background, icons...');
fs.copyFileSync(path.join(src, 'manifest.json'), path.join(out, 'manifest.json'));
fs.copyFileSync(path.join(src, 'background.js'), path.join(out, 'background.js'));
for (const ico of ['icon-192.png', 'icon-512.png']) {
  fs.copyFileSync(path.join(pub, ico), path.join(out, ico));
}

// Remove PWA-specific files left over from public/
for (const stale of ['icon-maskable.png', 'manifest.webmanifest', 'sw.js', 'registerSW.js']) {
  const p = path.join(out, stale);
  if (fs.existsSync(p)) fs.unlinkSync(p);
}

console.log('▸ Zipping extension package...');
const zipPath = path.join(root, 'cosmos-extension.zip');
if (fs.existsSync(zipPath)) fs.unlinkSync(zipPath);
execSync(`cd "${out}" && zip -r "${zipPath}" .`, { stdio: 'inherit' });

const sz = fs.statSync(zipPath).size / 1024;
console.log(`\n✓ Done.`);
console.log(`  Folder:  ${out}`);
console.log(`  Zip:     ${zipPath} (${sz.toFixed(0)} KB)`);
console.log(`\nLoad as unpacked: chrome://extensions → Developer mode → Load unpacked → select folder`);
