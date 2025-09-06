const fs = require('fs');
const path = require('path');
const src = path.join(__dirname, '..', 'dist');
const dest = path.join(__dirname, '..');

function copyDir(srcDir, destDir) {
  if (!fs.existsSync(srcDir)) return;
  const files = fs.readdirSync(srcDir);
  if (!fs.existsSync(destDir)) fs.mkdirSync(destDir);
  for (const f of files) {
    const srcPath = path.join(srcDir, f);
    const destPath = path.join(destDir, f);
    const stat = fs.statSync(srcPath);
    if (stat.isDirectory()) {
      copyDir(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}
copyDir(src, dest);
console.log('dist skopiowane do katalogu aplikacji.');
