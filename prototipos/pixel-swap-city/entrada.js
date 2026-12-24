/*
  Entrada en píxeles de la ciudad nocturna.

  Una sola pasada: la banda arranca vacía y, cuando entra en el viewport,
  la foto se construye de centro hacia afuera con un grid de píxeles.
  No hay interacción ni reversa. Sin JS o con movimiento reducido, la foto
  queda visible desde el principio.

  La mecánica de píxeles se inspira en PixelSwap (React Bits), adaptada
  aquí a una sola capa y a un disparo automático por scroll.
*/

(() => {
  const band = document.querySelector('[data-city-entrance]');
  const image = band?.querySelector('[data-city-entrance-image]');
  if (!band || !image) return;

  const reduceQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (reduceQuery.matches) return;

  const supportsPixelClip =
    window.CSS?.supports?.('clip-path', "path('M0 0H1V1H0Z')") ?? false;
  if (!supportsPixelClip) return;

  const settings = {
    pixelSize: 48,
    duration: 600,
    pixelDuration: 360,
    randomness: 0.1,
    bounce: 0.04,
    maxPixels: 600,
  };

  const STEP = 1 / 240;
  const MAX_PIXELS = settings.maxPixels;
  const EMPTY_CLIP = 'polygon(0 0, 0 0, 0 0)';

  const clamp = (value, min, max) => Math.min(Math.max(value, min), max);
  const round = (value) => Math.round(value * 10) / 10;

  const hash = (index) => {
    let value = Math.imul(index + 1, 0x27d4eb2d);
    value = Math.imul(value ^ (value >>> 15), 0x85ebca6b);
    value = Math.imul(value ^ (value >>> 13), 0xc2b2ae35);
    return ((value ^ (value >>> 16)) >>> 0) / 4294967296;
  };

  const buildGrid = (width, height) => {
    let size = settings.pixelSize;
    let columns = Math.max(1, Math.ceil(width / size));
    let rows = Math.max(1, Math.ceil(height / size));

    if (columns * rows > MAX_PIXELS) {
      size = Math.ceil(size * Math.sqrt((columns * rows) / MAX_PIXELS));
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

  const pixelPath = (x, y, half, scale) => {
    const radius = Math.min(scale * 1.08, 1.08) * half;
    const left = round(x - radius);
    const right = round(x + radius);
    const top = round(y - radius);
    const bottom = round(y + radius);
    return `M${left} ${top}H${right}V${bottom}H${left}Z`;
  };

  let started = false;
  let raf = 0;
  let engine = null;
  let observer = null;

  const finish = () => {
    image.style.clipPath = '';
    image.style.willChange = '';
    band.dataset.state = 'revealed';
    engine = null;
  };

  const frame = (now) => {
    if (!engine) return;
    const elapsed = Math.min(Math.max((now - engine.last) / 1000, 0), 1 / 20);
    engine.last = now;

    const omega = (Math.PI * 2) / (settings.pixelDuration / 1000);
    const damping = clamp(1 - settings.bounce, 0.15, 1);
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
          (-omega * omega * (value - goal) -
            2 * damping * omega * velocity) *
          stepDuration;
        value += velocity * stepDuration;
      }

      if (Math.abs(value - goal) > 0.001 || Math.abs(velocity) > 0.01 || now < engine.flipAt[index]) {
        moving = true;
      } else {
        value = goal;
        velocity = 0;
      }

      engine.value[index] = value;
      engine.velocity[index] = velocity;

      if (value > 0.002) {
        path += pixelPath(
          engine.grid.cx[index],
          engine.grid.cy[index],
          half,
          value,
        );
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
        centerOrder * (1 - settings.randomness) +
        hash(index) * settings.randomness;

      flipAt[index] = startAt + order * settings.duration;
    }

    engine = {
      grid,
      value,
      velocity,
      flipAt,
      target,
      last: performance.now(),
    };

    band.dataset.state = 'revealing';
    image.style.willChange = 'clip-path';
    raf = requestAnimationFrame(frame);
  };

  const reveal = () => {
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
    if (observer) observer.disconnect();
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
      observer.disconnect();
      observer = null;
      startWhenReady();
    },
    { threshold: 0.5 },
  );
  observer.observe(band);

  reduceQuery.addEventListener('change', (event) => {
    if (event.matches) reveal();
  });
})();
