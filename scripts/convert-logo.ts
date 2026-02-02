import sharp from 'sharp';
import path from 'path';

const inputPath = path.join(process.cwd(), 'public', 'syncers-new.svg');
const outputPath = path.join(process.cwd(), 'public', 'syncers.png');

const BACKGROUND_COLOR = '#33abff';
const SIZE = 512;
const LOGO_SIZE = 280;
const RADIUS = 120;

async function convert() {
    try {
        // 1. Create rounded rectangle background (SVG)
        const bgSvg = Buffer.from(`
      <svg width="${SIZE}" height="${SIZE}" viewBox="0 0 ${SIZE} ${SIZE}">
        <rect x="0" y="0" width="${SIZE}" height="${SIZE}" rx="${RADIUS}" ry="${RADIUS}" fill="${BACKGROUND_COLOR}"/>
      </svg>
    `);

        // 2. Load logo
        const logoBuffer = await sharp(inputPath)
            .resize(LOGO_SIZE, LOGO_SIZE, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
            .toBuffer();

        // 3. Render Background to PNG buffer
        const bgBuffer = await sharp(bgSvg)
            .png()
            .ensureAlpha()
            .toBuffer();

        // 4. Composite
        await sharp(bgBuffer)
            .composite([{ input: logoBuffer, gravity: 'center' }])
            .png()
            .ensureAlpha()
            .toFile(outputPath);

        console.log('Success');
    } catch (err) {
        console.error(err);
    }
}

convert();
