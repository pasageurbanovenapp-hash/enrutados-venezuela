import { useEffect, type RefObject } from 'react';

/**
 * Entrada en píxeles de una banda de imagen (puerto del prototipo
 * `prototipos/pixel-swap-city`, verificado allí).
 *
 * La banda nace oscura y, cuando entra en el viewport (50 % visible), la
 * imagen se construye de centro hacia afuera con un grid de píxeles con
 * física de resorte. Una sola pasada: sin loop, sin interacción, sin reversa.
 *
 * Reglas de la casa:
 * - `prefers-reduced-motion`: la banda aparece con un fundido simple de
 *   opacidad al entrar en viewport (sin física de píxeles).
 * - Sin soporte de `clip-path: path()`: no se oculta nada.
 * - La imagen se espera (complete/decode/load) antes de revelar: la banda
 *   nunca se queda vacía por una carrera de carga.
 * - El teardown cancela el rAF, desconecta el observer y limpia estilos.
 */

const SETTINGS = {
  pixelSize: 48,
  duration: 600,
  pixelDuration: 360,
  randomness: 0.1,
  bounce: 0.04,
  maxPixels: 600,
} as const;

const STEP = 1 / 240;
const EMPTY_CLIP = 'polygon(0 0, 0 0, 0 0)';

const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max);

const round1 = (value: number) => Math.round(value * 10) / 10;

const hash = (index: number) => {
  let value = Math.imul(index + 1, 0x27d4eb2d);
  value = Math.imul(value ^ (value >>> 15), 0x85ebca6b);
  value = Math.imul(value ^ (value >>> 13), 0xc2b2ae35);
  return ((value ^ (value >>> 16)) >>> 0) / 4294967296;
};

interface Grid {
  count: number;
  size: number;
  cx: Float32Array;
  cy: Float32Array;
  gx: Float32Array;
  gy: Float32Array;
}

const buildGrid = (width: number, height: number): Grid => {
  let size: number = SETTINGS.pixelSize;
  let columns = Math.max(1, Math.ceil(width / size));
  let rows = Math.max(1, Math.ceil(height / size));

  if (columns * rows > SETTINGS.maxPixels) {
    size = Math.ceil(size * Math.sqrt((columns * rows) / SETTINGS.maxPixels));
    columns = Math.max(1, Math.ceil(width / size));
    rows = Math.max(1, Math.ceil(height / size));
  }

  const count = columns * rows;
  const startX = (width - columns * size) / 2;
  const startY = (height - rows * size) / 2;
  const cx = new Float32Array(count);
  const cy = new Float32Array(count);
  const gx = new Float32Array(count);
  const gy = new Float32Array(count);

  for (let row = 0; row < rows; row += 1) {
    for (let column = 0; column < columns; column += 1) {
      const index = row * columns + column;
      cx[index] = startX + column * size + size / 2;
      cy[index] = startY + row * size + size / 2;
      gx[index] = columns > 1 ? column / (columns - 1) : 0.5;
      gy[index] = rows > 1 ? row / (rows - 1) : 0.5;
    }
  }

  return { count, size, cx, cy, gx, gy };
};

const pixelPath = (x: number, y: number, half: number, scale: number) => {
  const radius = Math.min(scale * 1.08, 1.08) * half;
  const left = round1(x - radius);
  const right = round1(x + radius);
  const top = round1(y - radius);
  const bottom = round1(y + radius);
  return `M${left} ${top}H${right}V${bottom}H${left}Z`;
};

interface Engine {
  grid: Grid;
  value: Float32Array;
  velocity: Float32Array;
  flipAt: Float64Array;
  target: Uint8Array;
  last: number;
}

export function usePixelReveal(
  bandRef: RefObject<HTMLElement | null>,
  imageRef: RefObject<HTMLImageElement | null>,
): void {
  useEffect(() => {
    const band = bandRef.current;
    const image = imageRef.current;
    if (!band || !image) return;

    const reduceQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reduceQuery.matches) {
      /* Fundido simple: la banda nace oscura y aparece por opacidad al
         entrar, sin física de píxeles ni desplazamientos. */
      image.style.opacity = '0';
      image.style.transition = 'opacity 0.7s ease';
      band.dataset.state = 'armed';

      if (!('IntersectionObserver' in window)) {
        image.style.opacity = '1';
        band.dataset.state = 'revealed';
        return;
      }

      const fadeObserver = new IntersectionObserver(
        (entries) => {
          if (!entries.some((entry) => entry.isIntersecting)) return;
          fadeObserver.disconnect();
          image.style.opacity = '1';
          band.dataset.state = 'revealed';
        },
        { threshold: 0.5 },
      );
      fadeObserver.observe(band);

      return () => {
        fadeObserver.disconnect();
        image.style.opacity = '';
        image.style.transition = '';
        delete band.dataset.state;
      };
    }
    if (!(window.CSS?.supports?.('clip-path', "path('M0 0H1V1H0Z')") ?? false)) return;

    let started = false;
    let raf = 0;
    let engine: Engine | null = null;
    let observer: IntersectionObserver | null = null;

    const finish = () => {
      image.style.clipPath = '';
      image.style.willChange = '';
      band.dataset.state = 'revealed';
      engine = null;
    };

    const frame = (now: number) => {
      if (!engine) return;
      const elapsed = Math.min(Math.max((now - engine.last) / 1000, 0), 1 / 20);
      engine.last = now;

      const omega = (Math.PI * 2) / (SETTINGS.pixelDuration / 1000);
      const damping = clamp(1 - SETTINGS.bounce, 0.15, 1);
      const steps = Math.max(1, Math.ceil(elapsed / STEP));
      const stepDuration = elapsed / steps;
      const half = engine.grid.size / 2;
      let moving = false;
      let path = '';

      for (let index = 0; index < engine.grid.count; index += 1) {
        if (now >= engine.flipAt[index] && engine.target[index] !== 1) {
          engine.target[index] = 1;
        }

        let value = engine.value[index];
        let velocity = engine.velocity[index];
        const goal = engine.target[index];

        for (let step = 0; step < steps; step += 1) {
          velocity +=
            (-omega * omega * (value - goal) - 2 * damping * omega * velocity) *
            stepDuration;
          value += velocity * stepDuration;
        }

        if (
          Math.abs(value - goal) > 0.001 ||
          Math.abs(velocity) > 0.01 ||
          now < engine.flipAt[index]
        ) {
          moving = true;
        } else {
          value = goal;
          velocity = 0;
        }

        engine.value[index] = value;
        engine.velocity[index] = velocity;

        if (value > 0.002) {
          path += pixelPath(engine.grid.cx[index], engine.grid.cy[index], half, value);
        }
      }

      image.style.clipPath = path ? `path('${path}')` : EMPTY_CLIP;

      if (moving) {
        raf = requestAnimationFrame(frame);
        return;
      }

      finish();
    };

    const start = () => {
      if (started) return;
      started = true;

      const width = band.clientWidth;
      const height = band.clientHeight;
      if (!width || !height) {
        finish();
        return;
      }

      const grid = buildGrid(width, height);
      const startAt = performance.now() + 80;
      const value = new Float32Array(grid.count);
      const velocity = new Float32Array(grid.count);
      const flipAt = new Float64Array(grid.count);
      const target = new Uint8Array(grid.count);

      for (let index = 0; index < grid.count; index += 1) {
        const dx = grid.gx[index] - 0.5;
        const dy = grid.gy[index] - 0.5;
        const centerOrder = Math.hypot(dx, dy) / Math.SQRT1_2;
        const order =
          centerOrder * (1 - SETTINGS.randomness) + hash(index) * SETTINGS.randomness;
        flipAt[index] = startAt + order * SETTINGS.duration;
      }

      engine = { grid, value, velocity, flipAt, target, last: performance.now() };
      band.dataset.state = 'revealing';
      image.style.willChange = 'clip-path';
      raf = requestAnimationFrame(frame);
    };

    const reveal = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      if (observer) observer.disconnect();
      observer = null;
      finish();
    };

    const startWhenReady = () => {
      if (image.complete) {
        if (image.naturalWidth === 0) {
          reveal();
          return;
        }
        if (typeof image.decode === 'function') {
          image.decode().then(start).catch(reveal);
          return;
        }
        start();
        return;
      }
      image.addEventListener('load', startWhenReady, { once: true });
      image.addEventListener('error', reveal, { once: true });
    };

    band.dataset.state = 'armed';
    image.style.clipPath = EMPTY_CLIP;

    if (!('IntersectionObserver' in window)) {
      reveal();
      return;
    }

    observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer?.disconnect();
        observer = null;
        startWhenReady();
      },
      { threshold: 0.5 },
    );
    observer.observe(band);

    const handleReduceChange = (event: MediaQueryListEvent) => {
      if (event.matches) reveal();
    };
    reduceQuery.addEventListener('change', handleReduceChange);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      if (observer) observer.disconnect();
      reduceQuery.removeEventListener('change', handleReduceChange);
      image.removeEventListener('load', startWhenReady);
      image.removeEventListener('error', reveal);
      image.style.clipPath = '';
      image.style.willChange = '';
      delete band.dataset.state;
      engine = null;
    };
  }, [bandRef, imageRef]);
}
