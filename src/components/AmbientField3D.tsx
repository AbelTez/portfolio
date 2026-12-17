import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * A bold star sprite: a hot core plus four diffraction spikes, the way a bright
 * star reads through a lens. Far more assertive than a soft round blob.
 */
function createStarSpriteTexture(): THREE.CanvasTexture | null {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const c = size / 2;
  ctx.globalCompositeOperation = 'lighter';

  // Outer halo
  const halo = ctx.createRadialGradient(c, c, 0, c, c, c);
  halo.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
  halo.addColorStop(0.14, 'rgba(226, 240, 255, 0.55)');
  halo.addColorStop(0.42, 'rgba(147, 197, 253, 0.16)');
  halo.addColorStop(1, 'rgba(147, 197, 253, 0)');
  ctx.fillStyle = halo;
  ctx.fillRect(0, 0, size, size);

  // Four-point diffraction spikes
  const drawSpike = (rotation: number, length: number, width: number) => {
    ctx.save();
    ctx.translate(c, c);
    ctx.rotate(rotation);
    const spike = ctx.createLinearGradient(-length, 0, length, 0);
    spike.addColorStop(0, 'rgba(191, 219, 254, 0)');
    spike.addColorStop(0.5, 'rgba(255, 255, 255, 0.9)');
    spike.addColorStop(1, 'rgba(191, 219, 254, 0)');
    ctx.fillStyle = spike;
    ctx.beginPath();
    ctx.moveTo(-length, 0);
    ctx.lineTo(0, -width);
    ctx.lineTo(length, 0);
    ctx.lineTo(0, width);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  };

  drawSpike(0, c * 0.96, c * 0.055);
  drawSpike(Math.PI / 2, c * 0.96, c * 0.055);
  drawSpike(Math.PI / 4, c * 0.46, c * 0.03);
  drawSpike(-Math.PI / 4, c * 0.46, c * 0.03);

  // Hot core on top
  const core = ctx.createRadialGradient(c, c, 0, c, c, c * 0.14);
  core.addColorStop(0, 'rgba(255, 255, 255, 1)');
  core.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = core;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

/**
 * Full-viewport starfield: three depth layers of bold, drifting, twinkling
 * stars behind the whole page.
 */
export function AmbientField3D() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile =
      window.matchMedia && window.matchMedia('(max-width: 767px)').matches;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: !isMobile,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(52, width / height, 0.1, 100);
    camera.position.set(0, 0, 14);

    const spriteTex = createStarSpriteTexture();

    const makeLayer = (
      count: number,
      size: number,
      opacity: number,
      zRange: number,
    ) => {
      const pos = new Float32Array(count * 3);
      const col = new Float32Array(count * 3);
      const vel = new Float32Array(count * 2);

      const palette = [
        new THREE.Color('#ffffff'),
        new THREE.Color('#dbeafe'),
        new THREE.Color('#93c5fd'),
        new THREE.Color('#c7d2fe'),
        new THREE.Color('#fde68a'),
      ];

      for (let i = 0; i < count; i++) {
        const i3 = i * 3;
        const i2 = i * 2;
        pos[i3] = (Math.random() - 0.5) * 42;
        pos[i3 + 1] = (Math.random() - 0.5) * 28;
        pos[i3 + 2] = (Math.random() - 0.5) * zRange - 2;

        vel[i2] = (Math.random() - 0.5) * 0.3;
        vel[i2 + 1] = Math.random() * 0.46 + 0.14; // steady upward drift

        // Warm stars stay rare so the field reads cool overall
        const pick = Math.random() < 0.08 ? 4 : Math.floor(Math.random() * 4);
        const c = palette[pick];
        col[i3] = c.r;
        col[i3 + 1] = c.g;
        col[i3 + 2] = c.b;
      }

      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      geo.setAttribute('color', new THREE.BufferAttribute(col, 3));

      const mat = new THREE.PointsMaterial({
        size,
        map: spriteTex ?? undefined,
        vertexColors: true,
        transparent: true,
        opacity,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });

      const points = new THREE.Points(geo, mat);
      scene.add(points);
      return { geo, mat, points, pos, vel, count, baseSize: size };
    };

    // A sparse field: a little dust, a thin mid layer, and a handful of bold
    // stars. Kept dim so the backdrop stays as dark as the hero throughout.
    const farLayer = makeLayer(isMobile ? 85 : 185, isMobile ? 0.18 : 0.17, 0.46, 18);
    const midLayer = makeLayer(isMobile ? 34 : 72, isMobile ? 0.36 : 0.34, 0.58, 13);
    const boldLayer = makeLayer(isMobile ? 11 : 22, isMobile ? 0.76 : 0.82, 0.72, 9);

    const layers = [
      { layer: farLayer, speed: 0.7, twinkle: 0.06, phase: 0 },
      { layer: midLayer, speed: 1.05, twinkle: 0.1, phase: 1.7 },
      { layer: boldLayer, speed: 1.35, twinkle: 0.16, phase: 3.4 },
    ];

    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    let scrollY = window.scrollY;

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      target.x = (e.clientX / window.innerWidth - 0.5) * 2;
      target.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onScroll = () => {
      scrollY = window.scrollY;
    };

    const onResize = () => {
      if (!renderer || !container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    let frameId = 0;
    let visible = !document.hidden;
    const clock = new THREE.Clock();

    const stepLayer = (
      layer: ReturnType<typeof makeLayer>,
      dt: number,
      speedScale: number,
    ) => {
      const arr = layer.geo.attributes.position.array as Float32Array;
      for (let i = 0; i < layer.count; i++) {
        const i3 = i * 3;
        const i2 = i * 2;
        arr[i3] += layer.vel[i2] * dt * speedScale;
        arr[i3 + 1] += layer.vel[i2 + 1] * dt * speedScale;
        arr[i3 + 2] += dt * 0.42 * speedScale;

        if (arr[i3 + 1] > 14) arr[i3 + 1] = -14;
        if (arr[i3] > 21) arr[i3] = -21;
        if (arr[i3] < -21) arr[i3] = 21;
        if (arr[i3 + 2] > 7) arr[i3 + 2] = -10;
      }
      layer.geo.attributes.position.needsUpdate = true;
    };

    const animate = () => {
      if (!renderer) return;
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.elapsedTime;

      current.x += (target.x - current.x) * 0.04;
      current.y += (target.y - current.y) * 0.04;

      const scrollShift = Math.min(scrollY / 2400, 1);

      layers.forEach(({ layer, speed, twinkle, phase }, idx) => {
        if (!prefersReducedMotion) {
          stepLayer(layer, dt, speed);
          // Breathing size per layer reads as a slow collective twinkle.
          layer.mat.size =
            layer.baseSize * (1 + Math.sin(elapsed * 0.9 + phase) * twinkle);
        }
        const depth = 0.05 + idx * 0.035;
        layer.points.rotation.y = current.x * depth;
        layer.points.rotation.x =
          -current.y * depth * 0.72 + scrollShift * (0.14 + idx * 0.05);
      });

      renderer.render(scene, camera);

      if (!prefersReducedMotion && visible) {
        frameId = window.requestAnimationFrame(animate);
      }
    };

    const onVisibility = () => {
      visible = !document.hidden;
      if (visible && !prefersReducedMotion) {
        clock.getDelta();
        frameId = window.requestAnimationFrame(animate);
      } else if (frameId) {
        window.cancelAnimationFrame(frameId);
      }
    };

    document.addEventListener('visibilitychange', onVisibility);
    animate();

    return () => {
      if (frameId) window.cancelAnimationFrame(frameId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibility);
      layers.forEach(({ layer }) => {
        layer.geo.dispose();
        layer.mat.dispose();
      });
      spriteTex?.dispose();
      if (renderer) {
        renderer.dispose();
        if (renderer.domElement.parentElement === container) {
          container.removeChild(renderer.domElement);
        }
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Soft cosmic illumination behind the stars — kept dim so body copy
          never has to fight a bright, blurred wash behind it. */}
      <div className="absolute -top-1/4 -left-1/4 h-[780px] w-[780px] rounded-full bg-blue-600/9 blur-[200px]" />
      <div className="absolute top-1/4 -right-1/4 h-[680px] w-[680px] rounded-full bg-indigo-500/9 blur-[200px]" />
      <div className="absolute bottom-0 left-1/3 h-[560px] w-[560px] rounded-full bg-sky-500/6 blur-[200px]" />
    </div>
  );
}
