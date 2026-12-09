// Copy the exact editorial photography used by the local Figma prototype.
const fs = require('node:fs');
const source = fs.readFileSync('figma-reference/src/App.tsx', 'utf8');
(async () => {
  for (const [, name, url, width] of source.matchAll(/(\w+): image\("(https:\/\/images\.unsplash\.com\/[^\"]+)"(?:, (\d+))?\)/g)) {
    const target = `assets/reference-${name}.jpg`;
    if (fs.existsSync(target)) continue;
    const response = await fetch(`${url}?auto=format&fit=crop&w=${width || 900}&q=85&fm=jpg`);
    if (!response.ok || !response.headers.get('content-type')?.startsWith('image/')) throw new Error(`${name}: ${response.status}`);
    fs.writeFileSync(target, Buffer.from(await response.arrayBuffer()));
    console.log(`Downloaded ${target}`);
  }
})().catch(error => { console.error(error.message); process.exitCode = 1; });
