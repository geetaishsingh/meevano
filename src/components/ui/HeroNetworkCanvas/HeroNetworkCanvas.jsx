import { useEffect, useRef } from "react";

/**
 * Animated constellation / particle network canvas for the dark purple hero backdrop.
 * Renders a static frame when `prefers-reduced-motion: reduce` is enabled.
 */
export default function HeroNetworkCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let animId = 0;
    let width = 0;
    let height = 0;
    const nodeCount = 58;
    const nodes = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    for (let i = 0; i < nodeCount; i += 1) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.42,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 2.2 + 1.1,
        glow: i % 5 === 0,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Subtle glowing orbital arc like a digital globe horizon
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(width * 0.48, height * 1.18, width * 0.55, height * 0.72, 0, Math.PI, Math.PI * 2);
      const arcGrad = ctx.createLinearGradient(0, height * 0.4, width, height);
      arcGrad.addColorStop(0, "rgba(56, 189, 248, 0.22)");
      arcGrad.addColorStop(0.5, "rgba(99, 102, 241, 0.32)");
      arcGrad.addColorStop(1, "rgba(45, 212, 191, 0.14)");
      ctx.strokeStyle = arcGrad;
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.restore();

      // Draw connections
      const maxDist = 145;
      for (let i = 0; i < nodes.length; i += 1) {
        const a = nodes[i];
        if (!prefersReduced) {
          a.x += a.vx;
          a.y += a.vy;
          if (a.x < 0 || a.x > width) a.vx *= -1;
          if (a.y < 0 || a.y > height) a.vy *= -1;
        }

        for (let j = i + 1; j < nodes.length; j += 1) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.35;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(96, 165, 250, ${alpha})`;
            ctx.lineWidth = 0.85;
            ctx.stroke();
          }
        }
      }

      // Draw particles
      for (let i = 0; i < nodes.length; i += 1) {
        const n = nodes[i];
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = n.glow
          ? "rgba(125, 211, 252, 0.85)"
          : "rgba(191, 219, 254, 0.55)";
        ctx.fill();
      }

      if (!prefersReduced) {
        animId = window.requestAnimationFrame(draw);
      }
    };

    draw();
    window.addEventListener("resize", resize);

    return () => {
      window.removeEventListener("resize", resize);
      if (animId) window.cancelAnimationFrame(animId);
    };
  }, []);

  return <canvas ref={canvasRef} className="hero-network-canvas" aria-hidden="true" />;
}
