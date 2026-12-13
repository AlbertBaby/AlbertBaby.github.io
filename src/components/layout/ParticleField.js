import React, { useEffect, useRef } from 'react';

/*
 * Interactive pseudo-3D particle field (no dependencies).
 *
 * Particles live in a 3D box, are rotated by a slow oscillation plus the pointer position, then perspective-
 * projected onto the canvas. Depth drives size and opacity; near neighbours are joined by fading lines, and the
 * pointer acts as an extra node.
 *
 * Lifecycle: everything (rAF, listeners, observers) is created and torn down inside ONE effect, so it is safe
 * under React 18 StrictMode's double-invoked effects.
 */

const CAMERA = 1200; // distance from camera to the z = 0 plane
const DEPTH = 800; // z range is +/- DEPTH / 2
const LINK_DISTANCE = 130; // px, max distance for a connecting line
const POINTER_LINK_DISTANCE = 170;
const MAX_DT = 0.05; // seconds, clamp for tab-switch spikes

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const rand = (min, max) => min + Math.random() * (max - min);

/** "34 229 255" -> "34,229,255" (comma form works in every canvas implementation). */
const rgbList = (triple, fallback) => (triple || fallback).trim().split(/\s+/).join(',');

function readColors() {
  const styles = window.getComputedStyle(document.documentElement);
  return {
    a: rgbList(styles.getPropertyValue('--particle-a'), '34 229 255'),
    b: rgbList(styles.getPropertyValue('--particle-b'), '167 139 250'),
    line: rgbList(styles.getPropertyValue('--particle-line'), '139 92 246'),
  };
}

const ParticleField = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas && canvas.getContext ? canvas.getContext('2d') : null;
    if (!ctx) return undefined; // jsdom / unsupported

    const hasMatchMedia = typeof window.matchMedia === 'function';
    const motionQuery = hasMatchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
    const coarseQuery = hasMatchMedia ? window.matchMedia('(pointer: coarse)') : null;

    let alive = true;
    let raf = 0;
    let running = false;
    let lastTs = 0;
    let time = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let reduced = Boolean(motionQuery && motionQuery.matches);
    let colors = readColors();
    let particles = [];
    let projected = [];
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0, px: 0, py: 0, active: false };

    const isSmallScreen = () => window.innerWidth < 768 || Boolean(coarseQuery && coarseQuery.matches);

    const seed = () => {
      const base = clamp((width * height) / 15000, 32, 96);
      const count = Math.round(isSmallScreen() ? base * 0.5 : base);
      const extentX = width * 0.8;
      const extentY = height * 0.8;
      particles = Array.from({ length: count }, (_, index) => ({
        x: rand(-extentX, extentX),
        y: rand(-extentY, extentY),
        z: rand(-DEPTH / 2, DEPTH / 2),
        vx: rand(-9, 9),
        vy: rand(-9, 9),
        vz: rand(-6, 6),
        radius: rand(1.1, 2.1),
        hue: index % 3 === 0 ? 'b' : 'a',
      }));
      projected = particles.map(() => ({ x: 0, y: 0, scale: 1, alpha: 0, radius: 1, hue: 'a', visible: false }));
    };

    const resize = () => {
      const nextWidth = window.innerWidth;
      const nextHeight = window.innerHeight;
      // On touch devices the URL bar resizes the viewport while scrolling; only react to width changes.
      if (width && isSmallScreen() && nextWidth === width) return;
      width = nextWidth;
      height = nextHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
      if (!running) draw(0);
    };

    const draw = (dt) => {
      ctx.clearRect(0, 0, width, height);
      const cx = width / 2;
      const cy = height / 2;
      const extentX = width * 0.8;
      const extentY = height * 0.8;

      // Slow oscillating yaw plus a pointer-driven tilt
      const yaw = (reduced ? 0 : Math.sin(time * 0.00006) * 0.35) + pointer.x * 0.25;
      const pitch = pointer.y * 0.15;
      const cosY = Math.cos(yaw);
      const sinY = Math.sin(yaw);
      const cosX = Math.cos(pitch);
      const sinX = Math.sin(pitch);

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        if (dt > 0) {
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          p.z += p.vz * dt;
          if (p.x > extentX) p.x = -extentX;
          else if (p.x < -extentX) p.x = extentX;
          if (p.y > extentY) p.y = -extentY;
          else if (p.y < -extentY) p.y = extentY;
          if (p.z > DEPTH / 2) p.z = -DEPTH / 2;
          else if (p.z < -DEPTH / 2) p.z = DEPTH / 2;
        }

        const x1 = p.x * cosY + p.z * sinY;
        const z1 = -p.x * sinY + p.z * cosY;
        const y2 = p.y * cosX - z1 * sinX;
        const z2 = p.y * sinX + z1 * cosX;

        const out = projected[i];
        const denominator = CAMERA + z2;
        if (denominator < 300) {
          out.visible = false;
        } else {
          const scale = CAMERA / denominator;
          out.x = cx + x1 * scale;
          out.y = cy + y2 * scale;
          out.scale = scale;
          out.alpha = clamp(0.28 + (scale - 0.6) * 0.55, 0.14, 0.95);
          out.radius = p.radius * scale;
          out.hue = p.hue;
          out.visible = out.x > -20 && out.x < width + 20 && out.y > -20 && out.y < height + 20;
        }
      }

      // Connecting lines, batched into three alpha buckets (one stroke call each)
      const buckets = [[], [], []];
      for (let i = 0; i < projected.length; i += 1) {
        const a = projected[i];
        if (a.visible) {
          for (let j = i + 1; j < projected.length; j += 1) {
            const b = projected[j];
            if (b.visible) {
              const dx = a.x - b.x;
              const dy = a.y - b.y;
              const distance = Math.sqrt(dx * dx + dy * dy);
              if (distance < LINK_DISTANCE) {
                const strength = 1 - distance / LINK_DISTANCE;
                buckets[Math.min(2, Math.floor(strength * 3))].push(a.x, a.y, b.x, b.y);
              }
            }
          }
          if (pointer.active) {
            const dx = a.x - pointer.px;
            const dy = a.y - pointer.py;
            const distance = Math.sqrt(dx * dx + dy * dy);
            if (distance < POINTER_LINK_DISTANCE) {
              const strength = 1 - distance / POINTER_LINK_DISTANCE;
              ctx.strokeStyle = `rgba(${colors.a},${(strength * 0.55).toFixed(3)})`;
              ctx.lineWidth = 1;
              ctx.beginPath();
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(pointer.px, pointer.py);
              ctx.stroke();
            }
          }
        }
      }
      const bucketAlpha = [0.1, 0.2, 0.34];
      ctx.lineWidth = 1;
      for (let level = 0; level < buckets.length; level += 1) {
        const segments = buckets[level];
        if (segments.length > 0) {
          ctx.strokeStyle = `rgba(${colors.line},${bucketAlpha[level]})`;
          ctx.beginPath();
          for (let k = 0; k < segments.length; k += 4) {
            ctx.moveTo(segments[k], segments[k + 1]);
            ctx.lineTo(segments[k + 2], segments[k + 3]);
          }
          ctx.stroke();
        }
      }

      // Particles: soft halo plus a bright core
      for (let i = 0; i < projected.length; i += 1) {
        const dot = projected[i];
        if (dot.visible) {
          const rgb = dot.hue === 'a' ? colors.a : colors.b;
          ctx.fillStyle = `rgba(${rgb},${(dot.alpha * 0.14).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(dot.x, dot.y, dot.radius * 3.2, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = `rgba(${rgb},${dot.alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(dot.x, dot.y, dot.radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const tick = (timestamp) => {
      raf = 0;
      if (!alive || !running) return;
      const minFrame = isSmallScreen() ? 33 : 0; // ~30fps on phones
      if (lastTs && timestamp - lastTs < minFrame) {
        raf = window.requestAnimationFrame(tick);
        return;
      }
      const dt = lastTs ? Math.min((timestamp - lastTs) / 1000, MAX_DT) : 0;
      lastTs = timestamp;
      time += dt * 1000;
      pointer.x += (pointer.targetX - pointer.x) * Math.min(1, dt * 3);
      pointer.y += (pointer.targetY - pointer.y) * Math.min(1, dt * 3);
      draw(dt);
      raf = window.requestAnimationFrame(tick);
    };

    const start = () => {
      if (!alive || running || reduced || document.hidden) return;
      running = true;
      lastTs = 0; // avoids a dt spike after being paused
      raf = window.requestAnimationFrame(tick);
    };

    const stop = () => {
      running = false;
      if (raf) {
        window.cancelAnimationFrame(raf);
        raf = 0;
      }
    };

    const onPointerMove = (event) => {
      pointer.targetX = (event.clientX / width) * 2 - 1;
      pointer.targetY = (event.clientY / height) * 2 - 1;
      pointer.px = event.clientX;
      pointer.py = event.clientY;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
      pointer.targetX = 0;
      pointer.targetY = 0;
    };

    const onVisibility = () => {
      if (document.hidden) stop();
      else start();
    };

    const onMotionChange = (event) => {
      reduced = event.matches;
      if (reduced) {
        stop();
        draw(0);
      } else {
        start();
      }
    };

    // Re-read colors when the theme attribute changes (also redraws a paused/static frame)
    const themeObserver = new MutationObserver(() => {
      colors = readColors();
      if (!running) draw(0);
    });
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    let resizeFrame = 0;
    const onResize = () => {
      if (resizeFrame) return;
      resizeFrame = window.requestAnimationFrame(() => {
        resizeFrame = 0;
        if (alive) resize();
      });
    };

    resize();
    window.addEventListener('resize', onResize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onPointerLeave);
    document.addEventListener('visibilitychange', onVisibility);
    if (motionQuery) {
      if (motionQuery.addEventListener) motionQuery.addEventListener('change', onMotionChange);
      else motionQuery.addListener(onMotionChange);
    }
    if (reduced) draw(0);
    else start();

    return () => {
      alive = false;
      stop();
      if (resizeFrame) window.cancelAnimationFrame(resizeFrame);
      themeObserver.disconnect();
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onPointerMove);
      document.documentElement.removeEventListener('pointerleave', onPointerLeave);
      document.removeEventListener('visibilitychange', onVisibility);
      if (motionQuery) {
        if (motionQuery.removeEventListener) motionQuery.removeEventListener('change', onMotionChange);
        else motionQuery.removeListener(onMotionChange);
      }
    };
  }, []);

  return <canvas ref={canvasRef} className="bg-canvas" aria-hidden="true" />;
};

export default ParticleField;
