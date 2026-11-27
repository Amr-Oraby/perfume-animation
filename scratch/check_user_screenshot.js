const sharp = require('sharp');
const path = require('path');

const screenshot = 'C:/Users/LAPTOP WORLD/.gemini/antigravity/brain/07b6d626-3c2e-45b3-89b1-c85f685d7772/.user_uploaded/media_1793914433160_d05ec9a6.jpg';

async function checkScreenshot() {
  const meta = await sharp(screenshot).metadata();
  console.log('Screenshot dimensions:', meta.width, 'x', meta.height);
}
checkScreenshot();

