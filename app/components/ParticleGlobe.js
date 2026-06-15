"use client";
import { useEffect, useRef } from "react";

export default function ParticleGlobe({ size = 420 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    /* ── HiDPI ────────────────────────────────────────── */
    const dpr = window.devicePixelRatio || 1;
    canvas.width  = size * dpr;
    canvas.height = size * dpr;
    canvas.style.width  = `${size}px`;
    canvas.style.height = `${size}px`;
    ctx.scale(dpr, dpr);

    const cx = size / 2;
    const cy = size / 2;
    const R  = size * 0.38;
    const DOTS = 420;

    /* ── Fibonacci-sphere lattice ─────────────────────── */
    const points = [];
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < DOTS; i++) {
      const y = 1 - (i / (DOTS - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const θ = golden * i;
      points.push({ ox: Math.cos(θ) * r, oy: y, oz: Math.sin(θ) * r });
    }

    /* ── Interaction state ────────────────────────────── */
    let rotX = 0, rotY = 0;
    let velX = 0, velY = 0.004;   // start with gentle auto-spin
    let isHovering = false;
    let isDragging = false;
    let lastMouseX = 0, lastMouseY = 0;
    // Smoothed cursor velocity (EMA)
    let smoothVelX = 0, smoothVelY = 0;
    let frame;

    /* ── Event helpers ────────────────────────────────── */
    const onEnter = (e) => {
      isHovering = true;
      canvas.style.cursor = "grab";
      lastMouseX = e.clientX;
      lastMouseY = e.clientY;
      smoothVelX = 0;
      smoothVelY = 0;
    };
    const onLeave = () => {
      isHovering = false;
      isDragging = false;
      smoothVelX = 0;
      smoothVelY = 0;
      canvas.style.cursor = "crosshair";
    };
    const onDown = (e) => {
      isDragging = true;
      lastMouseX = e.clientX;
      lastMouseY = e.clientY;
      canvas.style.cursor = "grabbing";
    };
    const onUp = () => {
      isDragging = false;
      canvas.style.cursor = "grab";
    };
    const onMove = (e) => {
      const dx = e.clientX - lastMouseX;
      const dy = e.clientY - lastMouseY;
      lastMouseX = e.clientX;
      lastMouseY = e.clientY;

      if (isDragging || isHovering) {
        // EMA smoothing of raw cursor velocity for a silky feel
        const alpha = 0.55;
        smoothVelX = smoothVelX * (1 - alpha) + dy * alpha;
        smoothVelY = smoothVelY * (1 - alpha) + dx * alpha;
      }
    };

    canvas.addEventListener("mouseenter", onEnter);
    canvas.addEventListener("mouseleave", onLeave);
    canvas.addEventListener("mousedown",  onDown);
    canvas.addEventListener("mouseup",    onUp);
    canvas.addEventListener("mousemove",  onMove);

    /* ── Draw loop ────────────────────────────────────── */
    const draw = () => {
      ctx.clearRect(0, 0, size, size);

      if (isHovering) {
        // Directly drive globe rotation from the smoothed cursor velocity
        const sensitivity = 0.018;  // 1.5x faster
        velX = smoothVelX * sensitivity;
        velY = smoothVelY * sensitivity;
        // Bleed smoothed velocity toward zero each frame (natural deceleration)
        smoothVelX *= 0.78;
        smoothVelY *= 0.78;
      } else if (isDragging) {
        // Keep current velocity with friction
        velX *= 0.85;
        velY *= 0.85;
      } else {
        // Gentle auto-spin when idle
        velY += (0.005 - velY) * 0.015;
        velX += (0 - velX) * 0.030;
      }


      rotY += velY;
      rotX += velX;
      // Clamp X tilt so globe doesn't flip upside-down
      rotX = Math.max(-1.0, Math.min(1.0, rotX));

      const cosY = Math.cos(rotY), sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX), sinX = Math.sin(rotX);

      /* ── Project & sort ─────────────────────────────── */
      const projected = points.map((p) => {
        let x = p.ox * cosY - p.oz * sinY;
        let z = p.ox * sinY + p.oz * cosY;
        let y = p.oy * cosX - z * sinX;
        z =     p.oy * sinX + z * cosX;

        const sc = R / (R * 0.5 + z * R * 0.4 + R);
        return {
          sx: cx + x * R * sc,
          sy: cy + y * R * sc,
          z,
          depth: (z + 1) / 2,
        };
      });
      projected.sort((a, b) => a.z - b.z);

      /* ── Draw dots & glow ───────────────────────────── */
      const glowBoost = isHovering ? 1.6 : 1.0;   // more intense on hover

      for (const { sx, sy, depth } of projected) {
        const r     = 1.2 + depth * 1.9;
        const alpha = 0.12 + depth * 0.82;

        // Glow halo for front dots
        if (depth > 0.68) {
          const grd = ctx.createRadialGradient(sx, sy, 0, sx, sy, r * 5.5);
          grd.addColorStop(0, `rgba(142,245,211,${(depth - 0.68) * 0.5 * glowBoost})`);
          grd.addColorStop(1, "rgba(142,245,211,0)");
          ctx.beginPath();
          ctx.arc(sx, sy, r * 5.5, 0, Math.PI * 2);
          ctx.fillStyle = grd;
          ctx.fill();
        }

        // Dot
        ctx.beginPath();
        ctx.arc(sx, sy, r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(142,245,211,${alpha})`;
        ctx.fill();
      }

      /* ── Equator ring ───────────────────────────────── */
      ctx.beginPath();
      ctx.ellipse(cx, cy, R, R * 0.18, rotY, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(142,245,211,${isHovering ? 0.13 : 0.07})`;
      ctx.lineWidth = 1;
      ctx.stroke();

      frame = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(frame);
      canvas.removeEventListener("mouseenter", onEnter);
      canvas.removeEventListener("mouseleave", onLeave);
      canvas.removeEventListener("mousedown",  onDown);
      canvas.removeEventListener("mouseup",    onUp);
      canvas.removeEventListener("mousemove",  onMove);
    };
  }, [size]);

  return (
    <canvas
      ref={canvasRef}
      className="select-none"
      style={{ width: size, height: size, cursor: "crosshair" }}
    />
  );
}
