const sharp = require('sharp');
const path = require('path');

const inputPath = path.join(__dirname, '../public', 'icon.png');
// Output as WebP for the holy grail of picture-perfect quality and tiny file size
const outputPath = path.join(__dirname, '../public', 'icon.webp');

console.log(`Converting ${inputPath} to a highly optimized WebP format...`);

// We use 'lossless: true' to ensure it remains 100% picture perfect, identical to the PNG
sharp(inputPath)
  .webp({ lossless: true })
  .toFile(outputPath)
  .then(info => {
    console.log(`Successfully generated picture-perfect WebP at ${outputPath}!`);
    console.log(`New highly-optimized file size: ${(info.size / 1024).toFixed(2)} KB`);
  })
  .catch(err => {
    console.error("Error optimizing image:", err);
  });
