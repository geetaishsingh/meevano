import { useEffect, useRef } from "react";
import * as THREE from "three";
import { usePrefersReducedMotion } from "../../utils/motionPreferences";

/**
 * Rich Three.js WebGL 3D scene with dual rotating wireframe geometries,
 * glowing orbital rings, and a depth-layered particle constellation.
 */
export default function ThreeAmbientField({
  className = "",
  variant = "hero",
}) {
  const containerRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const container = containerRef.current;
    if (!container || typeof window === "undefined") return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      return undefined;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      48,
      Math.max(1, container.clientWidth) / Math.max(1, container.clientHeight),
      0.1,
      100
    );
    camera.position.z = 11;

    const group = new THREE.Group();
    scene.add(group);

    // Primary 3D wireframe polyhedron
    const icoGeo = new THREE.IcosahedronGeometry(variant === "hero" ? 3.3 : 2.6, 1);
    const icoMat = new THREE.MeshBasicMaterial({
      color: 0x5eead4,
      wireframe: true,
      transparent: true,
      opacity: variant === "hero" ? 0.22 : 0.24,
    });
    const icoMesh = new THREE.Mesh(icoGeo, icoMat);
    icoMesh.position.set(variant === "hero" ? 3.4 : 0, variant === "hero" ? 0.2 : 0, -0.8);
    group.add(icoMesh);

    // Inner counter-rotating TorusKnot
    const knotGeo = new THREE.TorusKnotGeometry(variant === "hero" ? 1.45 : 1.15, 0.32, 64, 10);
    const knotMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      wireframe: true,
      transparent: true,
      opacity: variant === "hero" ? 0.16 : 0.18,
    });
    const knotMesh = new THREE.Mesh(knotGeo, knotMat);
    knotMesh.position.copy(icoMesh.position);
    group.add(knotMesh);

    // Dual orbital rings
    const torusGeo = new THREE.TorusGeometry(variant === "hero" ? 4.4 : 3.4, 0.03, 12, 84);
    const torusMat = new THREE.MeshBasicMaterial({
      color: 0x2dd4bf,
      transparent: true,
      opacity: variant === "hero" ? 0.34 : 0.32,
    });
    const torusMesh = new THREE.Mesh(torusGeo, torusMat);
    torusMesh.position.copy(icoMesh.position);
    torusMesh.rotation.x = Math.PI * 0.36;
    torusMesh.rotation.y = Math.PI * 0.16;
    group.add(torusMesh);

    const torus2Geo = new THREE.TorusGeometry(variant === "hero" ? 5.1 : 3.9, 0.02, 12, 84);
    const torus2Mat = new THREE.MeshBasicMaterial({
      color: 0x818cf8,
      transparent: true,
      opacity: variant === "hero" ? 0.24 : 0.22,
    });
    const torus2Mesh = new THREE.Mesh(torus2Geo, torus2Mat);
    torus2Mesh.position.copy(icoMesh.position);
    torus2Mesh.rotation.x = -Math.PI * 0.28;
    torus2Mesh.rotation.y = Math.PI * 0.42;
    group.add(torus2Mesh);

    // Depth-layered particle constellation
    const isSmallScreen = window.innerWidth < 768;
    const particleCount = isSmallScreen ? 90 : 200;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    const colorTeal = new THREE.Color(0x5eead4);
    const colorCyan = new THREE.Color(0x38bdf8);
    const colorIndigo = new THREE.Color(0xa5b4fc);

    for (let i = 0; i < particleCount; i += 1) {
      const i3 = i * 3;
      positions[i3] = (Math.random() - 0.5) * 22;
      positions[i3 + 1] = (Math.random() - 0.5) * 12;
      positions[i3 + 2] = (Math.random() - 0.5) * 9;

      const c = i % 3 === 0 ? colorTeal : i % 3 === 1 ? colorCyan : colorIndigo;
      colors[i3] = c.r;
      colors[i3 + 1] = c.g;
      colors[i3 + 2] = c.b;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: 0.11,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    let pointerX = 0;
    let pointerY = 0;
    const onPointerMove = (e) => {
      pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const onResize = () => {
      if (!container) return;
      const width = Math.max(1, container.clientWidth);
      const height = Math.max(1, container.clientHeight);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };
    window.addEventListener("resize", onResize);

    let visible = true;
    const observer = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 }
    );
    observer.observe(container);

    let rafId = 0;
    const clock = new THREE.Clock();

    const renderFrame = () => {
      const elapsed = clock.getElapsedTime();

      if (!reducedMotion) {
        icoMesh.rotation.x = elapsed * 0.22;
        icoMesh.rotation.y = elapsed * 0.3;
        knotMesh.rotation.x = -elapsed * 0.28;
        knotMesh.rotation.y = elapsed * 0.35;
        torusMesh.rotation.z = elapsed * 0.2;
        torus2Mesh.rotation.z = -elapsed * 0.16;

        const pulse = 1 + Math.sin(elapsed * 1.4) * 0.04;
        icoMesh.scale.setScalar(pulse);

        particles.rotation.y = elapsed * 0.05;
        particles.rotation.x = elapsed * 0.025;

        camera.position.x += (pointerX * 1.15 - camera.position.x) * 0.055;
        camera.position.y += (-pointerY * 0.75 - camera.position.y) * 0.055;
        camera.lookAt(0, 0, 0);
      }

      renderer.render(scene, camera);

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(() => {
          if (visible || !visible) {
            renderFrame();
          }
        });
      }
    };

    renderFrame();

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      icoGeo.dispose();
      icoMat.dispose();
      knotGeo.dispose();
      knotMat.dispose();
      torusGeo.dispose();
      torusMat.dispose();
      torus2Geo.dispose();
      torus2Mat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [reducedMotion, variant]);

  return (
    <div
      ref={containerRef}
      className={`mv-three-field ${className}`.trim()}
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        overflow: "hidden",
      }}
    />
  );
}
