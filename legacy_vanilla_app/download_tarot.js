const fs = require('fs');
const https = require('https');
const path = require('path');

const dir = path.join(__dirname, 'assets', 'tarot');
if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
}

const deck = [
  { name: "The Fool", imageUrl: "https://elliotoracle.com/wp-content/uploads/2023/10/the-fool-tarot-card-meaning-elliot-oracle-768x1152.jpg" },
  { name: "The Magician", imageUrl: "https://elliotoracle.com/wp-content/uploads/2023/10/the-magician-tarot-card-meaning-elliot-oracle-768x1152.jpg" },
  { name: "The High Priestess", imageUrl: "https://elliotoracle.com/wp-content/uploads/2023/10/high-priestess-tarot-card-meaning-elliot-oracle-768x1152.jpg" },
  { name: "The Empress", imageUrl: "https://elliotoracle.com/wp-content/uploads/2023/10/the-empress-tarot-card-meaning-elliot-oracle-768x1152.jpg" },
  { name: "The Emperor", imageUrl: "https://elliotoracle.com/wp-content/uploads/2023/10/the-emperor-tarot-card-meaning-elliot-oracle-768x1152.jpg" },
  { name: "The Hierophant", imageUrl: "https://elliotoracle.com/wp-content/uploads/2023/10/the-hierophant-tarot-card-meaning-elliot-oracle-768x1152.jpg" },
  { name: "The Lovers", imageUrl: "https://elliotoracle.com/wp-content/uploads/2023/10/the-lovers-tarot-card-meaning-elliot-oracle-768x1152.jpg" },
  { name: "The Chariot", imageUrl: "https://elliotoracle.com/wp-content/uploads/2023/10/the-chariot-tarot-card-meaning-elliot-oracle-768x1152.jpg" },
  { name: "Strength", imageUrl: "https://elliotoracle.com/wp-content/uploads/2023/10/strength-tarot-card-meaning-elliot-oracle-768x1152.jpg" },
  { name: "The Hermit", imageUrl: "https://elliotoracle.com/wp-content/uploads/2023/10/the-hermit-tarot-card-meaning-elliot-oracle-768x1152.jpg" },
  { name: "The Wheel of Fortune", imageUrl: "https://elliotoracle.com/wp-content/uploads/2023/10/the-wheel-of-fortune-tarot-card-meaning-elliot-oracle-768x1152.jpg" },
  { name: "Justice", imageUrl: "https://elliotoracle.com/wp-content/uploads/2023/10/justice-tarot-card-meaning-elliot-oracle-768x1152.jpg" },
  { name: "The Hanged Man", imageUrl: "https://elliotoracle.com/wp-content/uploads/2023/10/the-hanged-man-tarot-card-meaning-elliot-oracle-768x1152.jpg" },
  { name: "Death", imageUrl: "https://elliotoracle.com/wp-content/uploads/2023/10/death-tarot-card-meaning-elliot-oracle-768x1152.jpg" },
  { name: "Temperance", imageUrl: "https://elliotoracle.com/wp-content/uploads/2023/10/temperance-tarot-card-meaning-elliot-oracle-768x1152.jpg" },
  { name: "The Devil", imageUrl: "https://elliotoracle.com/wp-content/uploads/2023/10/the-devil-tarot-card-meaning-elliot-oracle-768x1152.jpg" },
  { name: "The Tower", imageUrl: "https://elliotoracle.com/wp-content/uploads/2023/10/the-tower-tarot-card-meaning-elliot-oracle-768x1152.jpg" },
  { name: "The Star", imageUrl: "https://elliotoracle.com/wp-content/uploads/2023/10/the-star-tarot-card-meaning-elliot-oracle-768x1152.jpg" },
  { name: "The Moon", imageUrl: "https://elliotoracle.com/wp-content/uploads/2023/10/the-moon-tarot-card-meaning-elliot-oracle-768x1152.jpg" },
  { name: "The Sun", imageUrl: "https://elliotoracle.com/wp-content/uploads/2023/10/the-sun-tarot-card-meaning-elliot-oracle-768x1152.jpg" },
  { name: "Judgment", imageUrl: "https://elliotoracle.com/wp-content/uploads/2023/10/judgment-tarot-card-meaning-elliot-oracle-768x1152.jpg" },
  { name: "The World", imageUrl: "https://elliotoracle.com/wp-content/uploads/2023/10/the-world-tarot-card-meaning-elliot-oracle-768x1152.jpg" }
];

async function download(url, dest) {
  try {
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
        'Accept': 'image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8',
        'Accept-Language': 'en-US,en;q=0.9',
        'Referer': 'https://elliotoracle.com/'
      }
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const buffer = await response.arrayBuffer();
    fs.writeFileSync(dest, Buffer.from(buffer));
  } catch (err) {
    if (fs.existsSync(dest)) fs.unlinkSync(dest);
    throw err;
  }
}

async function run() {
  for (const card of deck) {
    const filename = card.imageUrl.split('/').pop();
    const dest = path.join(dir, filename);
    if (!fs.existsSync(dest)) {
        console.log(`Downloading ${filename}...`);
        await download(card.imageUrl, dest);
    } else {
        console.log(`${filename} already exists.`);
    }
  }
  console.log('All done!');
}

run();
