import { useEffect, useRef } from 'react';

// The hero background: the original fragment shader drawn directly with WebGL (no three.js bundle
// overhead), resilient across desktop and Android mobile GPUs, with touch + mouse reactivity and
// automatic WebGL context-loss recovery.

const VERTEX_SHADER = `
  attribute vec2 position;
  void main() {
    gl_Position = vec4(position, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  #ifdef GL_FRAGMENT_PRECISION_HIGH
    precision highp float;
  #else
    precision mediump float;
  #endif

  uniform vec2 resolution;
  uniform float time;
  uniform vec2 mouse;

  float random (in float x) {
    return fract(sin(x) * 1e4);
  }

  void main(void) {
    vec2 uv = (gl_FragCoord.xy * 2.0 - resolution.xy) / min(resolution.x, resolution.y);

    vec2 fMosaicScal = vec2(4.0, 2.0);
    vec2 vScreenSize = vec2(256.0, 256.0);
    uv.x = floor(uv.x * vScreenSize.x / fMosaicScal.x) / (vScreenSize.x / fMosaicScal.x);
    uv.y = floor(uv.y * vScreenSize.y / fMosaicScal.y) / (vScreenSize.y / fMosaicScal.y);

    float t = time * 0.06 + random(uv.x) * 0.4 + mouse.x * 0.5 + mouse.y * 0.5;
    float lineWidth = 0.0008;

    vec3 color = vec3(0.0);
    for (int j = 0; j < 3; j++) {
      for (int i = 0; i < 5; i++) {
        float denom = abs(fract(t - 0.01 * float(j) + float(i) * 0.01) * 1.0 - length(uv));
        color[j] += lineWidth * float(i * i) / max(0.002, denom);
      }
    }

    gl_FragColor = vec4(color[2], color[1], color[0], 1.0);
  }
`;

// One full-screen rectangle made of two triangles
const QUAD = new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]);

// Period of fract(time * 0.06) is 1 / 0.06 = 50 / 3, keeping time bounded for mobile GPUs
const TIME_PERIOD = 50 / 3;

function getWebGLContext(canvas) {
  const names = ['webgl2', 'webgl', 'experimental-webgl'];
  const preferredAttrs = {
    alpha: false,
    antialias: false,
    depth: false,
    stencil: false,
    powerPreference: 'high-performance',
  };

  for (const name of names) {
    try {
      const ctx = canvas.getContext(name, preferredAttrs) || canvas.getContext(name);
      if (ctx) return ctx;
    } catch {
      // Try next context type
    }
  }
  return null;
}

function compileShader(gl, type, source) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return shader;
  gl.deleteShader(shader);
  return null;
}

function createProgram(gl) {
  const vertex = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
  const fragment = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
  if (!vertex || !fragment) return null;

  const program = gl.createProgram();
  if (!program) return null;
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  gl.deleteShader(vertex);
  gl.deleteShader(fragment);
  if (gl.getProgramParameter(program, gl.LINK_STATUS)) return program;
  gl.deleteProgram(program);
  return null;
}

export function ShaderAnimation() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const canvas = document.createElement('canvas');
    const gl = getWebGLContext(canvas);
    if (!gl) {
      container.classList.add('is-fallback');
      return undefined;
    }

    let program = null;
    let buffer = null;
    let uTime = null;
    let uResolution = null;
    let uMouse = null;

    const initPipeline = () => {
      program = createProgram(gl);
      if (!program) return false;

      gl.useProgram(program);
      buffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(gl.ARRAY_BUFFER, QUAD, gl.STATIC_DRAW);
      const position = gl.getAttribLocation(program, 'position');
      gl.enableVertexAttribArray(position);
      gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

      uTime = gl.getUniformLocation(program, 'time');
      uResolution = gl.getUniformLocation(program, 'resolution');
      uMouse = gl.getUniformLocation(program, 'mouse');
      return true;
    };

    if (!initPipeline()) {
      container.classList.add('is-fallback');
      return undefined;
    }

    container.appendChild(canvas);

    let time = 1;
    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;
    let frame = 0;
    let lastTimestamp = 0;
    let isIntersecting = true;
    let contextLost = false;

    const draw = () => {
      if (contextLost || !program) return;
      gl.uniform1f(uTime, time);
      gl.uniform2f(uMouse, mouseX, mouseY);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };

    const tick = (now) => {
      frame = requestAnimationFrame(tick);
      // Advance by elapsed time (3 units/s = 0.05/frame at 60 fps), so 90/120 Hz mobile displays
      // animate at the exact same speed as 60 Hz displays
      const seconds = lastTimestamp ? Math.min((now - lastTimestamp) / 1000, 0.1) : 1 / 60;
      lastTimestamp = now;
      time = (time + seconds * 3) % TIME_PERIOD;

      // Smoothly follow pointer/touch coordinates so taps on mobile glide instead of jumping
      const blend = Math.min(1, seconds * 10);
      mouseX += (targetMouseX - mouseX) * blend;
      mouseY += (targetMouseY - mouseY) * blend;

      draw();
    };

    const start = () => {
      if (frame || contextLost || document.hidden || !isIntersecting) return;
      lastTimestamp = 0;
      frame = requestAnimationFrame(tick);
    };

    const stop = () => {
      if (!frame) return;
      cancelAnimationFrame(frame);
      frame = 0;
    };

    const resize = () => {
      if (contextLost || !program) return;
      const rect = container.getBoundingClientRect();
      const isMobile = window.innerWidth <= 768;
      const pixelRatio = Math.min(window.devicePixelRatio || 1, isMobile ? 1 : 1.25);
      canvas.width = Math.max(1, Math.floor(rect.width * pixelRatio));
      canvas.height = Math.max(1, Math.floor(rect.height * pixelRatio));
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uResolution, canvas.width, canvas.height);
      draw();
    };

    const updatePointer = (clientX, clientY) => {
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      targetMouseX = (clientX / w) * 2 - 1;
      targetMouseY = -(clientY / h) * 2 + 1;
    };

    const onPointerMove = (event) => {
      updatePointer(event.clientX, event.clientY);
    };

    const onTouchMove = (event) => {
      const touch = event.touches?.[0];
      if (touch) updatePointer(touch.clientX, touch.clientY);
    };

    const onContextLost = (event) => {
      event.preventDefault();
      contextLost = true;
      stop();
      container.classList.add('is-fallback');
    };

    const onContextRestored = () => {
      contextLost = false;
      if (initPipeline()) {
        container.classList.remove('is-fallback');
        resize();
        start();
      }
    };

    const onVisibilityChange = () => {
      if (document.hidden) stop();
      else start();
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);

    // Only animate while the hero is on screen
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      isIntersecting = entry.isIntersecting;
      if (isIntersecting) start();
      else stop();
    });
    visibilityObserver.observe(container);

    resize();
    start();

    window.addEventListener('mousemove', onPointerMove, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('touchstart', onTouchMove, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    document.addEventListener('visibilitychange', onVisibilityChange);
    canvas.addEventListener('webglcontextlost', onContextLost);
    canvas.addEventListener('webglcontextrestored', onContextRestored);

    return () => {
      stop();
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      window.removeEventListener('mousemove', onPointerMove);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('touchstart', onTouchMove);
      window.removeEventListener('touchmove', onTouchMove);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      canvas.removeEventListener('webglcontextrestored', onContextRestored);
      if (buffer) gl.deleteBuffer(buffer);
      if (program) gl.deleteProgram(program);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      canvas.remove();
    };
  }, []);

  return <div ref={containerRef} className="shader" aria-hidden="true" />;
}

export default ShaderAnimation;
