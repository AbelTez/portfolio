import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Interactive 3D web-like node-and-edge mesh inside the Hero stage.
 * Nodes drift organically, connect dynamically by proximity, and respond to cursor movement.
 */
export function HeroWebCanvas() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const prefersReducedMotion =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile =
      window.matchMedia && window.matchMedia('(max-width: 767px)').matches;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const width = host.clientWidth || 520;
    const height = host.clientHeight || 420;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(46, width / height, 0.1, 100);
    camera.position.set(0, 0, 10.5);

    const nodeCount = isMobile ? 34 : 62;
    const maxConnectDistance = isMobile ? 2.7 : 2.5;
    const spreadX = 6.2;
    const spreadY = 4.6;
    const spreadZ = 3.8;

    const nodePositions = new Float32Array(nodeCount * 3);
    const nodeVelocities = new Float32Array(nodeCount * 3);

    for (let i = 0; i < nodeCount; i++) {
      const i3 = i * 3;
      nodePositions[i3] = (Math.random() - 0.5) * spreadX * 2;
      nodePositions[i3 + 1] = (Math.random() - 0.5) * spreadY * 2;
      nodePositions[i3 + 2] = (Math.random() - 0.5) * spreadZ * 2;

      nodeVelocities[i3] = (Math.random() - 0.5) * 0.55;
      nodeVelocities[i3 + 1] = (Math.random() - 0.5) * 0.55;
      nodeVelocities[i3 + 2] = (Math.random() - 0.5) * 0.35;
    }

    const pointsGeo = new THREE.BufferGeometry();
    pointsGeo.setAttribute(
      'position',
      new THREE.BufferAttribute(nodePositions, 3),
    );
    const pointsMat = new THREE.PointsMaterial({
      color: 0x93c5fd,
      size: isMobile ? 0.17 : 0.16,
      transparent: true,
      opacity: 0.92,
    });
    const pointsMesh = new THREE.Points(pointsGeo, pointsMat);

    const maxSegments = (nodeCount * (nodeCount - 1)) / 2;
    const linePositions = new Float32Array(maxSegments * 6);
    const lineColors = new Float32Array(maxSegments * 6);

    const linesGeo = new THREE.BufferGeometry();
    linesGeo.setAttribute(
      'position',
      new THREE.BufferAttribute(linePositions, 3).setUsage(THREE.DynamicDrawUsage),
    );
    linesGeo.setAttribute(
      'color',
      new THREE.BufferAttribute(lineColors, 3).setUsage(THREE.DynamicDrawUsage),
    );

    const linesMat = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
    });
    const linesMesh = new THREE.LineSegments(linesGeo, linesMat);

    const webGroup = new THREE.Group();
    webGroup.add(linesMesh);
    webGroup.add(pointsMesh);
    scene.add(webGroup);

    const pointer = { x: 0, y: 0 };
    const smoothPointer = { x: 0, y: 0 };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const rect = host.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 2;
      pointer.y = ((e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 2;
    };

    const onResize = () => {
      if (!renderer || !host) return;
      const w = host.clientWidth || 520;
      const h = host.clientHeight || 420;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    let frameId = 0;
    let visible = !document.hidden;
    const clock = new THREE.Clock();

    const updateWeb = (dt: number) => {
      if (!prefersReducedMotion) {
        for (let i = 0; i < nodeCount; i++) {
          const i3 = i * 3;
          nodePositions[i3] += nodeVelocities[i3] * dt;
          nodePositions[i3 + 1] += nodeVelocities[i3 + 1] * dt;
          nodePositions[i3 + 2] += nodeVelocities[i3 + 2] * dt;

          if (Math.abs(nodePositions[i3]) > spreadX) nodeVelocities[i3] *= -1;
          if (Math.abs(nodePositions[i3 + 1]) > spreadY)
            nodeVelocities[i3 + 1] *= -1;
          if (Math.abs(nodePositions[i3 + 2]) > spreadZ)
            nodeVelocities[i3 + 2] *= -1;
        }
        pointsGeo.attributes.position.needsUpdate = true;
      }

      let vertexCursor = 0;
      let colorCursor = 0;

      for (let i = 0; i < nodeCount; i++) {
        const i3 = i * 3;
        for (let j = i + 1; j < nodeCount; j++) {
          const j3 = j * 3;
          const dx = nodePositions[i3] - nodePositions[j3];
          const dy = nodePositions[i3 + 1] - nodePositions[j3 + 1];
          const dz = nodePositions[i3 + 2] - nodePositions[j3 + 2];
          const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

          if (dist < maxConnectDistance) {
            const strength = 1 - dist / maxConnectDistance;
            linePositions[vertexCursor++] = nodePositions[i3];
            linePositions[vertexCursor++] = nodePositions[i3 + 1];
            linePositions[vertexCursor++] = nodePositions[i3 + 2];

            linePositions[vertexCursor++] = nodePositions[j3];
            linePositions[vertexCursor++] = nodePositions[j3 + 1];
            linePositions[vertexCursor++] = nodePositions[j3 + 2];

            // Soft luminous cyan-indigo web thread
            const r = 0.36 * strength;
            const g = 0.68 * strength;
            const b = 1.0 * strength;

            lineColors[colorCursor++] = r;
            lineColors[colorCursor++] = g;
            lineColors[colorCursor++] = b;
            lineColors[colorCursor++] = r;
            lineColors[colorCursor++] = g;
            lineColors[colorCursor++] = b;
          }
        }
      }

      linesGeo.setDrawRange(0, vertexCursor / 3);
      linesGeo.attributes.position.needsUpdate = true;
      linesGeo.attributes.color.needsUpdate = true;
    };

    const renderLoop = () => {
      if (!renderer) return;
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.elapsedTime;

      smoothPointer.x += (pointer.x - smoothPointer.x) * 0.05;
      smoothPointer.y += (pointer.y - smoothPointer.y) * 0.05;

      updateWeb(dt);

      webGroup.rotation.y = elapsed * 0.08 + smoothPointer.x * 0.35;
      webGroup.rotation.x = Math.sin(elapsed * 0.15) * 0.12 - smoothPointer.y * 0.28;

      renderer.render(scene, camera);

      if (!prefersReducedMotion && visible) {
        frameId = window.requestAnimationFrame(renderLoop);
      }
    };

    const onVisibility = () => {
      visible = !document.hidden;
      if (visible && !prefersReducedMotion) {
        clock.getDelta();
        frameId = window.requestAnimationFrame(renderLoop);
      } else if (frameId) {
        window.cancelAnimationFrame(frameId);
      }
    };

    document.addEventListener('visibilitychange', onVisibility);
    renderLoop();

    return () => {
      if (frameId) window.cancelAnimationFrame(frameId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibility);
      pointsGeo.dispose();
      pointsMat.dispose();
      linesGeo.dispose();
      linesMat.dispose();
      if (renderer) {
        renderer.dispose();
        if (renderer.domElement.parentElement === host) {
          host.removeChild(renderer.domElement);
        }
      }
    };
  }, []);

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden opacity-100"
    />
  );
}
