// The site mark: left half a ball, right half a stopwatch with a ">" (older than).
// Shared by the app header and the static pages' header (scripts/build-static-pages.mjs).
// public/favicon.svg is a simpler version of the same mark for 16px tabs.
// Drawn in a 100×100 box: disc of radius 40 centred at (50,53), split by a 4-unit gap,
// with the stopwatch crown at the top right.

const CHALK = "#F2F5EE";
const PITCH = "#0B2219";
const AMBER = "#FFC83D";

// Ball net (pentagon outlines and seams), from the ball in src/ball.js, scaled into the left half
const NET = "M50 35L64.3 45.4L58.8 62.1L41.2 62.1L35.7 45.4Z M50 21L35.7 10.6L41.2 -6.1L58.8 -6.1L64.3 10.6Z M33 73.5L38.4 90.2L24.1 100.6L9.9 90.2L15.3 73.5Z M22.4 41L8.2 51.4L-6.1 41L-0.7 24.3L17 24.3Z M50 35L50 21 M41.2 62.1L33 73.5 M35.7 45.4L22.4 41 M15.3 73.5L8.2 51.4 M17 24.3L35.7 10.6 M38.4 90.2L50 90.2";

const tick = (angle, inner = 29, width = 2.5) =>
  `<line x1="0" y1="-${inner}" x2="0" y2="-33" transform="rotate(${angle})" stroke-width="${width}"/>`;

/** SVG markup for the mark. `id` keeps the clip path unique on the page. */
export function logoMarkSvg({ size = 38, id = "logo" } = {}) {
  return `<svg class="logo-mark" width="${size}" height="${size}" viewBox="0 0 100 100" aria-hidden="true" focusable="false">`
    + `<defs><clipPath id="${id}-net"><path d="M48 19.06A34 34 0 0 0 48 86.94Z"/></clipPath></defs>`
    // Ball half: rim and net
    + `<path d="M48 16.05A37 37 0 0 0 48 89.95" fill="none" stroke="${CHALK}" stroke-width="6"/>`
    + `<g clip-path="url(#${id}-net)"><g fill="none" stroke="${CHALK}" stroke-width="4.5" stroke-linejoin="round" transform="translate(50 53) scale(0.87) translate(-50 -50)"><path d="${NET}"/></g></g>`
    // Stopwatch half: face, crown, inner ring, ticks, hand, ">" and pivot
    + `<path d="M52 13.05A40 40 0 0 1 52 92.95Z" fill="${AMBER}"/>`
    + `<g transform="translate(50 53) rotate(45)" fill="${AMBER}"><rect x="-3" y="-46" width="6" height="8"/><rect x="-7.5" y="-52.5" width="15" height="6.5" rx="1.5"/></g>`
    + `<path d="M52 19.06A34 34 0 0 1 52 86.94" fill="none" stroke="${PITCH}" stroke-width="2"/>`
    + `<g stroke="${PITCH}" transform="translate(50 53)">${tick(30)}${tick(60)}${tick(90, 29, 3.5)}${tick(120)}${tick(150)}</g>`
    + `<line x1="50" y1="53" x2="63" y2="36" stroke="${PITCH}" stroke-width="2.5" stroke-linecap="round"/>`
    + `<polyline points="62,48 70,57 62,66" fill="none" stroke="${PITCH}" stroke-width="6" stroke-linejoin="miter"/>`
    + `<circle cx="50" cy="53" r="3.5" fill="${AMBER}"/>`
    + `</svg>`;
}
