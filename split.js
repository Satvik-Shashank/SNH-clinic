const sharp = require('sharp');
const path = require('path');
const fs = require('fs');

const srcImage = 'C:\\Users\\janga\\.gemini\\antigravity\\brain\\2d8e8c7c-3008-4a98-8eeb-97266b7fdbd4\\media__1783363095483.png';
const outDir = path.join(__dirname, 'public', 'images', 'doctors');

if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

const doctors = [
  'dr-ganga-sireesha', 'dr-ganga-kiran', 'dr-mr-surabhi', 'dr-pradeep-kumar',
  'dr-mrudula-krishna', 'dr-nagendra-prasad', 'dr-pr-swetha', 'dr-asma-tabassum'
];

async function splitImage() {
  try {
    const metadata = await sharp(srcImage).metadata();
    const width = metadata.width;
    const height = metadata.height;
    
    const cols = 4;
    const rows = 2;
    
    // There are small gaps. Let's do a uniform split for now
    const cellWidth = Math.floor(width / cols);
    const cellHeight = Math.floor(height / rows);
    
    console.log(`Original: ${width}x${height}. Cell: ${cellWidth}x${cellHeight}`);
    
    for (let i = 0; i < doctors.length; i++) {
      const row = Math.floor(i / cols);
      const col = i % cols;
      
      const left = col * cellWidth;
      const top = row * cellHeight;
      
      const outFile = path.join(outDir, `${doctors[i]}.jpg`);
      
      await sharp(srcImage)
        .extract({ left, top, width: cellWidth, height: cellHeight })
        .jpeg({ quality: 90 })
        .toFile(outFile);
        
      console.log(`Saved ${outFile}`);
    }
    console.log('Done splitting images.');
  } catch (err) {
    console.error('Error processing image:', err);
  }
}

splitImage();
