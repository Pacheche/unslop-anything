const assert = require('node:assert/strict');
const {spawnSync} = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const dir = fs.mkdtempSync(path.join(require('node:os').tmpdir(), 'source-pass-'));
const file = path.join(dir, 'card.css');
try {
  for (const [color, expected] of [['linear-gradient(90deg, #9333ea, #ec4899)', 2], ['var(--surface)', 0]]) {
    fs.writeFileSync(file, 'body { background: ' + color + '; }');
    const result = spawnSync(process.execPath, [path.join(__dirname, 'detect.cjs'), file, '--json'], {cwd: dir, encoding: 'utf8'});
    assert.equal(result.status, expected, result.stderr);
    const report = JSON.parse(result.stdout);
    assert.equal(report.filesScanned, 1);
    assert.equal(report.findings.some(f => f.rule === 'slop-gradient'), expected === 2);
  }
} finally {
  fs.rmSync(file, {force:true});
  fs.rmdirSync(dir);
}
