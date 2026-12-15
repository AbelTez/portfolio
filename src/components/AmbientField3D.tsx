import { useEffect, useRef } from 'react';
import * as THREE from 'three';

function createStarSpriteTexture(): THREE.CanvasTexture | null {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
  grad.addColorStop(0.25, 'rgba(219, 234, 254, 0.92)');
  grad.addColorStop(0.55, 'rgba(147, 197, 253, 0.35)');
  grad.addColorStop(1, 'rgba(147, 197, 253, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 64);

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

/**
 * Full-viewport atmospheric starfield with bold moving stars and soft cosmic illumination.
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

    // Two star layers for strong depth perception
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
      ];

      for (let i = 0; i < count; i++) {
        const i3 = i * 3;
        const i2 = i * 2;
        pos[i3] = (Math.random() - 0.5) * 42;
        pos[i3 + 1] = (Math.random() - 0.5) * 28;
        pos[i3 + 2] = (Math.random() - 0.5) * zRange - 2;

        vel[i2] = (Math.random() - 0.5) * 0.28;
        vel[i2 + 1] = Math.random() * 0.45 + 0.12; // steady upward/forward drift

        const c = palette[Math.floor(Math.random() * palette.length)];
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
      return { geo, mat, points, pos, vel, count };
    };

    const farLayer = makeLayer(isMobile ? 140 : 340, isMobile ? 0.16 : 0.15, 0.78, 18);
    const brightLayer = makeLayer(isMobile ? 45 : 120, isMobile ? 0.28 : 0.26, 0.95, 12);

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
        arr[i3 + 2] += dt * 0.45 * speedScale;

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

      current.x += (target.x - current.x) * 0.04;
      current.y += (target.y - current.y) * 0.04;

      if (!prefersReducedMotion) {
        stepLayer(farLayer, dt, 0.75);
        stepLayer(brightLayer, dt, 1.15);
      }

      const scrollShift = Math.min(scrollY / 2400, 1);
      farLayer.points.rotation.y = current.x * 0.06;
      farLayer.points.rotation.x = -current.y * 0.04 + scrollShift * 0.16;

      brightLayer.points.rotation.y = current.x * 0.1;
      brightLayer.points.rotation.x = -current.y * 0.07 + scrollShift * 0.24;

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
      farLayer.geo.dispose();
      farLayer.mat.dispose();
      brightLayer.geo.dispose();
      brightLayer.mat.dispose();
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
      {/* Lighter celestial slate-indigo lighting */}
      <div className="absolute -left-1/4 -top-1/4 h-[780px] w-[780px] rounded-full bg-blue-600/20 blur-[170px]" />
      <div className="absolute -right-1/4 top-1/4 h-[680px] w-[680px] rounded-full bg-indigo-500/20 blur-[170px]" />
      <div className="absolute bottom-0 left-1/3 h-[560px] w-[560px] rounded-full bg-sky-500/12 blur-[170px]" />
    </div>
  );
}
