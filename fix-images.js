const sharp = require('sharp');
const path = require('path');
const fs = require('fs');

const brainDir = 'C:/Users/janga/.gemini/antigravity/brain/2d8e8c7c-3008-4a98-8eeb-97266b7fdbd4';
const outDir = path.join(__dirname, 'public/images/doctors');

async function fixImages() {
  // 1. Dr. Sireesha (Clean image provided by user)
  await sharp(path.join(brainDir, 'media__1783400231292.png'))
    .resize({ width: 800, height: 1000, fit: 'cover', position: 'top' })
    .jpeg({ quality: 90 })
    .toFile(path.join(outDir, 'dr-ganga-sireesha.jpg'));
    
  // 2. Other 7 doctors (Need to crop off the pink card at the bottom)
  const others = [
    { file: 'media__1783399963407.png', dest: 'dr-pradeep-kumar.jpg' },
    { file: 'media__1783399963444.png', dest: 'dr-mr-surabhi.jpg' },
    { file: 'media__1783399963493.png', dest: 'dr-ganga-kiran.jpg' },
    { file: 'media__1783399963692.png', dest: 'dr-mrudula-krishna.jpg' },
    { file: 'media__1783400017372.png', dest: 'dr-nagendra-prasad.jpg' },
    { file: 'media__1783400017391.png', dest: 'dr-pr-swetha.jpg' },
    { file: 'media__1783400017438.png', dest: 'dr-asma-tabassum.jpg' }
  ];

  for (const doc of others) {
    const srcPath = path.join(brainDir, doc.file);
    const destPath = path.join(outDir, doc.dest);
    
    const metadata = await sharp(srcPath).metadata();
    
    // The pink box is roughly the bottom 25% of the image.
    // So we crop the top 75%.
    const cropHeight = Math.floor(metadata.height * 0.78);
    
    await sharp(srcPath)
      .extract({ left: 0, top: 0, width: metadata.width, height: cropHeight })
      .resize({ width: 800, height: 1000, fit: 'cover', position: 'top' })
      .jpeg({ quality: 90 })
      .toFile(destPath);
      
    console.log(`Processed and cropped ${doc.dest}`);
  }
}

fixImages().catch(console.error);
