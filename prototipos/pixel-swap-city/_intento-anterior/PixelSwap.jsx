import { useEffect, useLayoutEffect, useRef } from 'react';
import './PixelSwap.css';

const MAX_PIXELS = 600;
const STEP = 1 / 240;

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const round = value => Math.round(value * 10) / 10;

const hash = index => {
  let value = Math.imul(index + 1, 0x27d4eb2d);
  value = Math.imul(value ^ (value >>> 15), 0x85ebca6b);
  value = Math.imul(value ^ (value >>> 13), 0xc2b2ae35);
  return ((value ^ (value >>> 16)) >>> 0) / 4294967296;
};

function buildGrid(width, height, pixelSize) {
  let size = pixelSize;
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
  const gy = new Float32Array(count);

  for (let row = 0; row < rows; row += 1) {
    for (let column = 0; column < columns; column += 1) {
      const index = row * columns + column;
      cx[index] = startX + column * size + size / 2;
      cy[index] = startY + row * size + size / 2;
      gy[index] = rows > 1 ? row / (rows - 1) : 0.5;
    }
  }

  return { count, size, cx, cy, gy };
}

function pixelPath(x, y, halfSize, scale) {
  const radius = halfSize * Math.min(scale * 1.08, 1.08);
  const left = round(x - radius);
  const right = round(x + radius);
  const top = round(y - radius);
  const bottom = round(y + radius);
  return `M${left} ${top}H${right}V${bottom}H${left}Z`;
}

function PixelSwap({
  active,
  firstContent,
  secondContent,
  pixelSize = 68,
  duration = 500,
  pixelDuration = 260,
  randomness = 0.04,
  bounce = 0.04,
  className = '',
}) {
  const rootRef = useRef(null);
  const layerRefs = useRef([]);
  const engineRef = useRef(null);
  const frameRef = useRef(null);
  const shownRef = useRef(Boolean(active));
  const initialActiveRef = useRef(Boolean(active));
  const settingsRef = useRef({});
  settingsRef.current = { pixelSize, duration, pixelDuration, randomness, bounce };

  const setLayer = (index, visible, clipPath = '') => {
    const layer = layerRefs.current[index];
    if (!layer) return;
    layer.setAttribute('data-visible', String(visible));
    layer.style.clipPath = clipPath;
  };

  const settle = target => {
    const engine = engineRef.current;
    if (engine) {
      cancelAnimationFrame(engine.raf);
      engine.running = false;
    }
    rootRef.current?.removeAttribute('data-swapping');
    setLayer(1, target);
    setLayer(0, !target);
    shownRef.current = target;
  };

  const frame = now => {
    const engine = engineRef.current;
    if (!engine) return;

    const settings = settingsRef.current;
    const elapsed = clamp((now - engine.last) / 1000, 0, 1 / 20);
    engine.last = now;
    const omega = (Math.PI * 2) / (settings.pixelDuration / 1000);
    const damping = clamp(1 - settings.bounce, 0.15, 1);
    const steps = Math.max(1, Math.ceil(elapsed / STEP));
    const stepDuration = elapsed / steps;
    let moving = false;
    let path = '';

    for (let index = 0; index < engine.grid.count; index += 1) {
      if (now >= engine.flipAt[index] && engine.target[index] !== engine.desired) {
        engine.target[index] = engine.desired;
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

      if (goal === 0 && value <= 0) {
        value = 0;
        velocity = 0;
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
        path += pixelPath(engine.grid.cx[index], engine.grid.cy[index], engine.grid.size / 2, value);
      }
    }

    setLayer(1, path !== '', path ? `path('${path}')` : '');

    if (moving) {
      engine.raf = requestAnimationFrame(now => frameRef.current?.(now));
      return;
    }

    settle(engine.desired === 1);
  };
  frameRef.current = frame;

  const transitionTo = target => {
    const root = rootRef.current;
    const width = root?.clientWidth ?? 0;
    const height = root?.clientHeight ?? 0;
    const engine = engineRef.current;
    const supportsPixelClip =
      window.CSS?.supports?.('clip-path', "path('M0 0H1V1H0Z')") ?? false;
    const reducedMotion =
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

    if (!root || !width || !height || !supportsPixelClip || reducedMotion) {
      settle(target);
      return;
    }
    if (!engine?.running && shownRef.current === target) return;

    const now = performance.now();
    let currentEngine = engine;

    if (!currentEngine?.running) {
      const grid = buildGrid(width, height, settingsRef.current.pixelSize);
      const start = shownRef.current ? 1 : 0;
      currentEngine = {
        grid,
        value: new Float32Array(grid.count).fill(start),
        velocity: new Float32Array(grid.count),
        flipAt: new Float64Array(grid.count),
        target: new Uint8Array(grid.count).fill(start),
        desired: start,
        last: now,
        running: true,
        raf: 0,
      };
      engineRef.current = currentEngine;
    }

    currentEngine.desired = target ? 1 : 0;
    let firstOrder = Infinity;
    const orders = new Float32Array(currentEngine.grid.count);

    for (let index = 0; index < currentEngine.grid.count; index += 1) {
      const order =
        currentEngine.grid.gy[index] * (1 - settingsRef.current.randomness) +
        hash(index) * settingsRef.current.randomness;
      orders[index] = order;
      const settled =
        currentEngine.target[index] === currentEngine.desired &&
        Math.abs(currentEngine.value[index] - currentEngine.desired) < 0.001;
      if (!settled) firstOrder = Math.min(firstOrder, order);
    }

    if (firstOrder === Infinity) firstOrder = 0;
    for (let index = 0; index < currentEngine.grid.count; index += 1) {
      currentEngine.flipAt[index] =
        now + Math.max(0, orders[index] - firstOrder) * settingsRef.current.duration;
    }

    root.setAttribute('data-swapping', '');
    setLayer(0, true);
    currentEngine.last = now;
    currentEngine.running = true;
    cancelAnimationFrame(currentEngine.raf);
    currentEngine.raf = requestAnimationFrame(time => frameRef.current?.(time));
  };

  useLayoutEffect(() => {
    setLayer(0, !initialActiveRef.current);
    setLayer(1, initialActiveRef.current);
  }, []);

  useEffect(() => {
    transitionTo(Boolean(active));
  }, [active]);

  useEffect(() => {
    const preference = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (!preference) return undefined;
    const handleChange = () => {
      const engine = engineRef.current;
      if (preference.matches && engine?.running) settle(engine.desired === 1);
    };
    preference.addEventListener('change', handleChange);
    return () => preference.removeEventListener('change', handleChange);
  }, []);

  useEffect(
    () => () => {
      const engine = engineRef.current;
      if (engine) cancelAnimationFrame(engine.raf);
    },
    [],
  );

  return (
    <div
      ref={rootRef}
      className={['pixel-swap', className].filter(Boolean).join(' ')}
      aria-hidden="true"
    >
      {[firstContent, secondContent].map((content, index) => (
        <div
          key={index}
          ref={element => {
            layerRefs.current[index] = element;
          }}
          className="pixel-swap__layer"
          data-visible={String(index === (initialActiveRef.current ? 1 : 0))}
        >
          {content}
        </div>
      ))}
    </div>
  );
}

export default PixelSwap;
