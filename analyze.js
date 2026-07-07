const sharp = require('sharp');
const fs = require('fs');

async function analyze() {
  const img = await sharp('C:/Users/janga/.gemini/antigravity/brain/2d8e8c7c-3008-4a98-8eeb-97266b7fdbd4/media__1783400231292.png')
    .raw()
    .toBuffer({ resolveWithObject: true });
    
  const { data, info } = img;
  // Let's find the first row from the bottom where the color is pinkish.
  // We can just scan from top to bottom and find the first row that is solid pink.
  // Pink color: R > 200, G < 100, B < 150
  
  for (let y = info.height - 1; y >= 0; y--) {
    let pinkPixels = 0;
    for (let x = 0; x < info.width; x++) {
      const idx = (y * info.width + x) * info.channels;
      const r = data[idx];
      const g = data[idx + 1];
      const b = data[idx + 2];
      
      // Check if it's pink
      if (r > 200 && g < 50 && b > 100) {
        pinkPixels++;
      }
    }
    
    // If more than 50% of the row is pink, we've found the pink box!
    if (pinkPixels > info.width / 2) {
      console.log(`Pink box top edge is at Y: ${y}`);
      return;
    }
  }
  console.log('No pink box found');
}

analyze().catch(console.error);
