import './deska.css';
import gsap from 'gsap';
import { enterTimeline, onceInView, loadFonts, reduced } from './motion.js';

// Manual de marca de Deska (cerveza artesanal de Córdoba) armado con HTML/SVG/CSS, igual que blue.js. Logo, sello, ilustraciones
// y patrón son los SVG verdes del cliente, recoloreados con máscara (mask-image + currentColor). Latas, fotos y redes son webp.
// Assets: scripts/deska-assets.mjs → public/images/projects/deska. Cada lámina escala con su ancho: 1 "u" = 1px de una lámina de 1920px.
// Titular en Anton (Google Fonts): es el sustituto de Cheddar Gothic Rough (Adobe Fonts), que no está disponible para web.

export const pieces = 9;

const IMG = '/images/projects/deska';
const FONTS_URL = 'https://fonts.googleapis.com/css2?family=Anton&family=Poppins:wght@300;500;700&display=swap';
const VERDE = '#2B663C';
const HIELO = '#FAF9F5';
const DORADO = '#EEC75D';
const OLIVA = '#587639';
const P = '477.7 / 448.6';
const A = '477.7 / 353.9';

const ILUS = ['anilla', 'brindis', 'espinillo', 'lupulo', 'lupulo-cerrado', 'lupulos-1', 'lupulos-2', 'lupulos-3', 'salpicadura-1', 'salpicadura-2', 'sierras'];
// Las cuatro ideas del concepto. Cada una en dos colores de la paleta.
const CARDS = [
    ['Las sierras', 'El paisaje de Córdoba, en trazo grabado.', VERDE, HIELO, 'sierras'],
    ['La tarde', 'Luz baja y el día que se termina con una cerveza.', DORADO, VERDE, 'espinillo'],
    ['La juntada', 'Mesa larga, amigos y nadie apura la última.', OLIVA, HIELO, 'lupulos-1'],
    ['Destapá tu lado', 'Lo que sos, sin pedir permiso.', VERDE, DORADO, 'anilla'],
];
// Las tres partes del logo, con su altura en % del logo (medida sobre el PNG del cliente).
const TAGS = [
    ['01', 9, 'Consigna', 'Destapá tu lado, con guiones a los costados.'],
    ['02', 40, 'Sierras', 'El paisaje de Córdoba, en trazo grabado.'],
    ['03', 80, 'Logotipo', 'DESKA con lettering gastado.'],
];
// Variantes: archivo, proporción, fondo, color del logo y pie.
const VARS = [
    ['logo/principal.svg', P, HIELO, VERDE, 'Principal · verde sobre hielo'],
    ['logo/principal.svg', P, VERDE, HIELO, 'Principal · hielo sobre verde'],
    ['logo/principal.svg', P, DORADO, VERDE, 'Principal · verde sobre dorado'],
    ['logo/alternativo.svg', A, HIELO, VERDE, 'Alternativo · verde sobre hielo'],
    ['logo/sello.svg', '1', VERDE, HIELO, 'Sello · hielo sobre verde'],
    ['logo/sello.svg', '1', OLIVA, DORADO, 'Sello · dorado sobre oliva'],
];
// Paleta con la proporción de uso del manual (45/25/20/10).
const PAL = [
    ['Verde Monte', '#2B663C', 'RGB 43 102 60', VERDE, HIELO, 45],
    ['Blanco Hielo', '#FAF9F5', 'RGB 250 249 245', HIELO, VERDE, 25],
    ['Oliva Serrano', '#587639', 'RGB 88 118 57', OLIVA, HIELO, 20],
    ['Dorado Espinillo', '#EEC75D', 'RGB 238 199 93', DORADO, VERDE, 10],
];

const all = (root, sel) => [...root.querySelectorAll(sel)];
const mask = (file, { label = '', cls = '' } = {}) => `<span class="dk-m ${cls}" style="--m:url(${IMG}/${file})"${label ? ` role="img" aria-label="${label}"` : ' aria-hidden="true"'}></span>`;
const lin = (t) => `<p class="dk-lin" data-in>${t}</p>`;
const title = (t, cls = '') => `<h3 class="dk-title ${cls}" data-in>${t}</h3>`;
const colors = (bg, fg) => `--bg:${bg};--fg:${fg}`;
const slide = (key, cls, style, inner) => `<section class="dk-slide ${cls}" data-sec="${key}" style="${style}">${inner}</section>`;
const ALPHA = 'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ abcdefghijklmnñopqrstuvwxyz 0123456789';

export function manualHTML() {
    return `
<div class="dk-manual dk-pending">

${slide('cover', 'dk-cover', colors(VERDE, HIELO), `
    <span class="dk-patron" style="--m:url(${IMG}/patron.svg)" aria-hidden="true"></span>
    <div class="dk-logo dk-cover-logo" data-logo>${mask('logo/principal.svg', { label: 'Logo principal de Deska' })}</div>
    <p class="dk-lin dk-cover-lin" data-in>//Manual de marca · Córdoba</p>`)}

${slide('concept', 'dk-concept dk-flow', '', `
    ${lin('//Concepto')}
    ${title('Descarado, de tarde<br>y en la juntada')}
    <p class="dk-lead" data-in>Deska sale de «descarado». La marca se para en la tarde, las sierras de Córdoba y la juntada con amigos. Cuatro ideas que se leen de un vistazo y funcionan igual en una lata, un calco o un avatar.</p>
    <div class="dk-cards">${CARDS.map(([t, d, bg, fg, ilu]) => `
        <article class="dk-card" data-in style="${colors(bg, fg)}"><h4>${t}</h4><p>${d}</p>${mask(`ilu/${ilu}.svg`, { cls: 'dk-card-ilu' })}</article>`).join('')}
    </div>`)}

${slide('anat', 'dk-anat dk-flow', '', `
    ${lin('//Logo y anatomía')}
    ${title('Logo y anatomía')}
    <p class="dk-lead" data-in>El logo tiene tres partes que van juntas. La consigna puede salir sola en piezas chicas; las sierras y el logotipo no se separan.</p>
    <div class="dk-logo dk-anat-logo" data-logo>${mask('logo/principal.svg', { label: 'Logo principal de Deska con sus tres partes señaladas' })}
        ${TAGS.map(([n, top, t, d]) => `<div class="dk-tag" style="top:${top}%" data-tag><span class="dk-tag-dot"></span><span class="dk-tag-line"></span><p class="dk-tag-txt"><small>${n}</small><b>${t}</b><span>${d}</span></p></div>`).join('')}
    </div>`)}

${slide('var', 'dk-varsl dk-flow', '', `
    ${lin('//Variantes')}
    ${title('Variantes de color')}
    <div class="dk-var-grid">${VARS.map(([f, ar, bg, fg, cap]) => `
        <figure class="dk-var" data-in style="${colors(bg, fg)};--ar:${ar}">${mask(f, { label: cap })}<figcaption>${cap}</figcaption></figure>`).join('')}
    </div>`)}

${slide('pal', 'dk-palsl dk-flow', '', `
    <div class="dk-pal">${PAL.map(([name, hex, rgb, bg, fg, pct]) => `
        <div class="dk-band" data-band style="${colors(bg, fg)};flex:0 0 ${pct}%"><b>${name}</b><span class="dk-hex">${hex}</span><span class="dk-rgb">${rgb}</span><small>${pct}%</small></div>`).join('')}
    </div>
    ${title('Paleta', 'dk-pal-title')}`)}

${slide('typ', 'dk-typsl dk-flow', '', `
    ${lin('//Tipografía y recursos')}
    ${title('Tipografía y recursos')}
    <div class="dk-typ-l">
        <p class="dk-anton" data-line>DESKA</p>
        <p class="dk-note" data-in>Titular: Anton (Google Fonts). El cliente usa Cheddar Gothic Rough, que no está disponible para web.</p>
        <p class="dk-pop" style="--w:300" data-line>Poppins Light · ${ALPHA}</p>
        <p class="dk-pop" style="--w:500" data-line>Poppins Medium · ${ALPHA}</p>
        <p class="dk-pop" style="--w:700" data-line>Poppins Bold · ${ALPHA}</p>
    </div>
    <div class="dk-ilus">${ILUS.map((n) => `<div class="dk-ilu" data-in>${mask(`ilu/${n}.svg`, { label: `Ilustración ${n}` })}</div>`).join('')}</div>`)}

${slide('latas', 'dk-latassl', colors(OLIVA, HIELO), `
    ${lin('//Latas')}
    ${title('Latas')}
    <div class="dk-cans">${['verde', 'hielo', 'dorado'].map((c) => `<img class="dk-can" data-can src="${IMG}/latas/lata-${c}.webp" width="1000" height="1290" alt="Lata Deska, color ${c}" loading="lazy" decoding="async">`).join('')}</div>`)}

${slide('mock', 'dk-mocksl', colors(VERDE, HIELO), `
    <div class="dk-mock-grid">${[1, 2, 3, 4].map((n) => `<img class="dk-photo" data-photo src="${IMG}/fotos/mockup-${n}.webp" width="2400" height="1350" alt="Mockup de Deska, ${n} de 4" loading="lazy" decoding="async">`).join('')}</div>
    <p class="dk-chip" data-in>Mockups</p>`)}

<section class="dk-slide dk-redes" data-sec="redes">
    <p class="dk-sl-head" data-in>Aplicaciones // Posteos e historias</p>
    <div class="dk-posts">${[1, 2, 3, 4, 5].map((n) => `<img class="dk-post" data-post src="${IMG}/redes/post-${n}.webp" width="1080" height="1350" alt="Posteo de Deska, ${n} de 5" loading="lazy" decoding="async">`).join('')}</div>
    <div class="dk-stories">${[1, 2, 3, 4].map((n) => `<img class="dk-story" data-post src="${IMG}/redes/story-${n}.webp" width="1080" height="1920" alt="Historia de Deska, ${n} de 4" loading="lazy" decoding="async">`).join('')}</div>
</section>

</div>`;
}

// ---------------------------------------------------------------------------------------------------------

/** Entrada de cada lámina: su contenido sube en cascada (enterTimeline) y después corre su propio gesto. */
export async function mountManual(root) {
    const m = root.querySelector('.dk-manual');
    const tls = [];
    const cleanups = [];
    await loadFonts(FONTS_URL, ['400 1em Anton', '300 1em Poppins', '500 1em Poppins', '700 1em Poppins'], 'Deska');

    if (reduced) {
        m.classList.remove('dk-pending');
        return () => {};
    }

    m.classList.add('is-anim');
    const sec = (k) => m.querySelector(`[data-sec="${k}"]`);
    const when = [];
    const plan = (key, build) => {
        const el = sec(key);
        const tl = build(enterTimeline(el, { y: 22, stagger: 0.12, duration: 0.9 }));
        tls.push(tl);
        when.push([el, () => tl.play()]);
    };

    // 1 · Portada: el logo se revela de abajo hacia arriba y el patrón aparece muy suave.
    plan('cover', (tl) => {
        const s = sec('cover');
        const logo = s.querySelector('[data-logo] .dk-m');
        gsap.set(logo, { clipPath: 'inset(100% 0 0 0)' });
        return tl.to(logo, { clipPath: 'inset(0% 0 0 0)', duration: 1.6, ease: 'power3.inOut' }, 0.2)
            .fromTo(s.querySelector('.dk-patron'), { opacity: 0 }, { opacity: 0.1, duration: 2, ease: 'power1.out' }, 0.6);
    });

    // 2 · Concepto: las ilustraciones de cada tarjeta suben al entrar.
    plan('concept', (tl) => {
        const ilus = all(sec('concept'), '.dk-card-ilu');
        gsap.set(ilus, { y: 60, opacity: 0 });
        return tl.to(ilus, { y: 0, opacity: 1, duration: 1.1, stagger: 0.15, ease: 'power3.out' }, 0.6);
    });

    // 3 · Anatomía: el logo se revela de izquierda a derecha y cada parte se marca con su línea.
    plan('anat', (tl) => {
        const s = sec('anat');
        const logo = s.querySelector('[data-logo] .dk-m');
        const lines = all(s, '.dk-tag-line');
        gsap.set(logo, { clipPath: 'inset(0 100% 0 0)' });
        gsap.set(lines, { scaleX: 0 });
        return tl.to(logo, { clipPath: 'inset(0 0% 0 0)', duration: 1.4, ease: 'power3.inOut' }, 0.1)
            .to(lines, { scaleX: 1, duration: 0.8, stagger: 0.35, ease: 'power2.out' }, 1.2);
    });

    // 4 · Variantes: las tarjetas entran en cascada (enterTimeline).
    plan('var', (tl) => tl);

    // 5 · Paleta: las bandas crecen desde la izquierda, una tras otra.
    plan('pal', (tl) => {
        const bands = all(sec('pal'), '.dk-band');
        gsap.set(bands, { scaleX: 0, transformOrigin: '0% 50%' });
        return tl.to(bands, { scaleX: 1, duration: 1.1, stagger: 0.16, ease: 'power3.inOut' }, 0.1);
    });

    // 6 · Tipografía y recursos: las líneas se descubren de izquierda a derecha.
    plan('typ', (tl) => {
        const lines = all(sec('typ'), '[data-line]');
        gsap.set(lines, { clipPath: 'inset(0 100% 0 0)' });
        return tl.to(lines, { clipPath: 'inset(0 0% 0 0)', duration: 0.9, stagger: 0.12, ease: 'power3.inOut' }, 0.4);
    });

    // 7 · Latas: suben de a una.
    plan('latas', (tl) => {
        const cans = all(sec('latas'), '[data-can]');
        gsap.set(cans, { y: 90, opacity: 0 });
        return tl.to(cans, { y: 0, opacity: 1, duration: 1.1, stagger: 0.18, ease: 'power3.out' }, 0.3);
    });

    // 8 · Mockups: cada foto se abre de abajo hacia arriba.
    plan('mock', (tl) => {
        const photos = all(sec('mock'), '[data-photo]');
        gsap.set(photos, { clipPath: 'inset(0 0 100% 0)' });
        return tl.to(photos, { clipPath: 'inset(0 0 0% 0)', duration: 1.2, stagger: 0.15, ease: 'power3.inOut' }, 0.2);
    });

    // 9 · Redes: posteos e historias suben de a uno.
    plan('redes', (tl) => {
        const pics = all(sec('redes'), '[data-post]');
        gsap.set(pics, { opacity: 0, y: 70 });
        return tl.to(pics, { opacity: 1, y: 0, duration: 0.9, stagger: 0.1, ease: 'power3.out' }, 0.2);
    });

    m.classList.remove('dk-pending');
    cleanups.push(onceInView(when, { threshold: 0.3 }));

    return () => {
        cleanups.forEach((fn) => fn());
        tls.forEach((t) => t.kill());
    };
}
