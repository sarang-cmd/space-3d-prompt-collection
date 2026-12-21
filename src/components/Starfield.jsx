import { useEffect, useRef } from "react";

// A quiet canvas starfield for the opening section. Three depths of stars
// drift slowly and lean with the pointer. It stops for reduced motion and
// stops drawing when the hero scrolls out of view.

export default function Starfield() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let stars = [];
    let raf = 0;
    let visible = true;
    let t = 0;
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

    const seed = (i) => {
      const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
      return x - Math.floor(x);
    };

    const build = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round((width * height) / 5200);
      stars = Array.from({ length: count }, (_, i) => {
        const depth = seed(i + 1);
        return {
          x: seed(i * 2.3 + 7) * width,
          y: seed(i * 3.7 + 13) * height,
          r: 0.35 + depth * 1.15,
          depth,
          phase: seed(i * 5.1 + 3) * Math.PI * 2,
          speed: 0.4 + seed(i * 7.7 + 5) * 1.4,
          warm: seed(i * 11.3 + 9) > 0.82
        };
      });
    };

    const draw = () => {
      t += 0.016;
      pointer.x += (pointer.tx - pointer.x) * 0.05;
      pointer.y += (pointer.ty - pointer.y) * 0.05;
      ctx.clearRect(0, 0, width, height);

      // One faint arc, like the limb of a dark planet catching light.
      ctx.save();
      ctx.translate(width * 0.78, height * 0.42);
      ctx.rotate(-0.42);
      ctx.beginPath();
      ctx.ellipse(0, 0, Math.min(width, height) * 0.62, Math.min(width, height) * 0.2, 0, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(242, 166, 90, 0.09)";
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(0, 0, Math.min(width, height) * 0.74, Math.min(width, height) * 0.25, 0, Math.PI * 0.96, Math.PI * 1.34);
      ctx.strokeStyle = "rgba(244, 241, 234, 0.07)";
      ctx.stroke();
      const ang = Math.PI * 1.3;
      const rx = Math.min(width, height) * 0.74;
      const ry = Math.min(width, height) * 0.25;
      const px = Math.cos(ang) * rx;
      const py = Math.sin(ang) * ry;
      ctx.beginPath();
      ctx.arc(px, py, 2.2, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(242, 166, 90, 0.85)";
      ctx.fill();
      ctx.restore();

      for (const s of stars) {
        const twinkle = reduced ? 0.6 : 0.45 + 0.35 * Math.sin(t * s.speed + s.phase);
        const driftX = reduced ? 0 : Math.sin(t * 0.02 * s.speed + s.phase) * 6 * s.depth;
        const driftY = reduced ? 0 : Math.cos(t * 0.015 * s.speed + s.phase) * 4 * s.depth;
        const x = s.x + driftX + pointer.x * (8 + s.depth * 26);
        const y = s.y + driftY + pointer.y * (6 + s.depth * 18);
        const alpha = twinkle * (0.35 + s.depth * 0.55);
        ctx.beginPath();
        ctx.arc(x, y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = s.warm
          ? `rgba(242, 196, 140, ${alpha})`
          : `rgba(226, 230, 238, ${alpha})`;
        ctx.fill();
      }

      if (visible && !reduced) raf = requestAnimationFrame(draw);
    };

    const onPointer = (e) => {
      pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    build();
    draw();
    if (reduced) {
      // Draw one static frame.
      cancelAnimationFrame(raf);
    }

    const ro = new ResizeObserver(() => {
      build();
      if (reduced) draw();
    });
    ro.observe(canvas);

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible && !reduced) {
          cancelAnimationFrame(raf);
          raf = requestAnimationFrame(draw);
        }
      },
      { threshold: 0 }
    );
    io.observe(canvas);

    window.addEventListener("pointermove", onPointer, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onPointer);
    };
  }, []);

  return <canvas ref={ref} className="starfield" aria-hidden="true" />;
}
