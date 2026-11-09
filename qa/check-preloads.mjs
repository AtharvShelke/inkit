async function check() {
  const res = await fetch('http://localhost:3001');
  const html = await res.text();
  const preloads = html.match(/<link[^>]*rel=["']preload["'][^>]*>/g) || [];
  console.log('Preload links count:', preloads.length);
  for (const p of preloads) console.log(' ', p);
}
check().catch(console.error);

