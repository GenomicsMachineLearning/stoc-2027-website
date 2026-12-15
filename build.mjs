import { mkdir, copyFile, rm, readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
const root = new URL('.', import.meta.url);
const output = new URL('dist/', root);
await rm(output, {recursive:true, force:true});
await mkdir(new URL('assets/', output), {recursive:true});
for (const file of ['index.html','styles.css','app.js','content.json','robots.txt','sitemap.xml','_headers']) await copyFile(new URL(file,root), new URL(file,output));
for (const asset of ['stoc-logo.png','stoc-logo-light.png','favicon.png','apple-touch-icon.png','share-card.jpg','hero-river.jpg','southbank-promenade.jpg','rbwh-entrance.jpg','koala.jpg','manrope-400.ttf','manrope-800.ttf','dm-sans-400.ttf','dm-sans-600.ttf','manrope-OFL.txt','dm-sans-OFL.txt']) {
  await copyFile(new URL(`assets/${asset}`,root), new URL(`assets/${asset}`,output));
}
// Speaker and committee photos listed in content.json
const content = JSON.parse(await readFile(new URL('content.json', root), 'utf8'));
const photos = [...(content.committee || []), ...(content.speakers || [])].map(person => person.photo).filter(Boolean);
for (const photo of photos) {
  await mkdir(new URL('.', new URL(photo, output)), {recursive:true});
  await copyFile(new URL(photo, root), new URL(photo, output));
}
// Add a content hash to the CSS and JS links, so a new version is fetched after each change
const hash = async file => createHash('sha256').update(await readFile(new URL(file, root))).digest('hex').slice(0, 10);
let page = await readFile(new URL('index.html', output), 'utf8');
for (const [attr, file] of [['href', 'styles.css'], ['src', 'app.js']]) {
  const tag = `${attr}="${file}"`;
  if (!page.includes(tag)) throw new Error(`index.html has no ${tag}`);
  page = page.replace(tag, `${attr}="${file}?v=${await hash(file)}"`);
}
await writeFile(new URL('index.html', output), page);
console.log('Built dist/ — deploy this directory to a static host.');
