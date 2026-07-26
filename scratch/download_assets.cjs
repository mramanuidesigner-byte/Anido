const fs = require('fs');
const path = require('path');
const https = require('https');

const componentsDir = path.join(__dirname, '..', 'src', 'components');
const publicImagesDir = path.join(__dirname, '..', 'public', 'images');

if (!fs.existsSync(publicImagesDir)) {
  fs.mkdirSync(publicImagesDir, { recursive: true });
}

// Map of CDN URLs to clean local asset filenames
const urlMap = {};

function getFilenameFromUrl(url) {
  const parts = url.split('/');
  let rawName = parts[parts.length - 1];
  // clean webflow hash prefix if present e.g. 683970e766b2814fc9e59239_bell-dynamic-gradient.svg
  if (rawName.includes('_')) {
    const subParts = rawName.split('_');
    rawName = subParts.slice(1).join('_');
  }
  return rawName.toLowerCase();
}

function downloadFile(url, dest) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(dest);
    https.get(url, (response) => {
      if (response.statusCode === 301 || response.statusCode === 302) {
        return downloadFile(response.headers.location, dest).then(resolve).catch(reject);
      }
      response.pipe(file);
      file.on('finish', () => {
        file.close(resolve);
      });
    }).on('error', (err) => {
      fs.unlink(dest, () => {});
      reject(err);
    });
  });
}

async function run() {
  const files = fs.readdirSync(componentsDir).filter(f => f.endsWith('.tsx') || f.endsWith('.ts'));

  const urlRegex = /https:\/\/cdn\.prod\.website-files\.com\/[^\s"'`>)]+/g;

  for (const file of files) {
    const filePath = path.join(componentsDir, file);
    let content = fs.readFileSync(filePath, 'utf8');
    const matches = content.match(urlRegex) || [];

    for (const url of matches) {
      if (!urlMap[url]) {
        let filename = getFilenameFromUrl(url);
        let dest = path.join(publicImagesDir, filename);
        let count = 1;
        while (fs.existsSync(dest) && urlMap[url] !== `/images/${filename}`) {
          const ext = path.extname(filename);
          const name = path.basename(filename, ext);
          filename = `${name}_${count}${ext}`;
          dest = path.join(publicImagesDir, filename);
          count++;
        }
        console.log(`Downloading: ${url} -> /images/${filename}`);
        try {
          await downloadFile(url, dest);
          urlMap[url] = `/images/${filename}`;
        } catch (e) {
          console.error(`Failed to download ${url}:`, e.message);
        }
      }
    }
  }

  // Now replace all URLs in component files
  for (const file of files) {
    const filePath = path.join(componentsDir, file);
    let content = fs.readFileSync(filePath, 'utf8');
    let updated = false;

    for (const [cdnUrl, localPath] of Object.entries(urlMap)) {
      if (content.includes(cdnUrl)) {
        content = content.replaceAll(cdnUrl, localPath);
        updated = true;
      }
    }

    if (updated) {
      fs.writeFileSync(filePath, content, 'utf8');
      console.log(`Updated component file: ${file}`);
    }
  }

  console.log('All images and icons successfully localized into public/images!');
}

run();
