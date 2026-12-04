import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const source = readFileSync(resolve(root, 'src/data/shoes.ts'), 'utf8');

const colors = [
  ...new Set([...source.matchAll(/bgColor:\s*'(#[0-9a-fA-F]{6})'/g)].map((match) => match[1])),
];

if (colors.length === 0) {
  console.error('No bgColor values found in src/data/shoes.ts');
  process.exit(1);
}

const toRgb = (hex) => hex.match(/\w\w/g).map((channel) => parseInt(channel, 16));

const linearize = (channel) => {
  const value = channel / 255;
  return value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
};

const luminance = (hex) => {
  const [red, green, blue] = toRgb(hex).map(linearize);
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
};

const contrast = (foreground, background) => {
  const lighter = Math.max(luminance(foreground), luminance(background));
  const darker = Math.min(luminance(foreground), luminance(background));
  return (lighter + 0.05) / (darker + 0.05);
};

const lighten = (hex, amount) => {
  const mixed = toRgb(hex).map((channel) => Math.round(channel + (255 - channel) * amount));
  return `#${mixed.map((channel) => channel.toString(16).padStart(2, '0')).join('')}`;
};

const rows = colors.flatMap((color) => {
  const lightened = lighten(color, 0.1);

  return [
    {
      background: color,
      variant: 'base',
      whiteContrast: contrast('#ffffff', color).toFixed(2),
    },
    {
      background: lightened,
      variant: '+10% white',
      whiteContrast: contrast('#ffffff', lightened).toFixed(2),
    },
  ];
});

console.table(rows);

const failures = rows.filter((row) => Number(row.whiteContrast) < 4.5);

if (failures.length > 0) {
  console.error('Contrast failures (< 4.5:1):');
  for (const row of failures) {
    console.error(`- ${row.background} (${row.variant}): ${row.whiteContrast}:1`);
  }
  process.exit(1);
}

console.log('All backgrounds pass WCAG AA for white text (>= 4.5:1).');
