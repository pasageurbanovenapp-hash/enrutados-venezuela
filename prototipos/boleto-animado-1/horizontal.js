/* Carrusel horizontal + silueta de boleto.
   La silueta es la misma que usa Audiences; el resto es scroll nativo. */

const f2 = (value) => (Math.round(value * 100) / 100).toString();
const arcTo = (radius, sweep, x, y) =>
  `A${f2(radius)} ${f2(radius)} 0 0 ${sweep} ${f2(x)} ${f2(y)}`;

const ticketShape = (
  width,
  height,
  stubWidth,
  holes = 10,
  hole = 8,
  notch = 6,
  radius = 24,
) => {
  const x = width - stubWidth;
  const holeRadius = hole / 2;
  const span = height - 2 * notch;
  const bridge = Math.max(2, (span - holes * hole) / (holes + 1));
  const y0 = (index) => notch + index * (bridge + hole);

  let body = `M${f2(radius)} 0L${f2(x - notch)} 0${arcTo(notch, 0, x, notch)}`;
  for (let index = 0; index <= holes; index += 1) {
    const y1 = y0(index) + bridge;
    body += `L${f2(x)} ${f2(y1)}`;
    if (index < holes) body += arcTo(holeRadius, 0, x, y1 + hole);
  }
  body += arcTo(notch, 0, x - notch, height);
  body += `L${f2(radius)} ${f2(height)}${arcTo(radius, 1, 0, height - radius)}L0 ${f2(radius)}${arcTo(radius, 1, radius, 0)}Z`;

  let stub = `M${f2(x + notch)} 0L${f2(width - radius)} 0${arcTo(radius, 1, width, radius)}L${f2(width)} ${f2(height - radius)}${arcTo(radius, 1, width - radius, height)}L${f2(x + notch)} ${f2(height)}${arcTo(notch, 0, x, height - notch)}`;
  for (let index = holes; index >= 0; index -= 1) {
    const top = y0(index);
    stub += `L${f2(x)} ${f2(top)}`;
    if (index > 0) stub += arcTo(holeRadius, 0, x, top - hole);
  }
  stub += `${arcTo(notch, 0, x + notch, 0)}Z`;

  return `${body} ${stub}`;
};

const clamp01 = (value) => Math.min(1, Math.max(0, value));
const smooth = (value) => value * value * (3 - 2 * value);
const tramo = (progress, from, to) =>
  smooth(clamp01((progress - from) / (to - from)));

const cards = [...document.querySelectorAll('.h-ticket')];

const rebuildShapes = () => {
  cards.forEach((card) => {
    const stub = card.querySelector('.h-stub');
    const svg = card.querySelector('.h-outline');
    const path = svg?.querySelector('path');
    if (!stub || !svg || !path) return;

    const width = card.offsetWidth;
    const height = card.offsetHeight;
    const stubWidth = stub.offsetWidth;
    if (width < 240 || height < 120 || stubWidth < 40) return;

    const shape = ticketShape(width, height, stubWidth);
    card.style.clipPath = `path('${shape}')`;
    svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
    path.setAttribute('d', shape);
  });
};

const scene = document.querySelector('.h-scene');
const slides = [...document.querySelectorAll('.h-slide')];
const dots = [...document.querySelectorAll('.h-dot')];
const pinQuery = window.matchMedia(
  '(min-width: 1000px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)',
);

let active = -1;

const setActive = (index) => {
  if (index === active) return;
  active = index;
  slides.forEach((slide, slideIndex) =>
    slide.classList.toggle('is-active', slideIndex === index),
  );
  dots.forEach((dot, dotIndex) =>
    dot.classList.toggle('is-on', dotIndex === index),
  );
};

const update = () => {
  if (!pinQuery.matches) {
    scene.removeAttribute('data-pinned');
    scene.style.removeProperty('--h-track');
    setActive(0);
    return;
  }

  scene.setAttribute('data-pinned', 'true');
  const rect = scene.getBoundingClientRect();
  const total = Math.max(1, scene.offsetHeight);
  const progress = clamp01((window.innerHeight - rect.top) / total);
  const track =
    tramo(progress, 0.52, 0.6) + tramo(progress, 0.72, 0.8);

  scene.style.setProperty('--h-track', track.toFixed(4));
  setActive(
    progress >= 0.42
      ? Math.min(slides.length - 1, Math.round(track))
      : 0,
  );
};

let queued = false;
const onScroll = () => {
  if (queued) return;
  queued = true;
  requestAnimationFrame(() => {
    queued = false;
    update();
  });
};

const onResize = () => {
  rebuildShapes();
  update();
};

window.addEventListener('scroll', onScroll, { passive: true });
window.addEventListener('resize', onResize);
pinQuery.addEventListener('change', onResize);

rebuildShapes();
document.fonts?.ready.then(rebuildShapes);
update();
