import { readFile, writeFile, copyFile, mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname } from 'node:path';
// Packs dist/ into dist-artifact/ for the Claude artifact: CSS, fonts and script inlined; content.json, the logo and photos stay as side files.
const dist = fileURLToPath(new URL('dist', import.meta.url));
const out = fileURLToPath(new URL('dist-artifact', import.meta.url));
await mkdir(`${out}/assets`, {recursive: true});
let css = await readFile(`${dist}/styles.css`, 'utf8');
for (const m of css.matchAll(/url\('assets\/([^']+\.ttf)'\)/g)) {
  const b64 = (await readFile(`${dist}/assets/${m[1]}`)).toString('base64');
  css = css.replace(m[0], `url(data:font/ttf;base64,${b64})`);
}
const html = await readFile(`${dist}/index.html`, 'utf8');
let body = html.slice(html.indexOf('<body id="top">') + '<body id="top">'.length, html.indexOf('</body>'));
const js = await readFile(`${dist}/app.js`, 'utf8');
const page = `<title>STOC General Meeting 2027</title>\n<meta name="robots" content="noindex, nofollow">\n<style>\n${css}</style>\n<div id="top">${body}</div>\n<script>\n${js}\n</script>\n`;
await writeFile(`${out}/index.html`, page);
await copyFile(`${dist}/content.json`, `${out}/content.json`);
for (const asset of ['stoc-logo.png','stoc-logo-light.png','hero-river.jpg','southbank-promenade.jpg','bcec-night.jpg','koala.jpg']) {
  await copyFile(`${dist}/assets/${asset}`, `${out}/assets/${asset}`);
}
const content = JSON.parse(await readFile(`${dist}/content.json`, 'utf8'));
for (const photo of [...(content.committee || []), ...(content.speakers || [])].map(person => person.photo).filter(Boolean)) {
  await mkdir(dirname(`${out}/${photo}`), {recursive: true});
  await copyFile(`${dist}/${photo}`, `${out}/${photo}`);
}
console.log('bundle bytes', page.length);
