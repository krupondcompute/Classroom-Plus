// node tools/build-pages.js — สร้าง docs/index.html สำหรับ GitHub Pages จาก Index.html
// ใส่ URL /exec ของ Apps Script: node tools/build-pages.js https://script.google.com/macros/s/XXXX/exec
// (หรือแก้บรรทัด CP_API_URL ใน docs/index.html บนเว็บ GitHub ได้โดยตรง)
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..'), docs = path.join(root, 'docs');
let api = process.argv[2] || '';
const prev = path.join(docs, 'index.html');
if (!api && fs.existsSync(prev)) api = (fs.readFileSync(prev, 'utf8').match(/window\.CP_API_URL = '([^']*)'/) || [])[1] || '';
const html = fs.readFileSync(path.join(root, 'Index.html'), 'utf8');
const cfg = `<script>\n/* ===== ตั้งค่า: วาง URL เว็บแอปของ Apps Script (ลงท้าย /exec) ระหว่างเครื่องหมาย ' ' ===== */\nwindow.CP_API_URL = '${api}';\n</script>\n`;
// v7.10 Favicon (ไฟล์อยู่ในโฟลเดอร์หลักของ Repo และ docs/)
const fav = '<link rel="icon" type="image/svg+xml" href="favicon.svg">\n<link rel="icon" type="image/png" sizes="32x32" href="favicon.png">\n<link rel="apple-touch-icon" sizes="180x180" href="apple-touch-icon.png">\n<meta name="theme-color" content="#2563eb">\n';
for (const f of ['favicon.svg', 'favicon.png', 'apple-touch-icon.png', 'icon-512.png']) { const src = path.join(root, f); if (fs.existsSync(src)) { fs.mkdirSync(docs, { recursive: true }); fs.copyFileSync(src, path.join(docs, f)); } }
const out = html.replace('<meta charset="utf-8">\n', '<meta charset="utf-8">\n' + fav).replace('<base target="_top">\n', '').replace("<script>\n'use strict';", cfg + "<script>\n'use strict';");
fs.mkdirSync(docs, { recursive: true });
fs.writeFileSync(prev, out);
fs.writeFileSync(path.join(docs, '.nojekyll'), '');
console.log('docs/index.html written; CP_API_URL =', api || '(ว่าง)');
