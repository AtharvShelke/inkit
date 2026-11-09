async function check() {
  const res = await fetch('http://localhost:3001');
  const h = await res.text();
  console.log('Has title:', h.includes('<title'));
  console.log('Has description:', h.includes('name="description"'));
  console.log('Has main:', h.includes('<main'));
  console.log('Has lang:', h.includes('lang="en"'));

  const mTitle = h.match(/<title>([^<]*)<\/title>/);
  console.log('Title text:', mTitle ? mTitle[1] : 'NOT FOUND');

  const mDesc = h.match(/<meta\s+name="description"\s+content="([^"]*)"/);
  console.log('Meta description:', mDesc ? mDesc[1] : 'NOT FOUND');
}
check();

