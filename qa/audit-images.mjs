import fs from 'fs';
import path from 'path';

function checkDir(dir) {
  const files = fs.readdirSync(dir, { withFileTypes: true });
  for (const f of files) {
    const full = path.join(dir, f.name);
    if (f.isDirectory() && f.name !== 'node_modules' && f.name !== '.next') {
      checkDir(full);
    } else if (f.isFile() && (f.name.endsWith('.tsx') || f.name.endsWith('.jsx'))) {
      const content = fs.readFileSync(full, 'utf8');
      if (content.includes('<Image')) {
        const matches = content.match(/<Image[\s\S]*?(\/>|>)/g) || [];
        for (const m of matches) {
          const hasSizes = m.includes('sizes=');
          const hasFill = m.includes('fill');
          const widthMatch = m.match(/width=\{?([0-9]+)\}?/);
          const heightMatch = m.match(/height=\{?([0-9]+)\}?/);
          const srcMatch = m.match(/src=\{?["']([^"']+)["']\}?/);
          console.log(path.basename(full), srcMatch ? srcMatch[1] : 'unknown', {
            hasSizes,
            hasFill,
            width: widthMatch ? widthMatch[1] : null,
            height: heightMatch ? heightMatch[1] : null
          });
        }
      }
    }
  }
}

console.log('--- Image Audit ---');
checkDir('components');
checkDir('app');

