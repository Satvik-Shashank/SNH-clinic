const sharp = require('sharp');
const path = require('path');

const brainDir = 'C:/Users/janga/.gemini/antigravity/brain/2d8e8c7c-3008-4a98-8eeb-97266b7fdbd4';
const outDir = path.join(__dirname, 'public/images/doctors');

const imageMap = [
  { file: 'media__1783399963382.png', dest: 'dr-ganga-sireesha.jpg' },
  { file: 'media__1783399963407.png', dest: 'dr-pradeep-kumar.jpg' },
  { file: 'media__1783399963444.png', dest: 'dr-mr-surabhi.jpg' },
  { file: 'media__1783399963493.png', dest: 'dr-ganga-kiran.jpg' },
  { file: 'media__1783399963692.png', dest: 'dr-mrudula-krishna.jpg' },
  { file: 'media__1783400017372.png', dest: 'dr-nagendra-prasad.jpg' },
  { file: 'media__1783400017391.png', dest: 'dr-pr-swetha.jpg' },
  { file: 'media__1783400017438.png', dest: 'dr-asma-tabassum.jpg' }
];

async function processAll() {
  for (const { file, dest } of imageMap) {
    const srcPath = path.join(brainDir, file);
    const destPath = path.join(outDir, dest);
    
    await sharp(srcPath)
      .resize({
        width: 800,
        height: 1000,
        fit: 'cover',
        position: 'top'
      })
      .jpeg({ quality: 90 })
      .toFile(destPath);
      
    console.log(`Processed ${dest}`);
  }
}

processAll().catch(console.error);
