import React, { useEffect, useRef, useState } from "react";

const ParticleTextEffect = ({ text = "JD-Analyzer" }) => {
  const canvasRef = useRef(null);
  const ctxRef = useRef(null);
  const particlesRef = useRef([]);
  const animationRef = useRef(null);
  const pointerRef = useRef({ x: undefined, y: undefined });
  const hasPointerRef = useRef(false);

  const [canvasSize, setCanvasSize] = useState({ width: 1200, height: 400 });

  const rand = (max = 1, min = 0, dec = 0) =>
    +(min + Math.random() * (max - min)).toFixed(dec);

  class Particle {
    constructor(x, y, rgb) {
      this.ox = x;
      this.oy = y;
      this.cx = x;
      this.cy = y;
      this.cr = rand(3, 2); // radius
      this.f = rand(120, 80); // force
      this.rgb = rgb.map((c) => Math.min(255, c + rand(100, -50))); // brighter colors
    }

    draw(ctx) {
      ctx.fillStyle = `rgb(${this.rgb.join(",")})`;
      ctx.beginPath();
      ctx.arc(this.cx, this.cy, this.cr, 0, Math.PI * 2);
      ctx.fill();
    }

    move() {
      if (
        hasPointerRef.current &&
        pointerRef.current.x !== undefined &&
        pointerRef.current.y !== undefined
      ) {
        const dx = this.cx - pointerRef.current.x;
        const dy = this.cy - pointerRef.current.y;
        const dist = Math.hypot(dx, dy);
        const radius = 120; // interaction radius
        if (dist < radius && dist > 0) {
          const force = ((radius - dist) / dist) * 3; // stronger repulsion
          this.cx += dx * force * 0.03;
          this.cy += dy * force * 0.03;
        }
      }

      const dx = this.ox - this.cx;
      const dy = this.oy - this.cy;
      this.cx += dx * 0.1;
      this.cy += dy * 0.1;
    }
  }

  const writeText = (text) => {
    const canvas = canvasRef.current;
    const ctx = ctxRef.current;
    if (!canvas || !ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const fontSize = canvas.height * 0.5;
    ctx.font = `bold ${fontSize}px Arial`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    const x = canvas.width / 2;
    const y = canvas.height / 2;

    // draw text in white temporarily
    ctx.fillStyle = "#ffffff";
    ctx.fillText(text, x, y);

    const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    const particles = [];

    for (let i = 0; i < data.length; i += 4 * 3) {
      // density
      const alpha = data[i + 3];
      if (alpha > 0) {
        const px = (i / 4) % canvas.width;
        const py = Math.floor(i / 4 / canvas.width);
        const color = [data[i], data[i + 1], data[i + 2]];
        particles.push(new Particle(px, py, color));
      }
    }

    particlesRef.current = particles;
  };

  const animate = () => {
    const canvas = canvasRef.current;
    const ctx = ctxRef.current;
    if (!canvas || !ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particlesRef.current.forEach((p) => {
      p.move();
      p.draw(ctx);
    });

    animationRef.current = requestAnimationFrame(animate);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    canvas.width = canvasSize.width;
    canvas.height = canvasSize.height;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctxRef.current = ctx;

    writeText(text);
    animate();

    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [canvasSize, text]);

  const handlePointerMove = (e) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;

    pointerRef.current.x = (e.clientX - rect.left) * scaleX;
    pointerRef.current.y = (e.clientY - rect.top) * scaleY;
    hasPointerRef.current = true;
  };

  const handlePointerLeave = () => {
    hasPointerRef.current = false;
    pointerRef.current.x = undefined;
    pointerRef.current.y = undefined;
  };

  return (
    <div
      style={{
        width: "100%",
        maxWidth: "1200px",
        height: "400px",
        borderRadius: "12px",
        margin: "0 auto",
        overflow: "hidden",
        position: "relative",
        backgroundColor: "black",
      }}
    >
      <canvas
        ref={canvasRef}
        style={{ width: "100%", height: "100%", display: "block" }}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
      />
    </div>
  );
};

export default ParticleTextEffect;
