const fs = require('fs');
const { PNG } = require('pngjs');

const inputPath = 'C:\\Users\\mrroy\\.gemini\\antigravity-ide\\brain\\4403acd5-97ae-4757-af4f-f715f3402dbc\\3d_pathology_tube_white_bg_1785008890094.png';
const outputPath = 'c:\\Users\\mrroy\\Downloads\\Anido\\public\\3d_pathology_tube_3d.png';

fs.createReadStream(inputPath)
  .pipe(new PNG({ filterType: 4 }))
  .on('parsed', function () {
    for (let y = 0; y < this.height; y++) {
      for (let x = 0; x < this.width; x++) {
        const idx = (this.width * y + x) << 2;
        const r = this.data[idx];
        const g = this.data[idx + 1];
        const b = this.data[idx + 2];

        // If pixel is near white background
        if (r > 240 && g > 240 && b > 240) {
          // Smooth alpha transparency gradient for edges
          const avg = (r + g + b) / 3;
          if (avg >= 252) {
            this.data[idx + 3] = 0; // 100% transparent
          } else {
            const alpha = Math.floor((252 - avg) * 20);
            this.data[idx + 3] = Math.min(255, Math.max(0, alpha));
          }
        }
      }
    }

    this.pack().pipe(fs.createWriteStream(outputPath)).on('finish', () => {
      console.log('Background removed successfully! Saved to:', outputPath);
    });
  });
