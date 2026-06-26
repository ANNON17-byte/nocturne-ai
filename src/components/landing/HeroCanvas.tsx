import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Lightweight, GPU-friendly particle network used in the hero background.
 * - Single BufferGeometry with Points for particles
 * - LineSegments for nearest-neighbor connections (rebuilt cheaply)
 * - Cursor-reactive parallax, no postprocessing
 */
export function HeroCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 100);
    camera.position.z = 8;

    const COUNT = prefersReduced ? 60 : 140;
    const positions = new Float32Array(COUNT * 3);
    const velocities = new Float32Array(COUNT * 3);
    for (let i = 0; i < COUNT; i++) {
      positions[i * 3 + 0] = (Math.random() - 0.5) * 12;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 7;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 4;
      velocities[i * 3 + 0] = (Math.random() - 0.5) * 0.0025;
      velocities[i * 3 + 1] = (Math.random() - 0.5) * 0.0025;
      velocities[i * 3 + 2] = (Math.random() - 0.5) * 0.0015;
    }

    const pointGeo = new THREE.BufferGeometry();
    pointGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const pointMat = new THREE.PointsMaterial({
      color: 0xffc801,
      size: 0.06,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const points = new THREE.Points(pointGeo, pointMat);
    scene.add(points);

    const linkPositions = new Float32Array(COUNT * COUNT * 3 * 2);
    const lineGeo = new THREE.BufferGeometry();
    const linkAttr = new THREE.BufferAttribute(linkPositions, 3);
    linkAttr.setUsage(THREE.DynamicDrawUsage);
    lineGeo.setAttribute("position", linkAttr);
    const lineMat = new THREE.LineBasicMaterial({
      color: 0xd9e8e2,
      transparent: true,
      opacity: 0.18,
      blending: THREE.AdditiveBlending,
    });
    const lines = new THREE.LineSegments(lineGeo, lineMat);
    scene.add(lines);

    const ambient = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambient);

    let target = { x: 0, y: 0 };
    let current = { x: 0, y: 0 };
    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      target.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      target.y = -((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    window.addEventListener("pointermove", onMove);

    const resize = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();

    const LINK_DIST = 1.4;
    const LINK_DIST_SQ = LINK_DIST * LINK_DIST;
    let raf = 0;
    let running = true;
    const onVis = () => (running = !document.hidden);
    document.addEventListener("visibilitychange", onVis);

    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!running) return;

      current.x += (target.x - current.x) * 0.04;
      current.y += (target.y - current.y) * 0.04;
      points.rotation.y = current.x * 0.25;
      points.rotation.x = current.y * 0.15;
      lines.rotation.copy(points.rotation);

      const posArr = pointGeo.attributes.position.array as Float32Array;
      for (let i = 0; i < COUNT; i++) {
        posArr[i * 3 + 0] += velocities[i * 3 + 0];
        posArr[i * 3 + 1] += velocities[i * 3 + 1];
        posArr[i * 3 + 2] += velocities[i * 3 + 2];
        if (Math.abs(posArr[i * 3]) > 6) velocities[i * 3] *= -1;
        if (Math.abs(posArr[i * 3 + 1]) > 3.5) velocities[i * 3 + 1] *= -1;
        if (Math.abs(posArr[i * 3 + 2]) > 2) velocities[i * 3 + 2] *= -1;
      }
      pointGeo.attributes.position.needsUpdate = true;

      let li = 0;
      for (let i = 0; i < COUNT; i++) {
        const ix = posArr[i * 3], iy = posArr[i * 3 + 1], iz = posArr[i * 3 + 2];
        for (let j = i + 1; j < COUNT; j++) {
          const dx = ix - posArr[j * 3];
          const dy = iy - posArr[j * 3 + 1];
          const dz = iz - posArr[j * 3 + 2];
          const d2 = dx * dx + dy * dy + dz * dz;
          if (d2 < LINK_DIST_SQ) {
            linkPositions[li++] = ix;
            linkPositions[li++] = iy;
            linkPositions[li++] = iz;
            linkPositions[li++] = posArr[j * 3];
            linkPositions[li++] = posArr[j * 3 + 1];
            linkPositions[li++] = posArr[j * 3 + 2];
          }
        }
      }
      // zero remaining
      for (let k = li; k < linkPositions.length; k++) linkPositions[k] = 0;
      lineGeo.setDrawRange(0, li / 3);
      linkAttr.needsUpdate = true;

      renderer.render(scene, camera);
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", onVis);
      ro.disconnect();
      pointGeo.dispose();
      lineGeo.dispose();
      pointMat.dispose();
      lineMat.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="absolute inset-0 h-full w-full"
    />
  );
}
