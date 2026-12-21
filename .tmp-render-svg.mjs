import sharp from "sharp";
import path from "node:path";

const [, , input, output] = process.argv;

const inFile = path.resolve(input);
const outFile = path.resolve(output || input.replace(/\.svg$/i, ".png"));

await sharp(inFile, { density: 144 }).png().toFile(outFile);

console.log("rendered", outFile);
