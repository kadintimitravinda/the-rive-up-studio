import { useEffect, useRef, useState, type CSSProperties } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import './SpinViewer.css';

export interface SpinViewerProps {
  /** URL or imported asset path to a valid .glb / .gltf 3D model */
  modelSrc: string;
  /** Accessible label describing the 3D object */
  ariaLabel?: string;
  /** Slow automatic turntable rotation speed (radians / second) */
  autoRotateSpeed?: number;
  /** Delay in ms before auto-rotation smoothly resumes after user drag */
  resumeDelay?: number;
  /** Vertical lighting exposure multiplier */
  exposure?: number;
  className?: string;
  style?: CSSProperties;
}

/** Creates a crisp, soft radial contact-shadow texture with zero external image requests */
function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      size * 0.06,
      size / 2,
      size / 2,
      size * 0.48
    );
    grad.addColorStop(0, 'rgba(0, 0, 0, 0.52)');
    grad.addColorStop(0.45, 'rgba(0, 0, 0, 0.22)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

export function SpinViewer({
  modelSrc,
  ariaLabel = 'Interactive 3D brand sculpture',
  autoRotateSpeed = 0.28,
  resumeDelay = 2200,
  exposure = 1.08,
  className = '',
  style,
}: SpinViewerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = useState(false);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setFallback(true);
      return;
    }

    const prefersReducedMotion =
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = exposure;
    renderer.domElement.className = 'spin-viewer-canvas';
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    // Realistic studio softbox reflections via RoomEnvironment
    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmrem.dispose();

    // Camera framed comfortably for the rounded 4:4.2 pedestal card
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    camera.position.set(0, 0.12, 6.2);

    // Calibrated studio three-point lighting
    const ambient = new THREE.HemisphereLight('#f5f7ff', '#16171d', 0.9);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight('#fffbf2', 2.2);
    keyLight.position.set(4.5, 6.0, 5.5);
    scene.add(keyLight);

    const rimCool = new THREE.DirectionalLight('#08b9e9', 1.15);
    rimCool.position.set(-5.0, 3.0, -3.5);
    scene.add(rimCool);

    const rimWarm = new THREE.DirectionalLight('#ffb20a', 0.85);
    rimWarm.position.set(4.0, -2.5, -2.5);
    scene.add(rimWarm);

    // Turntable pivot
    const turntable = new THREE.Group();
    scene.add(turntable);

    // Soft contact shadow directly beneath the sculpture
    const shadowTex = createContactShadowTexture();
    const shadowGeo = new THREE.PlaneGeometry(3.2, 2.0);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.72,
    });
    const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -1.62;
    scene.add(shadowPlane);

    // Subtle rotation & inertia physics state
    const heroYaw = -0.34;
    const heroPitch = 0.08;
    const state = {
      yaw: prefersReducedMotion ? heroYaw : heroYaw - 1.15,
      pitch: heroPitch,
      velYaw: 0,
      velPitch: 0,
      introProgress: prefersReducedMotion ? 1 : 0,
      autoBlend: prefersReducedMotion ? 0 : 1,
      isDragging: false,
      lastX: 0,
      lastY: 0,
      lastInteraction: -Infinity,
      modelReady: false,
      visible: true,
    };

    const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

    const loader = new GLTFLoader();
    let disposed = false;

    loader.load(
      modelSrc,
      (gltf) => {
        if (disposed) return;
        const root = gltf.scene;

        // Normalize bounding size cleanly to fit turntable height ~2.75 units
        const box = new THREE.Box3().setFromObject(root);
        const size = box.getSize(new THREE.Vector3());
        const maxDim = Math.max(size.x, size.y, size.z) || 1;
        const targetScale = 2.75 / maxDim;
        root.scale.setScalar(targetScale);

        const centeredBox = new THREE.Box3().setFromObject(root);
        const center = centeredBox.getCenter(new THREE.Vector3());
        root.position.sub(center);

        // Position shadow cleanly right beneath scaled sculpture base
        const finalBox = new THREE.Box3().setFromObject(root);
        shadowPlane.position.y = finalBox.min.y - 0.16;

        turntable.add(root);
        state.modelReady = true;
      },
      undefined,
      () => {
        if (!disposed) setFallback(true);
      }
    );

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const width = Math.max(1, Math.round(rect.width));
      const height = Math.max(1, Math.round(rect.height));
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);
    resize();

    const visibilityObserver = new IntersectionObserver(([entry]) => {
      state.visible = entry.isIntersecting;
    });
    visibilityObserver.observe(container);

    // Drag & inertia handlers
    const onPointerDown = (event: PointerEvent) => {
      if (event.button > 0 && event.pointerType === 'mouse') return;
      state.isDragging = true;
      state.lastX = event.clientX;
      state.lastY = event.clientY;
      state.velYaw = 0;
      state.velPitch = 0;
      state.lastInteraction = performance.now();
      setDragging(true);
      container.setPointerCapture?.(event.pointerId);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (!state.isDragging) return;
      const dx = event.clientX - state.lastX;
      const dy = event.clientY - state.lastY;
      state.lastX = event.clientX;
      state.lastY = event.clientY;

      const sensitivity = 0.0082;
      const dYaw = dx * sensitivity;
      const dPitch = dy * sensitivity * 0.55;

      state.yaw += dYaw;
      state.pitch = Math.max(-0.28, Math.min(0.32, state.pitch + dPitch));
      state.velYaw = dYaw * 60;
      state.velPitch = dPitch * 60;
      state.lastInteraction = performance.now();
    };

    const onPointerUp = (event: PointerEvent) => {
      if (!state.isDragging) return;
      state.isDragging = false;
      state.lastInteraction = performance.now();
      setDragging(false);
      container.releasePointerCapture?.(event.pointerId);
    };

    container.addEventListener('pointerdown', onPointerDown);
    container.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);

    let raf = 0;
    let lastTime = performance.now();

    const animate = (now: number) => {
      raf = requestAnimationFrame(animate);
      if (!state.visible) {
        lastTime = now;
        return;
      }

      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (state.modelReady) {
        // Smooth intro scale-in and initial turn settle
        if (state.introProgress < 1) {
          state.introProgress = Math.min(1, state.introProgress + dt / 1.1);
          const eased = easeOutCubic(state.introProgress);
          turntable.scale.setScalar(0.76 + 0.24 * eased);
          shadowMat.opacity = 0.2 + 0.52 * eased;
          if (!state.isDragging) {
            state.yaw = heroYaw - 1.15 * (1 - eased);
          }
        } else {
          turntable.scale.setScalar(1);
        }

        // Inertial coast after drag release
        if (!state.isDragging) {
          const idleMs = now - state.lastInteraction;
          const shouldResume = !prefersReducedMotion && idleMs > resumeDelay;
          const targetAuto = shouldResume ? 1 : 0;
          state.autoBlend += (targetAuto - state.autoBlend) * Math.min(1, dt * 2.2);

          // Apply momentum damping
          const damping = Math.exp(-dt * 4.4);
          state.yaw += state.velYaw * dt;
          state.pitch = Math.max(
            -0.28,
            Math.min(0.32, state.pitch + state.velPitch * dt)
          );
          state.velYaw *= damping;
          state.velPitch *= damping;

          // Smoothly resume autoplay turntable spin
          if (state.introProgress >= 1) {
            state.yaw += autoRotateSpeed * state.autoBlend * dt;
            // Gently level pitch back toward natural gallery angle while auto-spinning
            state.pitch += (heroPitch - state.pitch) * Math.min(1, dt * 0.9) * state.autoBlend;
          }
        } else {
          state.autoBlend = 0;
        }

        // Subtle gallery float synced calmly with rotation
        const floatY = prefersReducedMotion ? 0 : Math.sin(now * 0.0011) * 0.055;
        turntable.position.y = floatY;
        turntable.rotation.y = state.yaw;
        turntable.rotation.x = state.pitch;
        shadowPlane.scale.setScalar(1 - floatY * 0.45);
      }

      renderer.render(scene, camera);
    };

    raf = requestAnimationFrame(animate);

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      container.removeEventListener('pointerdown', onPointerDown);
      container.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
      shadowGeo.dispose();
      shadowMat.dispose();
      shadowTex.dispose();
      envTarget.dispose();
      renderer.dispose();
    };
  }, [modelSrc, autoRotateSpeed, resumeDelay, exposure]);

  return (
    <div
      ref={containerRef}
      className={`spin-viewer ${dragging ? 'is-dragging' : ''} ${className}`.trim()}
      style={style}
      role="img"
      aria-label={ariaLabel}
    >
      {fallback && (
        <div className="spin-viewer-fallback">3D preview unavailable in this browser</div>
      )}
    </div>
  );
}

export default SpinViewer;
