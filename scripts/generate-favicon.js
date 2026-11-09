const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

// 1. Read original mark to get the exact 16 paths
const sourceSvg = fs.readFileSync(path.join(__dirname, '../public/brand/ink-fingerprint-mark.svg'), 'utf8');

// Extract all <path ... /> elements
const pathMatches = sourceSvg.match(/<path\b[^>]*\/>/g);
if (!pathMatches || pathMatches.length !== 16) {
  console.error(`Expected 16 paths, found ${pathMatches ? pathMatches.length : 0}`);
  process.exit(1);
}

// Clean paths
const cleanedPaths = pathMatches.map(p => p.trim()).join('\n    ');

// 2. Build crisp standalone SVG icon
// Centered in 48x48 square canvas:
// X bounds: [2.1, 43.24] -> center 22.67 -> translate +1.33 -> [3.43, 44.57] (margin left: 3.43, margin right: 3.43)
// Y bounds: [0.25, 42.85] -> center 21.55 -> translate +2.45 -> [2.70, 45.30] (margin top: 2.70, margin bottom: 2.70)
const iconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" fill="#22A9A2" width="100%" height="100%">
  <title>Ink IT Solutions</title>
  <g id="fingerprint-mark" transform="translate(1.33, 2.45)">
    ${cleanedPaths}
  </g>
</svg>
`;

async function generate() {
  console.log('Generating Ink IT fingerprint favicon assets...');

  // 1. Save app/icon.svg & public/icon.svg
  const appIconSvgPath = path.join(__dirname, '../app/icon.svg');
  const pubIconSvgPath = path.join(__dirname, '../public/icon.svg');
  fs.writeFileSync(appIconSvgPath, iconSvg, 'utf8');
  fs.writeFileSync(pubIconSvgPath, iconSvg, 'utf8');
  console.log('✓ Created app/icon.svg and public/icon.svg');

  // 2. Generate PNG buffers for multi-size ICO (16x16, 32x32, 48x48)
  const icoSizes = [16, 32, 48];
  const pngBuffers = [];
  for (const s of icoSizes) {
    const buf = await sharp(Buffer.from(iconSvg))
      .resize(s, s)
      .png()
      .toBuffer();
    pngBuffers.push({ size: s, buffer: buf });
  }

  // Assemble Windows standard ICO file format
  // Header: 6 bytes
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // 1 = ICO
  header.writeUInt16LE(pngBuffers.length, 4); // count of images

  // Directory entries: 16 bytes each
  const dirEntries = [];
  let currentOffset = 6 + (16 * pngBuffers.length);

  for (const item of pngBuffers) {
    const entry = Buffer.alloc(16);
    entry.writeUInt8(item.size === 256 ? 0 : item.size, 0); // width
    entry.writeUInt8(item.size === 256 ? 0 : item.size, 1); // height
    entry.writeUInt8(0, 2); // colors
    entry.writeUInt8(0, 3); // reserved
    entry.writeUInt16LE(1, 4); // color planes
    entry.writeUInt16LE(32, 6); // bits per pixel
    entry.writeUInt32LE(item.buffer.length, 8); // size of image in bytes
    entry.writeUInt32LE(currentOffset, 12); // offset in file
    dirEntries.push(entry);
    currentOffset += item.buffer.length;
  }

  const icoBuffer = Buffer.concat([
    header,
    ...dirEntries,
    ...pngBuffers.map(p => p.buffer)
  ]);

  const appIcoPath = path.join(__dirname, '../app/favicon.ico');
  const pubIcoPath = path.join(__dirname, '../public/favicon.ico');
  fs.writeFileSync(appIcoPath, icoBuffer);
  fs.writeFileSync(pubIcoPath, icoBuffer);
  console.log(`✓ Created app/favicon.ico and public/favicon.ico (${icoBuffer.length} bytes, 16x16/32x32/48x48)`);

  // 3. Generate Apple Touch Icon (180x180)
  // Square with solid brand deep forest background #1f3d2b, optical safe margins
  const appleSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 180" width="180" height="180">
  <rect width="180" height="180" fill="#1f3d2b" />
  <g transform="translate(30, 30) scale(2.5)" fill="#22A9A2">
    <g transform="translate(1.33, 2.45)">
      ${cleanedPaths}
    </g>
  </g>
</svg>`;

  const applePngBuffer = await sharp(Buffer.from(appleSvg))
    .resize(180, 180)
    .png()
    .toBuffer();

  const appApplePath = path.join(__dirname, '../app/apple-icon.png');
  const pubApplePath = path.join(__dirname, '../public/apple-icon.png');
  fs.writeFileSync(appApplePath, applePngBuffer);
  fs.writeFileSync(pubApplePath, applePngBuffer);
  console.log('✓ Created app/apple-icon.png and public/apple-icon.png (180x180)');

  // 4. Generate High-Res Web App / PWA icons (192x192, 512x512)
  for (const size of [192, 512]) {
    const scale = (size * 0.7) / 48;
    const offset = (size - 48 * scale) / 2;
    const pwaSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}">
  <rect width="${size}" height="${size}" fill="#1f3d2b" rx="${Math.round(size * 0.2)}" />
  <g transform="translate(${offset}, ${offset}) scale(${scale})" fill="#22A9A2">
    <g transform="translate(1.33, 2.45)">
      ${cleanedPaths}
    </g>
  </g>
</svg>`;
    const pwaBuf = await sharp(Buffer.from(pwaSvg))
      .resize(size, size)
      .png()
      .toBuffer();
    fs.writeFileSync(path.join(__dirname, `../public/icon-${size}.png`), pwaBuf);
    console.log(`✓ Created public/icon-${size}.png (${size}x${size})`);
  }

  console.log('All Ink IT fingerprint favicon assets generated successfully!');
}

generate().catch(err => {
  console.error(err);
  process.exit(1);
});
