/**
 * The site's app icon (src/images/icon.png), drawn from docs/brand/mark.svg and the colours in ui-libs/design-tokens: the mark in
 * the page colour on a rounded terracotta tile. gatsby-plugin-manifest derives the favicon, the touch icon and the install icons
 * from this file, so there is no separate favicon pipeline. Run through `bun run brand`.
 */
import { readFile } from 'node:fs/promises';
import sharp from 'sharp';

const SIZE = 1024;
const RADIUS = 230;
/** The share of the tile the mark fills: the letters run edge to edge of its square, so this is their width too, as in the old icon. */
const MARK_SHARE = 0.62;

const tokens = JSON.parse(await readFile('ui-libs/design-tokens/src/tokens.json', 'utf8')) as { color: { light: Record<string, string> } };
const { accent, background } = tokens.color.light;
const mark = await readFile('docs/brand/mark.svg', 'utf8');
const viewBox = /viewBox="(?<box>[^"]+)"/u.exec(mark)?.groups?.box;
const body = /<svg[^>]*>(?<body>[\s\S]*)<\/svg>/u
  .exec(mark)
  ?.groups?.body?.replace(/<title>[\s\S]*?<\/title>/u, '')
  .replaceAll('fill="#000000"', `fill="${background}"`);
if (!(viewBox && body)) {
  throw new Error('docs/brand/mark.svg has no viewBox or body.');
}

const inner = Math.round(SIZE * MARK_SHARE);
const offset = Math.round((SIZE - inner) / 2);
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${SIZE}" height="${SIZE}" viewBox="0 0 ${SIZE} ${SIZE}"><rect width="${SIZE}" height="${SIZE}" rx="${RADIUS}" fill="${accent}"/><svg x="${offset}" y="${offset}" width="${inner}" height="${inner}" viewBox="${viewBox}">${body}</svg></svg>`;
await sharp(Buffer.from(svg)).png().toFile('src/images/icon.png');
process.stdout.write('wrote src/images/icon.png\n');
