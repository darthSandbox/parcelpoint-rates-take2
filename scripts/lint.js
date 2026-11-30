// Tiny zero-dependency lint: fails on console.log, var, and trailing whitespace in src/.
const fs = require('fs');
const path = require('path');
const dir = path.join(__dirname, '..', 'src');
let problems = 0;
for (const f of fs.readdirSync(dir)) {
  const lines = fs.readFileSync(path.join(dir, f), 'utf8').split('\n');
  lines.forEach((line, i) => {
    const where = `src/${f}:${i + 1}`;
    if (/console\.log\(/.test(line)) { console.error(`${where} no console.log`); problems++; }
    if (/^\s*var\s/.test(line)) { console.error(`${where} use let/const, not var`); problems++; }
    if (/\s+$/.test(line)) { console.error(`${where} trailing whitespace`); problems++; }
  });
}
if (problems) { console.error(`${problems} lint problem(s)`); process.exit(1); }
console.log('lint ok');
