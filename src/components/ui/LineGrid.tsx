import { useEffect, useRef } from 'react';
import './LineGrid.css';

export interface LineGridProps {
  /** Base square cell size in CSS px on desktop (default 40px) */
  cellSize?: number;
  /** Subtle light-grey stroke color (hex) */
  lineColor?: string;
  /** Base opacity of resting hairline grid */
  baseOpacity?: number;
  /** Slightly stronger opacity right under the cursor lens */
  activeOpacity?: number;
  /** Pointer magnetic influence radius in CSS px */
  radius?: number;
  /** Maximum magnetic displacement in CSS px */
  strength?: number;
  /** Ambient slow wave amplitude in CSS px */
  waveAmplitude?: number;
  className?: string;
}

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.trim().replace('#', '');
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean;
  if (!/^[0-9a-f]{6}$/i.test(full)) return [8, 8, 8];
  return [
    parseInt(full.slice(0, 2), 16),
    parseInt(full.slice(2, 4), 16),
    parseInt(full.slice(4, 6), 16),
  ];
}

function getResponsiveCellSize(width: number, desktopSize: number): number {
  if (width < 560) return Math.max(28, Math.round(desktopSize * 0.72));
  if (width < 960) return Math.max(34, Math.round(desktopSize * 0.86));
  return desktopSize;
}

/**
 * Interactive fine-line architectural square grid with subtle magnetic cursor
 * distortion, smooth spring return, and slow ambient wave motion.
 */
export function LineGrid({
  cellSize = 40,
  lineColor = '#1A1A18',
  baseOpacity = 0.068,
  activeOpacity = 0.13,
  radius = 185,
  strength = 11.5,
  waveAmplitude = 1.15,
  className = '',
}: LineGridProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const [cr, cg, cb] = hexToRgb(lineColor);
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let step = cellSize;
    let segLen = 20;
    let isVisible = true;
    let rafId = 0;

    // Smoothed pointer state in local container coordinates
    const pointer = {
      active: false,
      targetX: -9999,
      targetY: -9999,
      x: -9999,
      y: -9999,
      vx: 0,
      vy: 0,
      presence: 0, // 0..1 smooth fade in/out when cursor enters/leaves section
    };

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(1, Math.round(rect.width));
      height = Math.max(1, Math.round(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      step = getResponsiveCellSize(width, cellSize);
      segLen = width < 640 ? 22 : 18;
    };

    resize();

    // Pointer listeners on window so content above the background never blocks interaction
    const updatePointer = (clientX: number, clientY: number) => {
      const rect = container.getBoundingClientRect();
      const inside =
        clientX >= rect.left - 40 &&
        clientX <= rect.right + 40 &&
        clientY >= rect.top - 40 &&
        clientY <= rect.bottom + 40;

      if (inside) {
        const lx = clientX - rect.left;
        const ly = clientY - rect.top;
        if (!pointer.active) {
          pointer.x = lx;
          pointer.y = ly;
        }
        pointer.targetX = lx;
        pointer.targetY = ly;
        pointer.active = true;
      } else {
        pointer.active = false;
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      updatePointer(e.clientX, e.clientY);
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length === 0) return;
      updatePointer(e.touches[0].clientX, e.touches[0].clientY);
    };

    const handleTouchEnd = () => {
      pointer.active = false;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerleave', handlePointerLeave, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('touchend', handleTouchEnd, { passive: true });
    window.addEventListener('touchcancel', handleTouchEnd, { passive: true });

    const resizeObserver = new ResizeObserver(() => {
      resize();
      if (reducedMotion) draw(0);
    });
    resizeObserver.observe(container);

    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries.some((entry) => entry.isIntersecting);
      },
      { threshold: 0.01 }
    );
    visibilityObserver.observe(container);

    const inv2SigmaSq = 1 / (2 * (radius * 0.56) * (radius * 0.56));
    const margin = step;

    const displace = (bx: number, by: number, t: number): [number, number] => {
      let dx = 0;
      let dy = 0;

      // 1. Slow, sophisticated continuous ambient wave
      if (!reducedMotion && waveAmplitude > 0) {
        const wave = Math.sin(bx * 0.0085 + by * 0.005 + t * 0.58);
        const waveCross = Math.cos(by * 0.0078 - bx * 0.0042 + t * 0.44);
        dx += wave * waveAmplitude;
        dy += waveCross * waveAmplitude;
      }

      // 2. Gentle magnetic distortion around cursor with smooth spring presence
      if (!reducedMotion && pointer.presence > 0.002) {
        const rx = bx - pointer.x;
        const ry = by - pointer.y;
        const distSq = rx * rx + ry * ry;
        if (distSq < radius * radius * 2.2) {
          const falloff = Math.exp(-distSq * inv2SigmaSq) * pointer.presence;
          const dist = Math.sqrt(distSq) + 0.001;

          // Subtle outward bow + soft magnetic follow along cursor velocity
          const radialMag = strength * falloff * Math.sin(Math.min(dist / radius, 1) * Math.PI);
          dx += (rx / dist) * radialMag * 0.62 + pointer.vx * falloff * 0.14;
          dy += (ry / dist) * radialMag * 0.62 + pointer.vy * falloff * 0.14;
        }
      }

      return [bx + dx, by + dy];
    };

    const drawStaticCrisp = () => {
      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
      ctx.strokeStyle = `rgba(${cr}, ${cg}, ${cb}, ${baseOpacity})`;
      ctx.lineWidth = 1 / Math.min(dpr, 1.5);
      ctx.beginPath();

      for (let x = step; x < width; x += step) {
        const sx = Math.round(x) + 0.5;
        ctx.moveTo(sx, 0);
        ctx.lineTo(sx, height);
      }
      for (let y = step; y < height; y += step) {
        const sy = Math.round(y) + 0.5;
        ctx.moveTo(0, sy);
        ctx.lineTo(width, sy);
      }
      ctx.stroke();
      ctx.restore();
    };

    const draw = (timeSec: number) => {
      if (reducedMotion) {
        drawStaticCrisp();
        return;
      }

      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const cols = Math.ceil((width + margin) / step);
      const rows = Math.ceil((height + margin) / step);
      const lineWidth = Math.min(0.95, 1 / Math.max(1, dpr * 0.72));

      // Draw full delicate base square grid
      ctx.strokeStyle = `rgba(${cr}, ${cg}, ${cb}, ${baseOpacity})`;
      ctx.lineWidth = lineWidth;
      ctx.beginPath();

      // Vertical lines
      for (let c = 0; c <= cols; c++) {
        const bx = c * step;
        if (bx <= 0 || bx >= width) continue;
        let first = true;
        for (let y = -margin * 0.5; y <= height + margin * 0.5; y += segLen) {
          const [px, py] = displace(bx, y, timeSec);
          if (first) {
            ctx.moveTo(px, py);
            first = false;
          } else {
            ctx.lineTo(px, py);
          }
        }
      }

      // Horizontal lines
      for (let r = 0; r <= rows; r++) {
        const by = r * step;
        if (by <= 0 || by >= height) continue;
        let first = true;
        for (let x = -margin * 0.5; x <= width + margin * 0.5; x += segLen) {
          const [px, py] = displace(x, by, timeSec);
          if (first) {
            ctx.moveTo(px, py);
            first = false;
          } else {
            ctx.lineTo(px, py);
          }
        }
      }

      ctx.stroke();

      // Subtle monochrome highlight pass only right inside the cursor lens
      if (pointer.presence > 0.015) {
        const lensR = radius * 0.92;
        const extraAlpha = (activeOpacity - baseOpacity) * pointer.presence;
        const grad = ctx.createRadialGradient(
          pointer.x,
          pointer.y,
          0,
          pointer.x,
          pointer.y,
          lensR
        );
        grad.addColorStop(0, `rgba(${cr}, ${cg}, ${cb}, ${extraAlpha})`);
        grad.addColorStop(0.55, `rgba(${cr}, ${cg}, ${cb}, ${extraAlpha * 0.42})`);
        grad.addColorStop(1, `rgba(${cr}, ${cg}, ${cb}, 0)`);

        ctx.strokeStyle = grad;
        ctx.lineWidth = lineWidth * 1.15;
        ctx.beginPath();

        const minC = Math.max(1, Math.floor((pointer.x - lensR) / step));
        const maxC = Math.min(cols, Math.ceil((pointer.x + lensR) / step));
        const minR = Math.max(1, Math.floor((pointer.y - lensR) / step));
        const maxR = Math.min(rows, Math.ceil((pointer.y + lensR) / step));
        const yStart = Math.max(0, pointer.y - lensR);
        const yEnd = Math.min(height, pointer.y + lensR);
        const xStart = Math.max(0, pointer.x - lensR);
        const xEnd = Math.min(width, pointer.x + lensR);

        for (let c = minC; c <= maxC; c++) {
          const bx = c * step;
          if (bx >= width) continue;
          let first = true;
          for (let y = yStart; y <= yEnd + segLen; y += segLen) {
            const [px, py] = displace(bx, y, timeSec);
            if (first) {
              ctx.moveTo(px, py);
              first = false;
            } else {
              ctx.lineTo(px, py);
            }
          }
        }

        for (let r = minR; r <= maxR; r++) {
          const by = r * step;
          if (by >= height) continue;
          let first = true;
          for (let x = xStart; x <= xEnd + segLen; x += segLen) {
            const [px, py] = displace(x, by, timeSec);
            if (first) {
              ctx.moveTo(px, py);
              first = false;
            } else {
              ctx.lineTo(px, py);
            }
          }
        }

        ctx.stroke();
      }

      ctx.restore();
    };

    if (reducedMotion) {
      drawStaticCrisp();
      return () => {
        window.removeEventListener('pointermove', handlePointerMove);
        window.removeEventListener('pointerleave', handlePointerLeave);
        window.removeEventListener('touchmove', handleTouchMove);
        window.removeEventListener('touchend', handleTouchEnd);
        window.removeEventListener('touchcancel', handleTouchEnd);
        resizeObserver.disconnect();
        visibilityObserver.disconnect();
      };
    }

    let lastTime = performance.now();
    const tick = (now: number) => {
      rafId = window.requestAnimationFrame(tick);
      if (!isVisible) return;

      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      // Smooth exponential follow for cursor position & fade-in/out presence
      const followEase = 1 - Math.exp(-dt * 11);
      const prevX = pointer.x;
      const prevY = pointer.y;
      pointer.x += (pointer.targetX - pointer.x) * followEase;
      pointer.y += (pointer.targetY - pointer.y) * followEase;

      const rawVx = (pointer.x - prevX) / dt;
      const rawVy = (pointer.y - prevY) / dt;
      const clampedVx = Math.max(-240, Math.min(240, rawVx * 0.25));
      const clampedVy = Math.max(-240, Math.min(240, rawVy * 0.25));
      pointer.vx += (clampedVx - pointer.vx) * (1 - Math.exp(-dt * 9));
      pointer.vy += (clampedVy - pointer.vy) * (1 - Math.exp(-dt * 9));

      const targetPresence = pointer.active ? 1 : 0;
      const presenceSpeed = pointer.active ? 7.5 : 3.2;
      pointer.presence += (targetPresence - pointer.presence) * (1 - Math.exp(-dt * presenceSpeed));

      draw(now / 1000);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerleave', handlePointerLeave);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
      window.removeEventListener('touchcancel', handleTouchEnd);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
    };
  }, [activeOpacity, baseOpacity, cellSize, lineColor, radius, strength, waveAmplitude]);

  return (
    <div ref={containerRef} className={`line-grid ${className}`.trim()} aria-hidden="true">
      <canvas ref={canvasRef} className="line-grid__canvas" />
    </div>
  );
}

export default LineGrid;
