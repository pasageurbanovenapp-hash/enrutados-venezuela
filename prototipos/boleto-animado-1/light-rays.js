/* Halo LightRays de Audiences, adaptado a vanilla JS desde la landing.
   Se usan los mismos parámetros y shaders del componente de React Bits. */
(() => {
  const shaders = window.LIGHT_RAYS_SHADERS;
  if (!shaders) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const MAX_PULSES = 4;
  const PIXEL_BUDGET = 2.4e6;
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  const smoother = (t) => {
    const x = clamp(t, 0, 1);
    return x * x * x * (x * (x * 6 - 15) + 10);
  };
  const parseColor = (value) => {
    const hex = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(value || '').trim());
    if (!hex) return [1, 1, 1];
    const full =
      hex[1].length === 3
        ? hex[1].replace(/./g, (digit) => digit + digit)
        : hex[1];
    return [0, 2, 4].map(
      (index) => parseInt(full.slice(index, index + 2), 16) / 255,
    );
  };

  const compile = (gl, type, source) => {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      console.error(gl.getShaderInfoLog(shader));
      gl.deleteShader(shader);
      return null;
    }
    return shader;
  };

  const link = (gl) => {
    const vertex = compile(gl, gl.VERTEX_SHADER, shaders.vertex);
    const fragment = compile(gl, gl.FRAGMENT_SHADER, shaders.fragment);
    const program = vertex && fragment ? gl.createProgram() : null;
    if (!vertex || !fragment || !program) {
      if (vertex) gl.deleteShader(vertex);
      if (fragment) gl.deleteShader(fragment);
      return null;
    }
    gl.attachShader(program, vertex);
    gl.attachShader(program, fragment);
    gl.linkProgram(program);
    gl.deleteShader(vertex);
    gl.deleteShader(fragment);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error(gl.getProgramInfoLog(program));
      gl.deleteProgram(program);
      return null;
    }
    const uniforms = {};
    const count = gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS);
    for (let index = 0; index < count; index += 1) {
      const info = gl.getActiveUniform(program, index);
      if (info) {
        uniforms[info.name.replace(/\[0\]$/, '')] = gl.getUniformLocation(
          program,
          info.name,
        );
      }
    }
    return { program, uniforms };
  };

  const settings = {
    origin: { anchor: [1, -0.2], dir: [0, 1] },
    color: parseColor('#8fe8ff'),
    speed: 0.5,
    spread: 0.6,
    length: 2.6,
    density: 1,
    tilt: (60 * Math.PI) / 180,
    sharpness: 0.35,
    glow: 0.9,
    haze: 0.3,
    atmosphere: 0.8,
    intensity: 0.9,
    fade: 1,
    saturation: 1,
    noise: 0,
    distortion: 0,
    opacity: 1,
    maxRatio: 1.5,
  };

  const init = (container) => {
    const canvas = container.querySelector('.light-rays__canvas');
    if (!canvas) return;
    const gl = canvas.getContext('webgl2', {
      alpha: true,
      premultipliedAlpha: true,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: 'high-performance',
    });
    const shader = gl ? link(gl) : null;
    if (!gl || !shader) return;

    const vao = gl.createVertexArray();
    const size = { width: 1, height: 1, ratio: 1 };
    const pulseData = new Float32Array(MAX_PULSES * 4);
    let time = 0;
    let last = 0;
    let raf = 0;
    let visible = true;
    let pageVisible = document.visibilityState !== 'hidden';
    let resizePending = false;
    let lost = false;

    const applyResize = () => {
      const rect = container.getBoundingClientRect();
      const cssWidth = Math.max(1, rect.width);
      const cssHeight = Math.max(1, rect.height);
      const detail = settings.density * (0.35 + 0.65 * settings.sharpness);
      const sampling = Math.max(
        clamp(0.35 + 0.3 * detail, 0.5, 2),
        settings.noise > 0 ? 1 : 0,
      );
      const ratio = Math.min(
        window.devicePixelRatio || 1,
        settings.maxRatio,
        sampling,
        Math.sqrt(PIXEL_BUDGET / (cssWidth * cssHeight)),
      );
      const width = Math.max(1, Math.round(cssWidth * ratio));
      const height = Math.max(1, Math.round(cssHeight * ratio));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      size.width = cssWidth;
      size.height = cssHeight;
      size.ratio = width / cssWidth;
    };

    const frame = (now) => {
      raf = 0;
      if (!visible || !pageVisible || lost) return;
      if (resizePending) {
        resizePending = false;
        applyResize();
      }
      const dt = clamp((now - last) / 1000 || 0, 0, 0.05);
      last = Math.max(last, now);
      time += dt * settings.speed;

      const width = size.width;
      const height = size.height;
      const sourceX = settings.origin.anchor[0] * width;
      const sourceY = settings.origin.anchor[1] * height;
      const cos = Math.cos(settings.tilt);
      const sin = Math.sin(settings.tilt);
      const dirX = settings.origin.dir[0] * cos - settings.origin.dir[1] * sin;
      const dirY = settings.origin.dir[0] * sin + settings.origin.dir[1] * cos;

      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(shader.program);
      gl.bindVertexArray(vao);

      const u = shader.uniforms;
      gl.uniform2f(u.uResolution, canvas.width, canvas.height);
      gl.uniform1f(u.uScale, size.ratio);
      gl.uniform1f(u.uTime, time);
      gl.uniform2f(u.uSource, sourceX, sourceY);
      gl.uniform2f(u.uAim, dirX, dirY);
      gl.uniform1f(u.uReach, Math.max(width, height));
      gl.uniform3f(u.uColor, settings.color[0], settings.color[1], settings.color[2]);
      gl.uniform1f(u.uSpread, settings.spread);
      gl.uniform1f(u.uLength, settings.length);
      gl.uniform1f(u.uFade, settings.fade);
      gl.uniform1f(u.uSaturation, settings.saturation);
      gl.uniform1f(u.uPulsating, 0);
      gl.uniform1f(u.uNoise, settings.noise);
      gl.uniform1f(u.uDistortion, settings.distortion);
      gl.uniform1f(u.uDensity, settings.density);
      gl.uniform1f(u.uSharpness, settings.sharpness);
      gl.uniform1f(u.uGlow, settings.glow);
      gl.uniform1f(u.uHaze, settings.haze);
      gl.uniform1f(u.uAtmosphere, settings.atmosphere);
      gl.uniform1f(u.uIntensity, settings.intensity);
      gl.uniform4f(u.uShadow, 0, 0, 0, 16);
      gl.uniform4fv(u.uPulses, pulseData);
      gl.uniform2f(u.uIntro, 2.6, 1);
      gl.uniform1f(u.uLight, 0);
      gl.uniform1f(u.uOpacity, settings.opacity);
      gl.drawArrays(gl.TRIANGLES, 0, 3);

      raf = requestAnimationFrame(frame);
    };

    const wake = () => {
      if (raf || lost || !visible || !pageVisible) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };

    const resize = () => {
      resizePending = true;
      wake();
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);

    const intersection = new IntersectionObserver((entries) => {
      visible = entries.some((entry) => entry.isIntersecting);
      wake();
    });
    intersection.observe(container);

    document.addEventListener('visibilitychange', () => {
      pageVisible = document.visibilityState !== 'hidden';
      wake();
    });

    canvas.addEventListener('webglcontextlost', (event) => {
      event.preventDefault();
      lost = true;
      cancelAnimationFrame(raf);
      raf = 0;
    });

    applyResize();
    wake();
  };

  document.querySelectorAll('[data-light-rays]').forEach(init);
})();
