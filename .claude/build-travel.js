#!/usr/bin/env node
// Builds travel-medicine.html & travel-medicine.artifact.html from travel-src/:
//   world-paths.js + world-countries.js + who-gho.js + data.js + app.jsx -> plain JS (Babel + Terser)
//   styles.css + tailwind.config.js -> static, minified CSS (Tailwind 3)
//   shell.html -> standalone page skeleton
//
// Usage: node .claude/build-travel.js [--no-minify] [--test]

const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync, execSync } = require('child_process');

process.env.BROWSERSLIST_IGNORE_OLD_DATA = '1';

const ROOT = path.resolve(__dirname, '..');
const SRC = path.join(ROOT, 'travel-src');
const OUT = path.join(ROOT, 'travel-medicine.html');
const ART = path.join(ROOT, 'travel-medicine.artifact.html');
const TOOLS = path.join(process.env.LOCALAPPDATA || os.homedir(), 'med-apps-build');
const DEPS = { tailwindcss: '3.4.17', '@babel/standalone': '7.26.4', react: '18.3.1', 'react-dom': '18.3.1', terser: '5.36.0' };
const VENDOR = ['react/umd/react.production.min.js', 'react-dom/umd/react-dom.production.min.js'];
const JS_FILES = ['world-paths.js', 'world-countries.js', 'who-gho.js', 'data.js', 'app.jsx'];

function ensureTools() {
  const missing = Object.keys(DEPS).filter((d) => !fs.existsSync(path.join(TOOLS, 'node_modules', d, 'package.json')));
  if (!missing.length) return;
  console.log(`Installing build tools into ${TOOLS} ...`);
  fs.mkdirSync(TOOLS, { recursive: true });
  if (!fs.existsSync(path.join(TOOLS, 'package.json'))) {
    fs.writeFileSync(path.join(TOOLS, 'package.json'), JSON.stringify({ name: 'med-apps-build', private: true }, null, 2));
  }
  const pkgs = Object.entries(DEPS).map(([n, v]) => `${n}@${v}`).join(' ');
  execSync(`npm install --no-audit --no-fund ${pkgs}`, { cwd: TOOLS, stdio: 'inherit' });
}

function buildCss() {
  const tmp = path.join(os.tmpdir(), `travel-${process.pid}.css`);
  const cli = path.join(TOOLS, 'node_modules', 'tailwindcss', 'lib', 'cli.js');
  try {
    execFileSync(process.execPath, [
      cli,
      '-c', path.join(SRC, 'tailwind.config.js'),
      '-i', path.join(SRC, 'styles.css'),
      '-o', tmp,
      '--minify'
    ], { stdio: 'ignore', env: process.env });
    return fs.readFileSync(tmp, 'utf8');
  } finally {
    if (fs.existsSync(tmp)) fs.unlinkSync(tmp);
  }
}

async function buildJs() {
  const Babel = require(path.join(TOOLS, 'node_modules', '@babel', 'standalone'));
  const jsx = JS_FILES.map((f) => fs.readFileSync(path.join(SRC, f), 'utf8')).join('\n\n');
  const plain = Babel.transform(jsx, { presets: ['react'], filename: 'bundle.jsx', compact: false }).code;
  if (process.argv.includes('--no-minify')) return plain;

  const { minify } = require(path.join(TOOLS, 'node_modules', 'terser'));
  const out = await minify(plain, {
    compress: { passes: 2 },
    mangle: true,
    toplevel: false,
    format: { comments: false }
  });
  if (!out.code) throw new Error('terser produced no output');
  return out.code;
}

(async () => {
  ensureTools();
  const started = Date.now();
  const css = buildCss();
  const js = await buildJs();
  if (/<\/script/i.test(js)) throw new Error('app code contains a literal </script');

  const shell = fs.readFileSync(path.join(SRC, 'shell.html'), 'utf8');
  const read = (v) => fs.readFileSync(path.join(TOOLS, 'node_modules', v), 'utf8').replace(/<\/script/gi, '<\\/script');
  const vendor = VENDOR.map((v) => `<script>\n${read(v)}\n</script>`).join('\n');

  const html = shell
    .replace('<!--__VENDOR__-->', () => vendor)
    .replace('/*__CSS__*/', () => css)
    .replace('/*__JS__*/', () => js);

  fs.writeFileSync(OUT, html);

  // Artifact variant: claude.ai artifact host adds its own doctype/html/head/body skeleton
  const bodyCls = (html.match(/<body class="([^"]*)"/) || [])[1] || '';
  const art = html
    .replace(/^<!doctype html>\s*<html[^>]*>\s*<head>\s*/i, '')
    .replace(/<meta charset="utf-8">\s*<meta name="viewport"[^>]*>\s*/i, '')
    .replace('</title>', '</title>\n<meta name="claude:viewport-fit-sides" content="cover">')
    .replace(/<\/head>\s*<body[^>]*>\s*/i, `<style>body{background:#f1f5f9}html.dark body{background:#0b1220}</style>\n<div class="${bodyCls}">\n`)
    .replace(/\s*<\/body>\s*<\/html>\s*$/i, '\n</div>\n');
  fs.writeFileSync(ART, art);

  const gz = require('zlib').gzipSync(html).length;
  console.log(`Built ${path.relative(ROOT, OUT)} & ${path.relative(ROOT, ART)}: ${(html.length / 1024).toFixed(1)} KB (${(gz / 1024).toFixed(1)} KB gzipped; CSS ${(css.length / 1024).toFixed(1)} KB, JS ${(js.length / 1024).toFixed(1)} KB) in ${Date.now() - started} ms`);

  if (process.argv.includes('--test')) {
    execFileSync(process.execPath, [path.join(__dirname, 'test-travel-medicine.js')], { stdio: 'inherit' });
  }
})();
