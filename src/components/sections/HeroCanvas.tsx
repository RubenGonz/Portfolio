"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/* ── Scene tuning ───────────────────────────────────────────────────────────
   All the knobs in one place. Distances are in world units. */
const GRID = {
  colsDesktop: 150,
  colsMobile: 90, // fewer particles under 768px to keep the frame cheap
  rows: 64,
  spacingX: 0.34,
  spacingZ: 0.42,
};

const WAVE = {
  ampX: 0.35,
  freqX: 0.55,
  ampZ: 0.25,
  freqZ: 0.7,
  speedZ: 0.8, // z-axis wave drifts slower than the x-axis one
};

const CAMERA = { fov: 60, position: new THREE.Vector3(0, 4.2, 11) };

/* How far the camera drifts toward the pointer (world units) */
const PARALLAX = { x: 1.4, y: 0.7, easing: 0.05 };

const POINT = { size: 0.065, opacity: 0.8 };

/** Height of the wave field at (x, z) at time t. */
const waveHeight = (x: number, z: number, t: number) =>
  Math.sin(x * WAVE.freqX + t) * WAVE.ampX + Math.cos(z * WAVE.freqZ + t * WAVE.speedZ) * WAVE.ampZ;

/** Flat XZ grid of particles, centered on the origin. */
function createParticleGrid(cols: number): THREE.BufferGeometry {
  const positions = new Float32Array(cols * GRID.rows * 3);
  for (let row = 0; row < GRID.rows; row++) {
    for (let col = 0; col < cols; col++) {
      const i = (row * cols + col) * 3;
      positions[i] = (col - cols / 2) * GRID.spacingX;
      positions[i + 1] = 0;
      positions[i + 2] = (row - GRID.rows / 2) * GRID.spacingZ;
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  return geometry;
}

/** Reads the current accent color from the theme tokens. */
const accentColor = () =>
  getComputedStyle(document.documentElement).getPropertyValue("--brand").trim() || "#b799ff";

/**
 * Full-bleed Three.js particle terrain behind the hero (and the admin login).
 * An undulating grid of points, tinted from the --brand token, that drifts
 * toward the pointer. Honors prefers-reduced-motion (single static frame),
 * pauses while scrolled out of view, and re-tints on theme change.
 */
export function HeroCanvas() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    /* ── Scene setup ── */
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      CAMERA.fov,
      mount.clientWidth / Math.max(mount.clientHeight, 1),
      0.1,
      100,
    );
    camera.position.copy(CAMERA.position);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "low-power",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    mount.appendChild(renderer.domElement);

    const cols = mount.clientWidth < 768 ? GRID.colsMobile : GRID.colsDesktop;
    const geometry = createParticleGrid(cols);
    const material = new THREE.PointsMaterial({
      color: new THREE.Color(accentColor()),
      size: POINT.size,
      sizeAttenuation: true,
      transparent: true,
      opacity: POINT.opacity,
      depthWrite: false,
    });
    scene.add(new THREE.Points(geometry, material));

    /* ── Animation ── */
    const positions = geometry.getAttribute("position") as THREE.BufferAttribute;
    const advanceWave = (t: number) => {
      for (let i = 0; i < positions.count; i++) {
        positions.setY(i, waveHeight(positions.getX(i), positions.getZ(i), t));
      }
      positions.needsUpdate = true;
    };

    const pointer = { target: { x: 0, y: 0 }, eased: { x: 0, y: 0 } };
    const onPointerMove = (e: PointerEvent) => {
      pointer.target.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.target.y = (e.clientY / window.innerHeight) * 2 - 1;
    };

    let raf = 0;
    let t = 0;
    const renderFrame = () => {
      raf = requestAnimationFrame(renderFrame);
      t += 0.016;
      advanceWave(t);
      pointer.eased.x += (pointer.target.x - pointer.eased.x) * PARALLAX.easing;
      pointer.eased.y += (pointer.target.y - pointer.eased.y) * PARALLAX.easing;
      camera.position.x = pointer.eased.x * PARALLAX.x;
      camera.position.y = CAMERA.position.y - pointer.eased.y * PARALLAX.y;
      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
    };

    if (reduced) {
      advanceWave(1.5); // a single, already-interesting frame
      renderer.render(scene, camera);
    } else {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      renderFrame();
    }

    /* ── Observers ── */
    // Pause the loop while the canvas is scrolled out of view
    let inView = true;
    const intersection = new IntersectionObserver(([entry]) => {
      if (reduced) return;
      if (entry.isIntersecting && !inView) {
        inView = true;
        renderFrame();
      } else if (!entry.isIntersecting && inView) {
        inView = false;
        cancelAnimationFrame(raf);
      }
    });
    intersection.observe(mount);

    // Re-tint the particles when the theme class flips on <html>
    const themeChange = new MutationObserver(() => {
      material.color.set(accentColor());
      if (reduced) renderer.render(scene, camera);
    });
    themeChange.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    const resize = new ResizeObserver(() => {
      const w = mount.clientWidth;
      const h = Math.max(mount.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      if (reduced) renderer.render(scene, camera);
    });
    resize.observe(mount);

    /* ── Cleanup ── */
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onPointerMove);
      intersection.disconnect();
      themeChange.disconnect();
      resize.disconnect();
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      mount.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mountRef} className="absolute inset-0 pointer-events-none" aria-hidden="true" />;
}
