import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const originalsDir = resolve(root, 'src/assets/originals');
const logoPath = resolve(root, 'src/assets/logo/logo_of_entreprise.png');
const shoesOutDir = resolve(root, 'public/images/shoes');
const brandOutDir = resolve(root, 'public/images');
const manifestPath = resolve(root, 'src/data/images.manifest.json');
const ogPath = resolve(root, 'public/og-image.jpg');

const WIDTHS = [640, 960, 1280];
const COLORS = {
  blue: 'Jordan1_Blue.png',
  red: 'Jordan1_Red.png',
  green: 'Jordan1_Green.png',
  yellow: 'Jordan1_Yellow.png',
};

const WEBP_QUALITY = {
  blue: 66,
  red: 66,
  green: 66,
  yellow: 62,
};

const TARGETS = {
  avif1280: 90 * 1024,
  webp1280: 150 * 1024,
  avif960: 70 * 1024,
  og: 200 * 1024,
};

const toKb = (bytes) => Math.round((bytes / 1024) * 10) / 10;

async function resizeTo(source, width) {
  return sharp(source).resize({ width, withoutEnlargement: true });
}

await mkdir(shoesOutDir, { recursive: true });
await mkdir(brandOutDir, { recursive: true });

const manifest = {};
const rows = [];
const failures = [];

for (const [color, filename] of Object.entries(COLORS)) {
  const source = resolve(originalsDir, filename);
  const metadata = await sharp(source).metadata();

  manifest[color] = {
    width: metadata.width,
    height: metadata.height,
  };

  for (const width of WIDTHS) {
    const avif = await (await resizeTo(source, width)).avif({ quality: 45, effort: 4 }).toBuffer();
    const webp = await (
      await resizeTo(source, width)
    )
      .webp({ quality: WEBP_QUALITY[color] ?? 66 })
      .toBuffer();

    await writeFile(resolve(shoesOutDir, `jordan1-${color}-${width}.avif`), avif);
    await writeFile(resolve(shoesOutDir, `jordan1-${color}-${width}.webp`), webp);

    rows.push({
      color,
      width,
      format: 'avif',
      kb: toKb(avif.length),
    });
    rows.push({
      color,
      width,
      format: 'webp',
      kb: toKb(webp.length),
    });

    if (width === 1280 && avif.length > TARGETS.avif1280) {
      failures.push(`${color} avif 1280: ${toKb(avif.length)} Ko > 90 Ko`);
    }
    if (width === 1280 && webp.length > TARGETS.webp1280) {
      failures.push(`${color} webp 1280: ${toKb(webp.length)} Ko > 150 Ko`);
    }
    if (width === 960 && avif.length > TARGETS.avif960) {
      failures.push(`${color} avif 960: ${toKb(avif.length)} Ko > 70 Ko`);
    }
  }

  const fallback = await (
    await resizeTo(source, 960)
  )
    .png({ compressionLevel: 9, palette: true, quality: 80 })
    .toBuffer();
  await writeFile(resolve(shoesOutDir, `jordan1-${color}-960.png`), fallback);
  rows.push({ color, width: 960, format: 'png', kb: toKb(fallback.length) });
}

const logoWebp = await sharp(logoPath)
  .resize({ height: 112, withoutEnlargement: true })
  .webp({ quality: 90 })
  .toBuffer();
await writeFile(resolve(brandOutDir, 'logo-of-entreprise.webp'), logoWebp);
rows.push({ color: 'logo', width: '-', format: 'webp', kb: toKb(logoWebp.length) });

const ogShoe = await sharp(resolve(originalsDir, COLORS.blue))
  .resize({ width: 660, withoutEnlargement: true })
  .toBuffer();
const ogLogo = await sharp(logoPath).resize({ height: 72, withoutEnlargement: true }).toBuffer();

const ogImage = await sharp({
  create: {
    width: 1200,
    height: 630,
    channels: 3,
    background: '#2147E8',
  },
})
  .composite([
    { input: ogShoe, gravity: 'center' },
    { input: ogLogo, top: 52, left: 64 },
  ])
  .jpeg({ quality: 82 })
  .toBuffer();

await writeFile(ogPath, ogImage);
rows.push({ color: 'og-image', width: 1200, format: 'jpg', kb: toKb(ogImage.length) });

if (ogImage.length > TARGETS.og) {
  failures.push(`og-image.jpg: ${toKb(ogImage.length)} Ko > 200 Ko`);
}

await writeFile(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`, 'utf8');

console.table(rows);

if (failures.length > 0) {
  console.error('Image weight targets failed:');
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}

console.log('All optimized images are within their weight targets.');
