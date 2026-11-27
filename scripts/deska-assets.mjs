// Assets de Deska sacados de la entrega del cliente (solo lectura). Uso:
//   node scripts/deska-assets.mjs "<carpeta de la entrega>"
// Genera public/images/projects/deska/ (logos y patrón en SVG, ilustraciones, latas, fotos y redes en webp, portada).
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const src = process.argv[2];
if (!src) throw new Error('Falta la carpeta de la entrega del cliente');
const root = path.resolve(import.meta.dirname, '..');
const out = path.join(root, 'public/images/projects/deska');
const at = (...p) => path.join(src, ...p);
for (const d of ['logo', 'ilu', 'latas', 'fotos', 'redes']) fs.mkdirSync(path.join(out, d), { recursive: true });

// Sin redondear: los trazados usan coordenadas relativas, y redondear cada una acumula el error y deforma el dibujo.
const slim = (svg) => svg;
const read = (p) => fs.readFileSync(p, 'utf8');
const writeSVG = (rel, svg) => fs.writeFileSync(path.join(out, rel), slim(svg));
const toWebp = (input, rel, width) => {
    const img = sharp(input);
    return (width ? img.resize({ width }) : img).webp({ quality: 82, alphaQuality: 100 }).toFile(path.join(out, rel));
};

// Logos: solo la variante verde. El color se pone por CSS (mask-image + background-color).
const LOGO = '02 Logo';
const principal = read(at(LOGO, 'Principal/SVG/Deska-logo-principal-verde.svg'));
writeSVG('logo/principal.svg', principal);
writeSVG('logo/alternativo.svg', read(at(LOGO, 'Alternativo/SVG/Deska-logo-alternativo-verde.svg')));

// Sello: el original es un disco verde con el logo en crema adentro. Como máscara el logo tiene que quedar calado (hueco).
const sello = read(at(LOGO, 'Sello avatar/SVG/Deska-sello-verde.svg'));
const inner = sello.slice(sello.indexOf('<g transform'), sello.lastIndexOf('</svg>')).replace(/fill="#FAF9F5"/g, 'fill="#000"');
writeSVG('logo/sello.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000"><mask id="k" maskUnits="userSpaceOnUse" x="0" y="0" width="1000" height="1000"><rect width="1000" height="1000" fill="#fff"/>${inner}</mask><circle cx="500" cy="500" r="500" fill="#000" mask="url(#k)"/></svg>`);

// Ilustraciones y patrón (solo verde, recoloreados por CSS)
const ILU = '03 Ilustraciones/SVG';
for (const n of ['anilla', 'brindis', 'espinillo', 'lupulo', 'lupulo-cerrado', 'lupulos-1', 'lupulos-2', 'lupulos-3', 'salpicadura-1', 'salpicadura-2', 'sierras']) {
    writeSVG(`ilu/${n}.svg`, read(at(ILU, `Deska-${n}-verde.svg`)));
}
writeSVG('patron.svg', read(at('04 Patron paisaje (latas)/SVG/Deska-patron-paisaje-verde.svg')));

// Latas (con alfa), fotos y redes
const LATAS = '06 Latas (frentes)';
for (const c of ['verde', 'hielo', 'dorado']) await toWebp(at(LATAS, `Deska-lata-${c}.png`), `latas/lata-${c}.webp`);
for (let n = 1; n <= 4; n++) await toWebp(at('07 Mockups', `Deska-mockup-0${n}.jpg`), `fotos/mockup-${n}.webp`, 2400);
const REDES = '08 Redes sociales (ejemplos)';
for (let n = 1; n <= 5; n++) await toWebp(at(REDES, 'Posteos 1080x1350', `Deska-post-0${n}.png`), `redes/post-${n}.webp`);
for (let n = 1; n <= 4; n++) await toWebp(at(REDES, 'Historias 1080x1920', `Deska-story-0${n}.png`), `redes/story-${n}.webp`);

// Portada: el logo principal en Blanco Hielo sobre Verde Monte, 2400 × 1350 (1 u = 1px de una lámina de 1920 no aplica acá: es la imagen para la rueda).
const mark = await sharp(Buffer.from(slim(principal).replace(/#2B663C/g, '#FAF9F5')), { density: 300 }).resize({ height: 640 }).png().toBuffer();
await sharp({ create: { width: 2400, height: 1350, channels: 3, background: '#2B663C' } })
    .composite([{ input: mark, gravity: 'centre' }]).webp({ quality: 82 }).toFile(path.join(out, 'cover.webp'));
console.log('assets listos en', out);
