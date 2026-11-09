import fs from 'fs';

const files = [
  'app/services/page.tsx',
  'app/case-study/page.tsx',
  'app/about-us/page.tsx',
  'app/contact-us/page.tsx',
  'app/blog/page.tsx',
  'app/gcc/page.tsx',
  'app/products/page.tsx',
  'app/privacy-policy/page.tsx',
  'app/terms-and-conditions/page.tsx'
];

for (const f of files) {
  if (!fs.existsSync(f)) continue;
  let content = fs.readFileSync(f, 'utf8');

  // Replace text-[#007f74] inside badges that have bg-[#007f74]/10 with text-[#005a52]
  content = content.replace(/(bg-\[#007f74\]\/10[^"]*)text-\[#007f74\]/g, '$1text-[#005a52]');
  content = content.replace(/text-\[#007f74\]([^"]*bg-\[#007f74\]\/10)/g, 'text-[#005a52]$1');
  
  // Any remaining standalone text-[#007f74]
  content = content.replace(/text-\[#007f74\]/g, 'text-[#005a52]');

  fs.writeFileSync(f, content, 'utf8');
  console.log(`Updated contrast in ${f}`);
}
