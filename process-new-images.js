const sharp = require('sharp');
const path = require('path');
const fs = require('fs');

const brainDir = 'C:/Users/janga/.gemini/antigravity/brain/2d8e8c7c-3008-4a98-8eeb-97266b7fdbd4';
const outDir = path.join(__dirname, 'public/images/doctors');

if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

async function processImages() {
  // Image 1: [Sireesha, Kiran, Surabhi] - 1024x451
  const img1 = path.join(brainDir, 'media__1783399482053.png');
  const w1 = 1024;
  const colW1 = Math.floor(w1 / 3);
  
  // We'll skip Sireesha from img1 since we have a better single pic, but we can extract just in case, or just overwrite.
  // Kiran
  await sharp(img1)
    .extract({ left: colW1, top: 0, width: colW1, height: 451 })
    .jpeg({ quality: 90 })
    .toFile(path.join(outDir, 'dr-ganga-kiran.jpg'));
    
  // Surabhi
  await sharp(img1)
    .extract({ left: colW1 * 2, top: 0, width: w1 - (colW1 * 2), height: 451 })
    .jpeg({ quality: 90 })
    .toFile(path.join(outDir, 'dr-mr-surabhi.jpg'));

  // Image 2: [Mrudula, Nagendra, Swetha] - 1024x449
  const img2 = path.join(brainDir, 'media__1783399504554.png');
  const w2 = 1024;
  const colW2 = Math.floor(w2 / 3);
  
  // Mrudula
  await sharp(img2)
    .extract({ left: 0, top: 0, width: colW2, height: 449 })
    .jpeg({ quality: 90 })
    .toFile(path.join(outDir, 'dr-mrudula-krishna.jpg'));
    
  // Nagendra
  await sharp(img2)
    .extract({ left: colW2, top: 0, width: colW2, height: 449 })
    .jpeg({ quality: 90 })
    .toFile(path.join(outDir, 'dr-nagendra-prasad.jpg'));
    
  // Swetha
  await sharp(img2)
    .extract({ left: colW2 * 2, top: 0, width: w2 - (colW2 * 2), height: 449 })
    .jpeg({ quality: 90 })
    .toFile(path.join(outDir, 'dr-pr-swetha.jpg'));

  // Image 3: Pradeep
  const img3 = path.join(brainDir, 'media__1783399538157.png');
  await sharp(img3)
    .jpeg({ quality: 90 })
    .toFile(path.join(outDir, 'dr-pradeep-kumar.jpg'));

  // Image 4: Asma
  const img4 = path.join(brainDir, 'media__1783399556913.png');
  await sharp(img4)
    .jpeg({ quality: 90 })
    .toFile(path.join(outDir, 'dr-asma-tabassum.jpg'));

  // Image 5: Sireesha (better)
  const img5 = path.join(brainDir, 'media__1783399602045.png');
  await sharp(img5)
    .jpeg({ quality: 90 })
    .toFile(path.join(outDir, 'dr-ganga-sireesha.jpg'));

  console.log('Images processed successfully.');
}

processImages().catch(console.error);
