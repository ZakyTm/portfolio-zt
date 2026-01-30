// Script to crop watermark from frames and copy to public folder
import sharp from 'sharp';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const inputDir = path.join(__dirname, '../docs/assets/hero-suction-motion');
const outputDir = path.join(__dirname, '../public/hero-frames');

// Ensure output directory exists
if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
}

// Get all frame files
const files = fs.readdirSync(inputDir)
    .filter(f => f.endsWith('.jpg'))
    .sort();

console.log(`Processing ${files.length} frames...`);

for (let i = 0; i < files.length; i++) {
    const file = files[i];
    const inputPath = path.join(inputDir, file);
    const outputPath = path.join(outputDir, `frame-${String(i + 1).padStart(3, '0')}.jpg`);

    try {
        // Get image metadata
        const metadata = await sharp(inputPath).metadata();

        // Crop bottom 40px to remove watermark
        await sharp(inputPath)
            .extract({
                left: 0,
                top: 0,
                width: metadata.width,
                height: metadata.height - 40
            })
            .jpeg({ quality: 85 })
            .toFile(outputPath);

        if ((i + 1) % 50 === 0) {
            console.log(`Processed ${i + 1}/${files.length} frames`);
        }
    } catch (err) {
        console.error(`Error processing ${file}:`, err.message);
    }
}

console.log('Done! All frames processed.');
