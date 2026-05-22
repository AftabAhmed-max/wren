"use client";

import { useEffect, useRef } from "react";

export default function ThreeParticles() {
  const canvasRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = canvasRef.current;
    if (!container) return;

    let animId: number;
    let renderer: import("three").WebGLRenderer;
    let scene: import("three").Scene;
    let camera: import("three").PerspectiveCamera;
    let particles: import("three").Points;

    const init = async () => {
      const THREE = await import("three");

      const W = container.clientWidth || window.innerWidth;
      const H = container.clientHeight || window.innerHeight;

      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false });
      renderer.setSize(W, H);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setClearColor(0x000000, 0);
      container.appendChild(renderer.domElement);

      scene = new THREE.Scene();

      camera = new THREE.PerspectiveCamera(60, W / H, 0.1, 1000);
      camera.position.z = 5;

      // Particles
      const count = 600;
      const positions = new Float32Array(count * 3);
      const velocities = new Float32Array(count);

      for (let i = 0; i < count; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 12;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 8;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 4;
        velocities[i] = 0.002 + Math.random() * 0.004;
      }

      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));

      const mat = new THREE.PointsMaterial({
        size: 0.025,
        color: new THREE.Color("#3B5C35"),
        transparent: true,
        opacity: 0.4,
        sizeAttenuation: true,
      });

      particles = new THREE.Points(geo, mat);
      scene.add(particles);

      const driftX = new Float32Array(count);
      for (let i = 0; i < count; i++) {
        driftX[i] = (Math.random() - 0.5) * 0.001;
      }

      const animate = () => {
        animId = requestAnimationFrame(animate);
        const pos = particles.geometry.attributes.position as import("three").BufferAttribute;

        for (let i = 0; i < count; i++) {
          pos.array[i * 3] += driftX[i];
          pos.array[i * 3 + 1] += velocities[i];
          if ((pos.array[i * 3 + 1] as number) > 4) {
            pos.array[i * 3 + 1] = -4;
          }
        }
        pos.needsUpdate = true;
        renderer.render(scene, camera);
      };

      animate();

      const handleResize = () => {
        const W2 = container.clientWidth || window.innerWidth;
        const H2 = container.clientHeight || window.innerHeight;
        camera.aspect = W2 / H2;
        camera.updateProjectionMatrix();
        renderer.setSize(W2, H2);
      };
      window.addEventListener("resize", handleResize);
    };

    init();

    return () => {
      cancelAnimationFrame(animId);
      if (renderer) renderer.dispose();
      if (container && renderer?.domElement) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={canvasRef}
      style={{
        width: "100%",
        height: "100%",
        position: "absolute",
        inset: 0,
      }}
    />
  );
}
