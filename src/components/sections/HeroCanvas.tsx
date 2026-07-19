"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/** Reads the current accent color from the theme tokens. */
const accentColor = () =>
  getComputedStyle(document.documentElement).getPropertyValue("--brand").trim() || "#c8f31d";

/**
 * Full-bleed Three.js particle terrain behind the hero.
 * A grid of points undulates like a wave field and tilts slightly toward the
 * pointer. Honors prefers-reduced-motion (renders one static frame), pauses
 * when scrolled out of view, and re-reads the accent token on theme change.
 */
export function HeroCanvas() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      60,
      mount.clientWidth / Math.max(mount.clientHeight, 1),
      0.1,
      100,
    );
    camera.position.set(0, 4.2, 11);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "low-power",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    mount.appendChild(renderer.domElement);

    // Particle grid — fewer columns on small screens to keep the frame cheap
    const COLS = mount.clientWidth < 768 ? 90 : 150;
    const ROWS = 64;
    const SP_X = 0.34;
    const SP_Z = 0.42;
    const count = COLS * ROWS;
    const positions = new Float32Array(count * 3);
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const i = (r * COLS + c) * 3;
        positions[i] = (c - COLS / 2) * SP_X;
        positions[i + 1] = 0;
        positions[i + 2] = (r - ROWS / 2) * SP_Z;
      }
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    const material = new THREE.PointsMaterial({
      color: new THREE.Color(accentColor()),
      size: 0.05,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.8,
      depthWrite: false,
    });
    scene.add(new THREE.Points(geometry, material));

    const pos = geometry.getAttribute("position") as THREE.BufferAttribute;
    const wave = (t: number) => {
      for (let i = 0; i < count; i++) {
        const x = pos.getX(i);
        const z = pos.getZ(i);
        pos.setY(i, Math.sin(x * 0.55 + t) * 0.35 + Math.cos(z * 0.7 + t * 0.8) * 0.25);
      }
      pos.needsUpdate = true;
    };

    // Pointer parallax — eased toward the target each frame
    const target = { x: 0, y: 0 };
    const eased = { x: 0, y: 0 };
    const onPointer = (e: PointerEvent) => {
      target.x = (e.clientX / window.innerWidth) * 2 - 1;
      target.y = (e.clientY / window.innerHeight) * 2 - 1;
    };

    let raf = 0;
    let t = 0;
    let inView = true;
    const animate = () => {
      raf = requestAnimationFrame(animate);
      t += 0.016;
      wave(t);
      eased.x += (target.x - eased.x) * 0.05;
      eased.y += (target.y - eased.y) * 0.05;
      camera.position.x = eased.x * 1.4;
      camera.position.y = 4.2 - eased.y * 0.7;
      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
    };

    if (reduced) {
      wave(1.5);
      renderer.render(scene, camera);
    } else {
      window.addEventListener("pointermove", onPointer, { passive: true });
      animate();
    }

    // Pause the loop while the hero is off screen
    const io = new IntersectionObserver(([entry]) => {
      if (reduced) return;
      if (entry.isIntersecting && !inView) {
        inView = true;
        animate();
      } else if (!entry.isIntersecting && inView) {
        inView = false;
        cancelAnimationFrame(raf);
      }
    });
    io.observe(mount);

    // Re-tint particles when the theme class flips on <html>
    const mo = new MutationObserver(() => {
      material.color.set(accentColor());
      if (reduced) renderer.render(scene, camera);
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    const ro = new ResizeObserver(() => {
      const w = mount.clientWidth;
      const h = Math.max(mount.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      if (reduced) renderer.render(scene, camera);
    });
    ro.observe(mount);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onPointer);
      io.disconnect();
      mo.disconnect();
      ro.disconnect();
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      mount.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mountRef} className="absolute inset-0 pointer-events-none" aria-hidden="true" />;
}
