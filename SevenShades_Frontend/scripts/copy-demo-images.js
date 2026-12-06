// Copies the product/brand images from the Django static folder into the demo build,
// so the GitHub Pages site can serve them from <site>/static/<name>.
const fs = require('fs');
const path = require('path');
const src = path.join(__dirname, '..', '..', 'SevenShades_Backend', 'static');
const dest = path.join(__dirname, '..', 'build', 'static');
const skip = /^(PIC|PIC\.zip|teacher.*|x(_\w+)?\.jpg|alia\.jpeg|alice\.jpeg|kareena.*)$/;
let count = 0;
for (const name of fs.readdirSync(src)) {
  const file = path.join(src, name);
  if (skip.test(name) || !fs.statSync(file).isFile()) continue;
  fs.copyFileSync(file, path.join(dest, name));
  count++;
}
// the PDFs in public/ are not part of the site; keep them out of the published demo
const buildDir = path.join(__dirname, '..', 'build');
for (const name of fs.readdirSync(buildDir)) if (name.toLowerCase().endsWith('.pdf')) fs.unlinkSync(path.join(buildDir, name));
// GitHub Pages: skip Jekyll processing
fs.writeFileSync(path.join(__dirname, '..', 'build', '.nojekyll'), '');
console.log(`Copied ${count} images into build/static`);
