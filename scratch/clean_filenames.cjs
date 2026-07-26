const fs = require('fs');
const path = require('path');

const publicImagesDir = path.join(__dirname, '..', 'public', 'images');
const componentsDir = path.join(__dirname, '..', 'src', 'components');

const renameMap = {};

const files = fs.readdirSync(publicImagesDir);
for (let file of files) {
  let cleanName = file;
  cleanName = cleanName.replace(/%20/g, '_');
  cleanName = cleanName.replace(/\s+/g, '_');
  cleanName = cleanName.replace(/\(/g, '_');
  cleanName = cleanName.replace(/\)/g, '');
  
  if (!cleanName.includes('.')) {
    cleanName += '.svg'; // add svg extension if missing
  }

  if (file !== cleanName) {
    const oldPath = path.join(publicImagesDir, file);
    const newPath = path.join(publicImagesDir, cleanName);
    fs.renameSync(oldPath, newPath);
    renameMap[`/images/${file}`] = `/images/${cleanName}`;
    console.log(`Renamed: ${file} -> ${cleanName}`);
  }
}

// Update components
const componentFiles = fs.readdirSync(componentsDir).filter(f => f.endsWith('.tsx') || f.endsWith('.ts'));
for (let cFile of componentFiles) {
  const filePath = path.join(componentsDir, cFile);
  let content = fs.readFileSync(filePath, 'utf8');
  let updated = false;

  for (let [oldUrl, newUrl] of Object.entries(renameMap)) {
    if (content.includes(oldUrl)) {
      content = content.replaceAll(oldUrl, newUrl);
      updated = true;
    }
  }

  if (updated) {
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Updated component: ${cFile}`);
  }
}

console.log('Filename cleanup completed successfully!');
