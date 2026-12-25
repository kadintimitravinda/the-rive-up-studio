import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from 'motion/react';
import {
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type RefObject,
} from 'react';
import cameraImg from '../../assets/products/camera.png';
import jarImg from '../../assets/products/jar.png';
import juiceImg from '../../assets/products/juice.png';
import perfumeImg from '../../assets/products/perfume.png';
import serumImg from '../../assets/products/serum.png';
import './HeroProductSpread.css';

interface ProductSpec {
  id: string;
  src: string;
  alt: string;
  className: string;
  enterX: number;
  enterY: number;
  enterRotate: number;
  restRotate: number;
  hoverRotate: number;
  delay: number;
  parallaxX: number;
  parallaxY: number;
}

const PRODUCTS: ProductSpec[] = [
  {
    id: 'perfume',
    src: perfumeImg,
    alt: 'AZUR faceted electric-blue and cyan glass perfume bottle — drag to move and tilt',
    className: 'product-slot--perfume',
    enterX: -72,
    enterY: 64,
    enterRotate: -2,
    restRotate: 12,
    hoverRotate: 4,
    delay: 0.44,
    parallaxX: -10,
    parallaxY: -8,
  },
  {
    id: 'juice',
    src: juiceImg,
    alt: 'SOLIS cold-pressed orange juice glass bottle — drag to move and tilt',
    className: 'product-slot--juice',
    enterX: 112,
    enterY: 22,
    enterRotate: 0,
    restRotate: -11,
    hoverRotate: -4,
    delay: 0.28,
    parallaxX: 13,
    parallaxY: 10,
  },
  {
    id: 'serum',
    src: serumImg,
    alt: 'AURA electric-blue and cyan skincare serum dropper bottle — drag to move and tilt',
    className: 'product-slot--serum',
    enterX: 0,
    enterY: 36,
    enterRotate: -4,
    restRotate: -1.5,
    hoverRotate: 0,
    delay: 0.1,
    parallaxX: 7,
    parallaxY: 6,
  },
  {
    id: 'camera',
    src: cameraImg,
    alt: 'Modern matte black mirrorless digital camera — drag to move and tilt',
    className: 'product-slot--camera',
    enterX: -110,
    enterY: 28,
    enterRotate: -2,
    restRotate: 7,
    hoverRotate: 1.5,
    delay: 0.34,
    parallaxX: 17,
    parallaxY: 12,
  },
  {
    id: 'jar',
    src: jarImg,
    alt: 'Premium matte black and orange glass cosmetic cream jar — drag to move and tilt',
    className: 'product-slot--jar',
    enterX: 54,
    enterY: -36,
    enterRotate: 4,
    restRotate: -6,
    hoverRotate: -1,
    delay: 0.52,
    parallaxX: 20,
    parallaxY: 14,
  },
];

const clamp = (val: number, min: number, max: number) => Math.max(min, Math.min(max, val));

interface FloatingItemProps {
  item: ProductSpec;
  mx: MotionValue<number>;
  my: MotionValue<number>;
  reduced: boolean;
  stageRef: RefObject<HTMLDivElement | null>;
  isAnyDragging: boolean;
  onDragStateChange: (id: string | null) => void;
}

function FloatingProduct({
  item,
  mx,
  my,
  reduced,
  stageRef,
  onDragStateChange,
}: FloatingItemProps) {
  const slotRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const [dragging, setDragging] = useState(false);

  // Parallax shifts (frozen automatically for non-dragged objects while one is being dragged)
  const px = useTransform(mx, [-1, 1], [-item.parallaxX, item.parallaxX]);
  const py = useTransform(my, [-1, 1], [-item.parallaxY, item.parallaxY]);

  // Live 60fps drag + 3D tilt + lift MotionValues (zero React re-renders per frame)
  const dragX = useMotionValue(0);
  const dragY = useMotionValue(0);
  const rotX = useMotionValue(0);
  const rotY = useMotionValue(0);
  const dragScale = useMotionValue(1);

  const dragMeta = useRef({
    active: false,
    startClientX: 0,
    startClientY: 0,
    originX: 0,
    originY: 0,
    lastClientX: 0,
    lastClientY: 0,
    lastTime: 0,
    vx: 0,
    vy: 0,
    minDx: -120,
    maxDx: 120,
    minDy: -120,
    maxDy: 120,
  });

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.button > 0 && event.pointerType === 'mouse') return;
    event.preventDefault();
    event.stopPropagation();

    const slot = slotRef.current;
    const stage = stageRef.current;
    if (!slot || !stage) return;

    // Compute dynamic safe drag bounds so objects NEVER cover the hero heading or CTA buttons
    const slotRect = slot.getBoundingClientRect();
    const stageRect = stage.getBoundingClientRect();
    const heroCopy = document.querySelector('.hero-copy');
    const isStacked = window.innerWidth <= 1020;

    const currentX = dragX.get();
    const currentY = dragY.get();
    const baseLeft = slotRect.left - currentX;
    const baseRight = slotRect.right - currentX;
    const baseTop = slotRect.top - currentY;
    const baseBottom = slotRect.bottom - currentY;

    let minLeftAllowed = stageRect.left - 18;
    let minTopAllowed = stageRect.top - 28;
    const maxRightAllowed = Math.min(window.innerWidth - 12, stageRect.right + 44);
    const maxBottomAllowed = Math.min(window.innerHeight - 12, stageRect.bottom + 36);

    if (heroCopy && !isStacked) {
      const copyRect = heroCopy.getBoundingClientRect();
      minLeftAllowed = Math.max(minLeftAllowed, copyRect.right + 20);
    } else if (heroCopy && isStacked) {
      const copyRect = heroCopy.getBoundingClientRect();
      minTopAllowed = Math.max(minTopAllowed, copyRect.bottom + 12);
    }

    const meta = dragMeta.current;
    meta.active = true;
    meta.startClientX = event.clientX;
    meta.startClientY = event.clientY;
    meta.originX = currentX;
    meta.originY = currentY;
    meta.lastClientX = event.clientX;
    meta.lastClientY = event.clientY;
    meta.lastTime = performance.now();
    meta.vx = 0;
    meta.vy = 0;
    meta.minDx = Math.min(0, minLeftAllowed - baseLeft);
    meta.maxDx = Math.max(0, maxRightAllowed - baseRight);
    meta.minDy = Math.min(0, minTopAllowed - baseTop);
    meta.maxDy = Math.max(0, maxBottomAllowed - baseBottom);

    // Stop any running settle spring cleanly
    dragX.stop();
    dragY.stop();
    rotX.stop();
    rotY.stop();
    dragScale.stop();

    animate(dragScale, 1.1, { type: 'spring', stiffness: 320, damping: 22 });
    setDragging(true);
    onDragStateChange(item.id);
    event.currentTarget.setPointerCapture?.(event.pointerId);
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const meta = dragMeta.current;
    if (!meta.active) return;
    event.preventDefault();

    const now = performance.now();
    const dt = Math.max(8, now - meta.lastTime) / 1000;
    const rawDx = meta.originX + (event.clientX - meta.startClientX);
    const rawDy = meta.originY + (event.clientY - meta.startClientY);

    // Smooth clamped follow within safe bounds
    const clampedX = clamp(rawDx, meta.minDx, meta.maxDx);
    const clampedY = clamp(rawDy, meta.minDy, meta.maxDy);

    const instVx = (event.clientX - meta.lastClientX) / dt;
    const instVy = (event.clientY - meta.lastClientY) / dt;
    meta.vx = meta.vx * 0.45 + instVx * 0.55;
    meta.vy = meta.vy * 0.45 + instVy * 0.55;
    meta.lastClientX = event.clientX;
    meta.lastClientY = event.clientY;
    meta.lastTime = now;

    dragX.set(clampedX);
    dragY.set(clampedY);

    // Real 3D tilt driven by drag offset + velocity
    if (!reduced) {
      rotY.set(clamp(clampedX * 0.22 + meta.vx * 0.012, -32, 32));
      rotX.set(clamp(-clampedY * 0.18 - meta.vy * 0.009, -24, 24));
    }
  };

  const handlePointerEnd = (event: ReactPointerEvent<HTMLDivElement>) => {
    const meta = dragMeta.current;
    if (!meta.active) return;
    meta.active = false;
    setDragging(false);
    onDragStateChange(null);
    event.currentTarget.releasePointerCapture?.(event.pointerId);

    const springCfg = { type: 'spring' as const, stiffness: 150, damping: 18, mass: 0.95 };

    // Natural inertial kick clamped inside safe bounds, then smooth spring settle home
    const coastX = clamp(dragX.get() + clamp(meta.vx * 0.09, -68, 68), meta.minDx, meta.maxDx);
    const coastY = clamp(dragY.get() + clamp(meta.vy * 0.09, -56, 56), meta.minDy, meta.maxDy);

    if (reduced) {
      animate(dragX, 0, { duration: 0.25 });
      animate(dragY, 0, { duration: 0.25 });
      animate(dragScale, 1, { duration: 0.2 });
      return;
    }

    animate(dragX, [dragX.get(), coastX, 0], {
      duration: 0.85,
      times: [0, 0.22, 1],
      ease: [0.22, 1, 0.36, 1],
    });
    animate(dragY, [dragY.get(), coastY, 0], {
      duration: 0.85,
      times: [0, 0.22, 1],
      ease: [0.22, 1, 0.36, 1],
    });
    animate(rotX, 0, springCfg);
    animate(rotY, 0, springCfg);
    animate(dragScale, 1, { type: 'spring', stiffness: 260, damping: 20 });
  };

  return (
    <motion.div
      ref={slotRef}
      className={`product-float-slot ${item.className} ${hovered ? 'is-hovered' : ''} ${dragging ? 'is-dragging' : ''}`}
      style={reduced ? undefined : { x: px, y: py }}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
    >
      {/* Card Spread-inspired staggered entrance wrapper */}
      <motion.div
        initial={
          reduced
            ? { opacity: 1, x: 0, y: 0, scale: 1, rotate: item.restRotate }
            : {
                opacity: 0,
                x: item.enterX,
                y: item.enterY,
                scale: item.id === 'serum' ? 0.78 : 0.68,
                rotate: item.enterRotate,
              }
        }
        animate={{
          opacity: 1,
          x: 0,
          y: 0,
          scale: 1,
          rotate: item.restRotate,
        }}
        transition={
          reduced
            ? { duration: 0 }
            : {
                type: 'spring',
                stiffness: 135,
                damping: 20,
                mass: 0.95,
                delay: item.delay,
              }
        }
        whileHover={
          reduced || dragging
            ? undefined
            : {
                y: -12,
                scale: 1.05,
                rotate: item.hoverRotate,
                transition: { type: 'spring', stiffness: 260, damping: 20 },
              }
        }
      >
        {/* Interactive drag + live 3D rotation handle */}
        <motion.div
          className="product-drag-handle"
          style={{
            x: dragX,
            y: dragY,
            rotateX: rotX,
            rotateY: rotY,
            scale: dragScale,
            transformPerspective: 900,
          }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
          onDragStart={(e) => e.preventDefault()}
        >
          <img
            src={item.src}
            alt={item.alt}
            className="product-float-img"
            draggable={false}
          />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export function HeroProductSpread() {
  const stageRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion() ?? false;
  const [activeDragId, setActiveDragId] = useState<string | null>(null);
  const activeDragRef = useRef<string | null>(null);
  activeDragRef.current = activeDragId;

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const mx = useSpring(rawX, { stiffness: 75, damping: 20, mass: 0.5 });
  const my = useSpring(rawY, { stiffness: 75, damping: 20, mass: 0.5 });

  useEffect(() => {
    if (prefersReducedMotion) return;

    const handleMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch' || activeDragRef.current !== null) return;
      const node = stageRef.current;
      if (!node) return;
      const rect = node.getBoundingClientRect();
      const nx = (event.clientX - (rect.left + rect.width / 2)) / (window.innerWidth * 0.5);
      const ny = (event.clientY - (rect.top + rect.height / 2)) / (window.innerHeight * 0.5);
      rawX.set(clamp(nx, -1, 1));
      rawY.set(clamp(ny, -1, 1));
    };

    const handleLeave = () => {
      if (activeDragRef.current !== null) return;
      rawX.set(0);
      rawY.set(0);
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    window.addEventListener('pointerleave', handleLeave);
    return () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerleave', handleLeave);
    };
  }, [prefersReducedMotion, rawX, rawY]);

  return (
    <div
      ref={stageRef}
      className="product-spread-stage"
      aria-label="Interactive floating product showcase — drag any product to move and rotate in 3D"
    >
      {PRODUCTS.map((item) => (
        <FloatingProduct
          key={item.id}
          item={item}
          mx={mx}
          my={my}
          reduced={prefersReducedMotion}
          stageRef={stageRef}
          isAnyDragging={activeDragId !== null}
          onDragStateChange={setActiveDragId}
        />
      ))}
    </div>
  );
}

export default HeroProductSpread;
