import assert from 'node:assert/strict';
import { access, readFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';

const dist = new URL('../dist/', import.meta.url).pathname;

async function exists(path) {
  try {
    await access(join(dist, path));
    return true;
  } catch {
    return false;
  }
}

async function text(path) {
  return readFile(join(dist, path), 'utf8');
}

async function walk(dir) {
  const found = [];
  const entries = await readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const next = join(dir, entry.name);
    if (entry.isDirectory()) found.push(...(await walk(next)));
    else found.push(next);
  }
  return found;
}

const required = [
  'CNAME',
  'favicon.svg',
  'og.png',
  'index.html',
  '404.html',
  'rss.xml',
  'blog/index.html',
  'about/index.html',
  'resume/index.html',
  'projects/index.html',
];

for (const file of required) {
  assert.equal(await exists(file), true, `missing ${file}`);
}

assert.equal(await exists('resume.pdf'), false, 'resume.pdf should not be generated');
assert.equal(await exists('blog/style-sample/index.html'), false, 'draft post was built');

assert.equal(await text('CNAME'), 'shivendoo.com\n');

const files = await walk(dist);
const html = [];
const xml = [];
for (const file of files) {
  if (file.endsWith('.html')) html.push(await readFile(file, 'utf8'));
  if (file.endsWith('.xml')) xml.push(await readFile(file, 'utf8'));
}

const joinedHtml = html.join('\n');
const joinedXml = xml.join('\n');
assert.equal(joinedHtml.includes('style-sample'), false, 'draft slug leaked into HTML');
assert.equal(joinedHtml.includes('Layout sample'), false, 'draft title leaked into HTML');
assert.equal(joinedXml.includes('style-sample'), false, 'draft slug leaked into XML');
assert.equal(joinedXml.includes('Layout sample'), false, 'draft title leaked into XML');
assert.equal(joinedHtml.includes('fonts.googleapis.com'), false);
assert.equal(joinedHtml.includes('google-analytics'), false);
assert.equal(joinedHtml.includes('googletagmanager'), false);
assert.equal(joinedHtml.includes('mailto:'), false);

const home = await text('index.html');
assert.match(home, /Carnegie Mellon \(INI\)/);
assert.match(home, /Information Security/);
assert.match(home, /August 2026 to May 2028/);
assert.match(home, /Aventior/);
assert.match(home, /Mafatlal/);
assert.match(home, /Summer 2027/);
assert.match(home, /32 findings/);
assert.match(home, /https:\/\/github\.com\/shivendoodeshmukh/);
assert.match(home, /https:\/\/www\.linkedin\.com\/in\/shivendoo/);
assert.equal(home.includes('@'), false, 'home page contains an email-like @');
assert.match(home, /No published notes yet/);

const blog = await text('blog/index.html');
assert.match(blog, /No published notes yet/);

const about = await text('about/index.html');
for (const fact of [
  'Carnegie Mellon',
  'Information Networking Institute',
  'August 2026',
  'May 2028',
  'Amravati',
  'Aventior',
  'Mafatlal',
  'Summer 2027',
  '#4',
]) {
  assert.ok(about.includes(fact), `about page missing ${fact}`);
}

const resume = await text('resume/index.html');
assert.match(resume, /href="\/resume\.pdf"/);
assert.match(resume, /added later/);

const projects = await text('projects/index.html');
for (const fact of [
  '32 findings',
  'about 9 services',
  'about 250 routes',
  'CVSS 9.1',
  'CVSS 8.1',
  'HiSilicon',
  'SigmaStar',
  'U-Boot',
  'UART',
  'JTAG',
  'SPI',
  'Ranked in India',
]) {
  assert.ok(projects.includes(fact), `projects page missing ${fact}`);
}
assert.equal(projects.toLowerCase().includes('glasses'), false, 'embargoed glasses note leaked');

const feed = await text('rss.xml');
assert.match(feed, /<rss/);
assert.match(feed, /Shivendoo Deshmukh/);
assert.equal(xml.some((file) => file.includes('<urlset') || file.includes('sitemap')), true);

console.log('dist checks passed');
