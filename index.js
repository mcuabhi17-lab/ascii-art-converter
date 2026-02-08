const Jimp = require('jimp');

const imagePath = process.argv[2];
const outputWidth = parseInt(process.argv[3]) || 100;

if (!imagePath) {
    console.log('Usage: node index.js <path/to/image> [width]');
    process.exit(1);
}

// Characters from dark to light (or dense to sparse)
const ASCII_CHARS = ['@', '#', 'S', '%', '?', '*', '+', ';', ':', ',', '.', ' '];

function getChar(r, g, b) {
    const brightness = (r + g + b) / 3;
    // Map brightness (0-255) to index (0-11)
    // 0 (black) -> ' ' (11)
    // 255 (white) -> '@' (0)
    // In a dark terminal, we want high brightness to be dense characters.
    // So 255 -> 0, 0 -> 11.
    const index = Math.floor((1 - (brightness / 255)) * (ASCII_CHARS.length - 1));
    return ASCII_CHARS[index];
}

async function convert() {
    try {
        const image = await Jimp.read(imagePath);
        
        // Resize
        const aspect = image.bitmap.height / image.bitmap.width;
        // Terminal characters are roughly twice as tall as they are wide.
        // So we multiply height by 0.55 to compensate.
        const newHeight = Math.floor(outputWidth * aspect * 0.55);
        
        image.resize(outputWidth, newHeight);
        
        let output = '';
        
        for (let y = 0; y < newHeight; y++) {
            for (let x = 0; x < outputWidth; x++) {
                const color = Jimp.intToRGBA(image.getPixelColor(x, y));
                output += getChar(color.r, color.g, color.b);
            }
            output += '\n';
        }
        
        console.log(output);
        
    } catch (err) {
        console.error("Error:", err);
    }
}

convert();
