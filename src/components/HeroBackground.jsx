import { useEffect, useRef } from "react";

// Background behind the Home hero: a faint grid, a slow blue glow,
// small stars that drift and twinkle, and a dark edge (vignette).
// Stars stay still for visitors who turn on "reduce motion".
// Also used inside the "Beyond the pixels" card: glow={false}, edge = the card colour.
export default function HeroBackground({ glow = true, edge = "rgba(8,15,37,0.85)", className = "" }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let stars = [];
    let frame = 0;
    let running = true;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(140, (w * h) / 9000));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.3 + 0.4,
        speed: Math.random() * 0.12 + 0.03,
        phase: Math.random() * Math.PI * 2,
        twinkle: Math.random() * 0.02 + 0.006,
        blue: Math.random() < 0.35,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const s of stars) {
        if (!still) {
          s.y -= s.speed;
          s.phase += s.twinkle;
          if (s.y < -4) {
            s.y = h + 4;
            s.x = Math.random() * w;
          }
        }
        const alpha = 0.25 + 0.6 * (0.5 + 0.5 * Math.sin(s.phase));
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = s.blue ? `rgba(96,165,250,${alpha})` : `rgba(219,234,254,${alpha})`;
        ctx.shadowColor = s.blue ? "rgba(37,99,235,0.9)" : "rgba(191,219,254,0.8)";
        ctx.shadowBlur = s.r * 6;
        ctx.fill();
      }
      if (!still && running) frame = requestAnimationFrame(draw);
    };

    resize();
    draw();

    // Only animate while the hero is on screen
    const io = new IntersectionObserver(([entry]) => {
      running = entry.isIntersecting;
      cancelAnimationFrame(frame);
      if (running && !still) frame = requestAnimationFrame(draw);
    });
    io.observe(canvas);
    const onResize = () => {
      resize();
      if (still) draw();
    };
    window.addEventListener("resize", onResize);
    return () => {
      running = false;
      cancelAnimationFrame(frame);
      io.disconnect();
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <div className={`pointer-events-none absolute inset-0 ${className}`} aria-hidden="true">
      {/* Faint grid, fading out towards the edges */}
      <div className="absolute inset-0 [background-image:linear-gradient(rgba(148,163,184,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.07)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_35%,black_30%,transparent_80%)]" />
      {/* Slow blue glow */}
      {glow && <div className="absolute top-[-40px] left-1/2 h-[520px] w-[900px] max-w-[160vw] -translate-x-1/2 animate-glow rounded-full bg-blue-600/20 blur-[160px]" />}
      {/* Drifting, twinkling stars */}
      <canvas ref={canvasRef} className="absolute inset-0 size-full" />
      {/* Dark edges */}
      <div
        className="absolute inset-0"
        style={{ background: `radial-gradient(ellipse 75% 70% at 50% 40%, transparent 45%, ${edge} 100%)` }}
      />
    </div>
  );
}
