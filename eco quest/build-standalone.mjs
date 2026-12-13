import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = dirname(fileURLToPath(import.meta.url));
const templatePath = join(root, 'index.template.html');
const template = readFileSync(templatePath, 'utf8');
const css = readFileSync(join(root, 'app.css'), 'utf8');
const js = readFileSync(join(root, 'app.js'), 'utf8');

if (js.includes('</script>')) {
  throw new Error('The inline app script contains a closing script tag. Escape it before bundling.');
}

const cssReference = '<link rel="stylesheet" href="app.css">';
const jsReference = '<script src="app.js" defer></script>';
if (!template.includes(cssReference) || !template.includes(jsReference)) {
  throw new Error('Expected app.css and app.js references in index.template.html.');
}

const standalone = template
  .replace(cssReference, `<style>\n${css}\n</style>`)
  .replace(jsReference, `<script>\n${js}\n</script>`);

writeFileSync(join(root, 'index.html'), standalone, 'utf8');
console.log(`Built self-contained index.html (${Buffer.byteLength(standalone)} bytes).`);
