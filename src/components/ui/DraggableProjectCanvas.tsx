import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Move,
  X,
} from 'lucide-react';
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import officialLogo from '../../assets/rive-up-logo-crop.jpg';
import {
  CANVAS_PROJECTS,
  CANVAS_WORLD,
  type CanvasProject,
} from '../../data/galleryCanvasData';
import { CreationMockup } from './CreationMockup';
import LineGrid from './LineGrid';
import './DraggableProjectCanvas.css';

interface DraggableProjectCanvasProps {
  onClose: () => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function DraggableProjectCanvas({ onClose }: DraggableProjectCanvasProps) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const worldRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);
  const [dragging, setDragging] = useState(false);
  const [selected, setSelected] = useState<CanvasProject | null>(null);

  // Physics state kept strictly in refs so pan/inertia/3D lens run at 60fps with zero re-renders
  const phys = useRef({
    x: 0,
    y: 0,
    targetX: 0,
    targetY: 0,
    vx: 0,
    vy: 0,
    isDragging: false,
    startX: 0,
    startY: 0,
    originX: 0,
    originY: 0,
    lastX: 0,
    lastY: 0,
    lastTime: 0,
    dragDist: 0,
    minX: -1000,
    maxX: 100,
    minY: -700,
    maxY: 100,
  });

  const computeBounds = useCallback(() => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const padX = Math.max(80, vw * 0.08);
    const padY = Math.max(96, vh * 0.1);
    const p = phys.current;

    if (CANVAS_WORLD.width <= vw) {
      const cx = (vw - CANVAS_WORLD.width) / 2;
      p.minX = cx;
      p.maxX = cx;
    } else {
      p.minX = vw - CANVAS_WORLD.width - padX;
      p.maxX = padX;
    }

    if (CANVAS_WORLD.height <= vh) {
      const cy = (vh - CANVAS_WORLD.height) / 2;
      p.minY = cy;
      p.maxY = cy;
    } else {
      p.minY = vh - CANVAS_WORLD.height - padY;
      p.maxY = padY;
    }
  }, []);

  // Lock scroll & center initial view ONCE on mount onto the focal cluster
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    computeBounds();
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const focusX = 990;
    const focusY = 610;
    const p = phys.current;
    p.vx = 0;
    p.vy = 0;
    p.isDragging = false;
    p.x = Math.max(p.minX, Math.min(p.maxX, vw / 2 - focusX));
    p.y = Math.max(p.minY, Math.min(p.maxY, vh / 2 - focusY));
    p.targetX = p.x;
    p.targetY = p.y;

    const handleResize = () => computeBounds();
    window.addEventListener('resize', handleResize);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('resize', handleResize);
    };
  }, [computeBounds]);

  // Escape closes detail lightbox first, otherwise exits the canvas
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (selected) {
          setSelected(null);
        } else {
          onClose();
        }
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose, selected]);

  // 60fps Canvas Translation + Signature 3D Barrel/Center-Lens Perspective
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let last = performance.now();

    const frame = (now: number) => {
      rafId = window.requestAnimationFrame(frame);
      const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
      last = now;

      const p = phys.current;
      const vw = window.innerWidth;
      const vh = window.innerHeight;

      if (!p.isDragging) {
        // Apply inertial glide + exponential damping
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        const friction = Math.pow(0.91, dt * 60);
        p.vx *= friction;
        p.vy *= friction;

        // Smooth elastic pull back inside canvas boundaries
        if (p.x < p.minX) {
          p.x += (p.minX - p.x) * Math.min(1, dt * 8);
          p.vx *= 0.72;
        } else if (p.x > p.maxX) {
          p.x += (p.maxX - p.x) * Math.min(1, dt * 8);
          p.vx *= 0.72;
        }

        if (p.y < p.minY) {
          p.y += (p.minY - p.y) * Math.min(1, dt * 8);
          p.vy *= 0.72;
        } else if (p.y > p.maxY) {
          p.y += (p.maxY - p.y) * Math.min(1, dt * 8);
          p.vy *= 0.72;
        }
      }

      if (worldRef.current) {
        worldRef.current.style.transform = `translate3d(${p.x.toFixed(2)}px, ${p.y.toFixed(2)}px, 0)`;
      }

      // Compute gentle CodeDale-style 3D tilt, scale & depth relative to viewport center
      const halfW = Math.max(1, vw * 0.5);
      const halfH = Math.max(1, vh * 0.5);

      for (let i = 0; i < CANVAS_PROJECTS.length; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;
        const proj = CANVAS_PROJECTS[i];

        const cx = p.x + proj.x + proj.w * 0.5;
        const cy = p.y + proj.y + proj.h * 0.5;
        const nx = Math.max(-1.6, Math.min(1.6, (cx - halfW) / halfW));
        const ny = Math.max(-1.6, Math.min(1.6, (cy - halfH) / halfH));
        const dist = Math.sqrt(nx * nx + ny * ny);

        if (reduced) {
          el.style.transform = `rotate(${proj.tilt}deg)`;
          el.style.opacity = '1';
        } else {
          const rotY = -nx * 8.5;
          const rotX = ny * 5.2;
          const scale = Math.max(0.86, 1.02 - dist * 0.1);
          const opacity = Math.max(0.56, 1.04 - dist * 0.24);
          el.style.transform = `perspective(1100px) rotateY(${rotY.toFixed(2)}deg) rotateX(${rotX.toFixed(2)}deg) rotateZ(${proj.tilt}deg) scale(${scale.toFixed(3)})`;
          el.style.opacity = opacity.toFixed(3);
        }
      }
    };

    rafId = window.requestAnimationFrame(frame);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  // Mouse wheel / trackpad 2D scrolling pans the entire canvas smoothly
  useEffect(() => {
    const vp = viewportRef.current;
    if (!vp) return;

    const handleWheel = (e: WheelEvent) => {
      if (selected) return;
      e.preventDefault();
      const p = phys.current;
      // Add smooth velocity impulse instead of jarring jump
      p.vx -= e.deltaX * 2.4;
      p.vy -= e.deltaY * 2.4;
      p.x = Math.max(p.minX - 90, Math.min(p.maxX + 90, p.x - e.deltaX * 0.55));
      p.y = Math.max(p.minY - 90, Math.min(p.maxY + 90, p.y - e.deltaY * 0.55));
    };

    vp.addEventListener('wheel', handleWheel, { passive: false });
    return () => vp.removeEventListener('wheel', handleWheel);
  }, [selected]);

  const handlePointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (selected) return;
    if (e.button > 0 && e.pointerType === 'mouse') return;

    const p = phys.current;
    p.isDragging = true;
    p.startX = e.clientX;
    p.startY = e.clientY;
    p.originX = p.x;
    p.originY = p.y;
    p.lastX = e.clientX;
    p.lastY = e.clientY;
    p.lastTime = performance.now();
    p.vx = 0;
    p.vy = 0;
    p.dragDist = 0;
    setDragging(true);
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const p = phys.current;
    if (!p.isDragging) return;

    const now = performance.now();
    const dt = Math.max(8, now - p.lastTime) / 1000;
    const dx = e.clientX - p.startX;
    const dy = e.clientY - p.startY;
    p.dragDist = Math.hypot(dx, dy);

    // Gentle rubber-band resistance beyond bounds
    const rawX = p.originX + dx;
    const rawY = p.originY + dy;
    const resist = (val: number, min: number, max: number) => {
      if (val < min) return min + (val - min) * 0.35;
      if (val > max) return max + (val - max) * 0.35;
      return val;
    };

    p.x = resist(rawX, p.minX, p.maxX);
    p.y = resist(rawY, p.minY, p.maxY);

    const ivx = (e.clientX - p.lastX) / dt;
    const ivy = (e.clientY - p.lastY) / dt;
    p.vx = Math.max(-1600, Math.min(1600, p.vx * 0.4 + ivx * 0.6));
    p.vy = Math.max(-1600, Math.min(1600, p.vy * 0.4 + ivy * 0.6));
    p.lastX = e.clientX;
    p.lastY = e.clientY;
    p.lastTime = now;
  };

  const handlePointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    const p = phys.current;
    if (!p.isDragging) return;
    p.isDragging = false;
    setDragging(false);
    e.currentTarget.releasePointerCapture?.(e.pointerId);
  };

  const handleCardClick = (project: CanvasProject) => {
    // Only open detail viewer on genuine click/tap (not end of drag)
    if (phys.current.dragDist > 7) return;
    setSelected(project);
  };

  const selectedIdx = selected
    ? CANVAS_PROJECTS.findIndex((c) => c.id === selected.id)
    : -1;

  const goPrev = () => {
    if (selectedIdx === -1) return;
    setSelected(
      CANVAS_PROJECTS[(selectedIdx - 1 + CANVAS_PROJECTS.length) % CANVAS_PROJECTS.length]
    );
  };

  const goNext = () => {
    if (selectedIdx === -1) return;
    setSelected(CANVAS_PROJECTS[(selectedIdx + 1) % CANVAS_PROJECTS.length]);
  };

  return (
    <motion.div
      className="dpc-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Interactive draggable projects gallery"
      initial={{ opacity: 0, scale: 0.985 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.985 }}
      transition={{ duration: 0.42, ease: EASE }}
    >
      {/* Existing fine-line interactive architectural grid across entire canvas */}
      <div className="dpc-grid-bg" aria-hidden="true">
        <LineGrid
          cellSize={40}
          lineColor="#1A1A18"
          baseOpacity={0.072}
          activeOpacity={0.14}
          radius={185}
          strength={11.5}
          waveAmplitude={1.15}
        />
      </div>

      {/* Fixed top-left Back to Main Page button (outside draggable canvas) */}
      <button
        type="button"
        className="dpc-home-btn"
        onClick={onClose}
        aria-label="Back to Main Page"
      >
        <span className="dpc-home-btn-icon" aria-hidden="true">
          <ArrowLeft size={14} strokeWidth={2.3} />
        </span>
        <span>Back to Main Page</span>
      </button>

      {/* Floating top centered brand pill */}
      <div className="dpc-top-pill" aria-hidden="true">
        <div className="dpc-brand-mini">
          <img
            src={officialLogo}
            alt="The Rive Up Studio"
            className="dpc-mini-logo"
            draggable={false}
          />
          <span className="dpc-mini-text">
            <b>Creative</b> <em>Minds</em>
          </span>
        </div>
      </div>

      {/* Full-screen draggable spatial world */}
      <div
        ref={viewportRef}
        className={`dpc-viewport ${dragging ? 'is-dragging' : ''}`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onDragStart={(e) => e.preventDefault()}
      >
        <div
          ref={worldRef}
          className="dpc-world"
          style={{
            width: CANVAS_WORLD.width,
            height: CANVAS_WORLD.height,
          }}
        >
          {CANVAS_PROJECTS.map((project, idx) => (
            <div
              key={project.id}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              className={`dpc-card dpc-card--${project.tone}`}
              style={
                {
                  left: project.x,
                  top: project.y,
                  width: project.w,
                  '--dpc-accent': project.accent,
                } as CSSProperties
              }
              onClick={() => handleCardClick(project)}
              role="button"
              tabIndex={0}
              aria-label={`${project.index} ${project.title} — ${project.category}`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelected(project);
                }
              }}
            >
              <div
                className="dpc-card-media"
                style={{
                  height: project.h,
                  background: project.stageBg ?? '#ecebe7',
                }}
              >
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.alt}
                    className="dpc-card-img"
                    style={
                      project.imageZoom
                        ? ({ '--dpc-zoom': project.imageZoom } as CSSProperties)
                        : undefined
                    }
                    draggable={false}
                  />
                ) : project.mockupId ? (
                  <CreationMockup id={project.mockupId} />
                ) : null}

                <span className="dpc-num-pill">
                  <i style={{ backgroundColor: project.accent }} />
                  {project.index}
                </span>
              </div>

              <div className="dpc-card-meta">
                <div>
                  <h3 className="dpc-card-title">{project.title}</h3>
                  <p className="dpc-card-cat">{project.category}</p>
                </div>
                <span className="dpc-card-arrow" aria-hidden="true">
                  <ArrowUpRight size={15} strokeWidth={2.2} />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom centered hint pill */}
      <div className="dpc-hint-pill" aria-hidden="true">
        <Move size={14} strokeWidth={2} />
        <span>Scroll / Drag to explore</span>
      </div>

      {/* Project detail preview lightbox on click */}
      <AnimatePresence>
        {selected && (
          <motion.div
            className="dpc-detail-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            onClick={() => setSelected(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="dpc-detail-title"
          >
            <motion.div
              key={selected.id}
              className="dpc-detail-card"
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.97 }}
              transition={{ duration: 0.36, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="dpc-detail-top">
                <span className="dpc-detail-meta">
                  <i style={{ backgroundColor: selected.accent }} />
                  <span>{selected.index}</span>
                  <span>·</span>
                  <span>{selected.group}</span>
                </span>
                <button
                  type="button"
                  className="dpc-detail-close"
                  onClick={() => setSelected(null)}
                  aria-label="Close project preview"
                >
                  <X size={17} strokeWidth={2} />
                </button>
              </div>

              <div
                className="dpc-detail-media"
                style={{ background: selected.stageBg ?? '#ecebe7' }}
              >
                {selected.image ? (
                  <img
                    src={selected.image}
                    alt={selected.alt}
                    className="dpc-detail-img"
                    style={
                      selected.imageZoom
                        ? ({ transform: `scale(${Math.min(selected.imageZoom, 1.18)})` })
                        : undefined
                    }
                    draggable={false}
                  />
                ) : selected.mockupId ? (
                  <CreationMockup id={selected.mockupId} variant="detail" />
                ) : null}
              </div>

              <div className="dpc-detail-body">
                <div>
                  <h2 id="dpc-detail-title" className="dpc-detail-title">
                    {selected.title}
                  </h2>
                  <p className="dpc-detail-summary">{selected.summary}</p>
                </div>

                <a
                  href="#contact"
                  className="pill-action pill-action--dark"
                  onClick={() => {
                    setSelected(null);
                    onClose();
                  }}
                >
                  <span>Start a Project</span>
                  <span className="pill-action-icon" aria-hidden="true">
                    <ArrowUpRight size={15} strokeWidth={2.2} />
                  </span>
                </a>
              </div>

              <div className="dpc-detail-nav">
                <button type="button" className="dpc-nav-btn" onClick={goPrev}>
                  <ArrowLeft size={15} strokeWidth={2} />
                  <span>Previous</span>
                </button>
                <button type="button" className="dpc-nav-btn" onClick={goNext}>
                  <span>Next</span>
                  <ArrowRight size={15} strokeWidth={2} />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default DraggableProjectCanvas;
