const fs = require('fs');
const { PNG } = require('pngjs');

const inputPath = 'C:\\Users\\mrroy\\.gemini\\antigravity-ide\\brain\\4403acd5-97ae-4757-af4f-f715f3402dbc\\3d_pathology_tube_white_bg_1785008890094.png';
const outputPath = 'c:\\Users\\mrroy\\Downloads\\Anido\\public\\3d_pathology_tube_3d.png';

const buffer = fs.readFileSync(inputPath);
const png = PNG.sync.read(buffer);

for (let y = 0; y < png.height; y++) {
  for (let x = 0; x < png.width; x++) {
    const idx = (png.width * y + x) << 2;
    const r = png.data[idx];
    const g = png.data[idx + 1];
    const b = png.data[idx + 2];

    if (r > 240 && g > 240 && b > 240) {
      const avg = (r + g + b) / 3;
      if (avg >= 250) {
        png.data[idx + 3] = 0;
      } else {
        png.data[idx + 3] = Math.floor((250 - avg) * 25);
      }
    }
  }
}

const outBuffer = PNG.sync.write(png);
fs.writeFileSync(outputPath, outBuffer);
console.log('Background removed successfully! Saved to:', outputPath);
