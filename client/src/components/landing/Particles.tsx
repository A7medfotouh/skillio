import { useEffect, useRef } from "react";

function Particles() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const section = canvas.parentElement!;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const colors = ["rgba(80,56,237,0.3)", "rgba(117,70,245,0.25)", "rgba(180,165,238,0.6)"];
    const mouse = { x: -999, y: -999 };
    let dots: { x: number; y: number; dx: number; dy: number }[] = [];
    let frame = 0;

    function resize() {
      canvas.width = section.clientWidth;
      canvas.height = section.clientHeight;
      dots = Array.from({ length: canvas.width < 768 ? 16 : 36 }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        dx: 0,
        dy: 0,
      }));
    }

    function draw(time: number) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const glow = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 240);
      glow.addColorStop(0, "rgba(80,56,237,0.07)");
      glow.addColorStop(1, "rgba(80,56,237,0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      dots.forEach((dot, i) => {
        const x = dot.x + Math.sin(time / 1500 + i) * 5;
        const y = dot.y + Math.cos(time / 1800 + i) * 4;
        const distance = Math.hypot(x + dot.dx - mouse.x, y + dot.dy - mouse.y);

        if (distance > 1 && distance < 110) {
          dot.dx += ((x + dot.dx - mouse.x) / distance) * 3;
          dot.dy += ((y + dot.dy - mouse.y) / distance) * 3;
        }
        dot.dx *= 0.92;
        dot.dy *= 0.92;

        ctx.beginPath();
        ctx.arc(x + dot.dx, y + dot.dy, 2, 0, Math.PI * 2);
        ctx.fillStyle = colors[i % colors.length];
        ctx.fill();
      });

      if (!still) frame = requestAnimationFrame(draw);
    }

    function move(event: MouseEvent) {
      const box = section.getBoundingClientRect();
      mouse.x = event.clientX - box.left;
      mouse.y = event.clientY - box.top;
    }

    function leave() {
      mouse.x = -999;
      mouse.y = -999;
    }

    function reset() {
      resize();
      if (still) draw(0);
    }

    reset();
    if (!still) {
      frame = requestAnimationFrame(draw);
      section.addEventListener("mousemove", move);
      section.addEventListener("mouseleave", leave);
    }
    window.addEventListener("resize", reset);

    return () => {
      cancelAnimationFrame(frame);
      section.removeEventListener("mousemove", move);
      section.removeEventListener("mouseleave", leave);
      window.removeEventListener("resize", reset);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" style={{ position: "absolute", inset: 0, pointerEvents: "none" }} />;
}

export default Particles;