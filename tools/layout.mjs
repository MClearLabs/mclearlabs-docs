// Writes the shared header, footer and stylesheet version into every page.
// Edit the menus below, then run: node tools/layout.mjs
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const VERSION = 10;

const MENU = [
  ['Confluence', 'confluence/index.html'],
  ['Browser extensions', 'browser-extensions/index.html'],
  ['Security', 'security/index.html'],
  ['Support', 'support.html'],
  ['About', 'index.html#about'],
];

// Second row, shown on the pages of a section.
const SECTIONS = {
  Confluence: {
    pages: ['image-editor/', 'qa-faq/', 'icon-studio/', 'alternatives/questions', 'alternatives/sketch', 'alternatives/icons'],
    links: [
      ['Image Editor', 'image-editor/index.html'],
      ['Q&amp;A &amp; FAQ Studio', 'qa-faq/docs.html'],
      ['Icon Studio', 'icon-studio/docs.html'],
      ['Migration guides', 'alternatives/index.html'],
    ],
  },
  'Browser extensions': {
    pages: ['clearguide/', 'alternatives/scribe', 'alternatives/tango'],
    links: [
      ['ClearGuide', 'clearguide/index.html'],
      ['Compared with Scribe', 'alternatives/scribe-local-gdpr-alternative/index.html'],
      ['Compared with Tango', 'alternatives/tango-offline-sop-recorder/index.html'],
      ['ClearGuide privacy', 'clearguide/privacy.html'],
    ],
  },
};

const FOOTER = [
  ['Confluence', [['All apps', 'confluence/index.html'], ['Image Editor', 'image-editor/index.html'], ['Q&amp;A &amp; FAQ Studio', 'qa-faq/docs.html'], ['Icon Studio', 'icon-studio/docs.html']]],
  ['Browser', [['All extensions', 'browser-extensions/index.html'], ['ClearGuide', 'clearguide/index.html'], ['ClearGuide privacy', 'clearguide/privacy.html']]],
  ['Company', [['Security', 'security/index.html'], ['Support', 'support.html'], ['Comparisons', 'alternatives/index.html'], ['Privacy', 'privacy.html'], ['License terms', 'eula.html']]],
];

const section = (page) => {
  for (const [name, s] of Object.entries(SECTIONS)) if (s.pages.some((p) => page.startsWith(p))) return name;
  return MENU.find(([, url]) => url === page)?.[0];
};

const link = (page, root, [text, url], current) =>
  `<a href="${root}${url}"${url === page ? ' aria-current="page"' : current ? ' aria-current="true"' : ''}>${text}</a>`;

function header(page, root) {
  const here = section(page);
  const sub = SECTIONS[here]?.pages.some((p) => page.startsWith(p)) ? SECTIONS[here] : null;
  // Highlight the page itself, or else the product it belongs to.
  const folder = page.split('/')[0] + '/';
  const active = sub && (sub.links.find(([, url]) => url === page) ?? sub.links.find(([, url]) => url.startsWith(folder)));
  return `<!-- layout:header (edit tools/layout.mjs) -->
  <a class="skip" href="#main">Skip to content</a>
  <header><div class="wrap">
    <a class="brand" href="${root}index.html"><img src="${root}assets/mclearlabs.svg" alt="" width="34" height="34" />MClearLabs</a>
    <button class="menu" type="button" aria-expanded="false" aria-controls="nav">Menu</button>
    <nav id="nav" aria-label="Main">${MENU.map((m) => link(page, root, m, m[0] === here)).join('')}</nav>
  </div></header>${sub ? `
  <nav class="sub" aria-label="${here}"><div class="wrap">${sub.links.map((l) => link(page, root, l, l === active)).join('')}</div></nav>` : ''}
  <!-- /layout:header -->`;
}

const footer = (page, root) => `<!-- layout:footer (edit tools/layout.mjs) -->
  <footer><div class="wrap">
    <div><a class="brand" href="${root}index.html"><img src="${root}assets/mclearlabs.svg" alt="" width="34" height="34" />MClearLabs</a><p>Software for clear, careful documentation.</p><p>© 2026–2027 MClearLabs</p></div>
${FOOTER.map(([t, links]) => `    <div><b>${t}</b>${links.map((l) => link(page, root, l)).join('')}</div>`).join('\n')}
  </div></footer>
  <script src="${root}menu.js?v=${VERSION}" defer></script>
  <!-- /layout:footer -->`;

const pages = readdirSync(ROOT, { recursive: true })
  .map((f) => String(f).split(sep).join('/'))
  .filter((f) => f.endsWith('.html') && !f.startsWith('.git/'));

for (const page of pages) {
  const file = join(ROOT, page);
  const root = '../'.repeat(page.split('/').length - 1) || './';
  const swap = (html, name, text) => {
    const re = new RegExp(`<!-- layout:${name}[\\s\\S]*?<!-- /layout:${name} -->|<${name}>[\\s\\S]*?</${name}>`);
    if (!re.test(html)) throw new Error(`${page}: no ${name}`);
    return html.replace(re, () => text);
  };
  let html = readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
  html = swap(html, 'header', header(page, root));
  html = swap(html, 'footer', footer(page, root));
  html = html.replace(/styles\.css\?v=\d+/, `styles.css?v=${VERSION}`);
  html = html.replace(/<main(?![^>]*\bid=)/, '<main id="main"');
  writeFileSync(file, html);
  console.log(relative(ROOT, file));
}
