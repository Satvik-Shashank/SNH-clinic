const sharp = require('sharp');
const path = require('path');
const fs = require('fs');

const brainDir = 'C:/Users/janga/.gemini/antigravity/brain/2d8e8c7c-3008-4a98-8eeb-97266b7fdbd4';
const outDir = path.join(__dirname, 'public/images/doctors');
const nextCacheDir = path.join(__dirname, '.next/cache/images');

async function fixSireesha() {
  const srcPath = path.join(brainDir, 'media__1783400231292.png');
  const destPath = path.join(outDir, 'dr-ganga-sireesha.jpg');
  
  const metadata = await sharp(srcPath).metadata();
  
  // Crop the bottom 22% (the pink box)
  const cropHeight = Math.floor(metadata.height * 0.78);
  
  await sharp(srcPath)
    .extract({ left: 0, top: 0, width: metadata.width, height: cropHeight })
    .resize({ width: 800, height: 1000, fit: 'cover', position: 'top' })
    .jpeg({ quality: 90 })
    .toFile(destPath);
    
  console.log('Fixed Dr. Sireesha image by cropping out the pink box and resizing properly.');

  // Clear Next.js image cache so the user actually sees the update!
  if (fs.existsSync(nextCacheDir)) {
    fs.rmSync(nextCacheDir, { recursive: true, force: true });
    console.log('Cleared Next.js image cache.');
  }
}

fixSireesha().catch(console.error);
