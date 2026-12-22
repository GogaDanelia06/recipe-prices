import * as THREE from "three";
import { random } from "./random";

type Draw = (ctx: CanvasRenderingContext2D, size: number) => void;

function canvasTexture(draw: Draw, size = 512): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("2D canvas is unavailable");
  draw(ctx, size);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

function disc(ctx: CanvasRenderingContext2D, size: number, radius: number, color: string) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(size / 2, size / 2, (radius * size) / 2, 0, Math.PI * 2);
  ctx.fill();
}

function seed(ctx: CanvasRenderingContext2D, x: number, y: number, angle: number, l: number, w: number, color: string) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(0, 0, l, w, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export const woodTexture = () =>
  canvasTexture((ctx, s) => {
    ctx.fillStyle = "#a8683a";
    ctx.fillRect(0, 0, s, s);
    for (let i = 0; i < 420; i++) {
      const y = random() * s;
      const dark = random() > 0.45;
      ctx.strokeStyle = dark ? `rgba(84,42,16,${0.08 + random() * 0.22})` : `rgba(226,164,104,${0.06 + random() * 0.2})`;
      ctx.lineWidth = 0.6 + random() * 3;
      const wave = 2 + random() * 5;
      const phase = random() * 6;
      ctx.beginPath();
      // Whole periods across the width, so the grain meets itself around the bowl.
      for (let x = 0; x <= s; x += 8) ctx.lineTo(x, y + Math.sin((x / s) * Math.PI * 4 + phase) * wave);
      ctx.stroke();
    }
  });

export const tomatoFace = () =>
  canvasTexture((ctx, s) => {
    disc(ctx, s, 1.02, "#c8210f");
    disc(ctx, s, 0.88, "#e4442a");
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2 + 0.4;
      const x = s / 2 + Math.cos(a) * s * 0.21;
      const y = s / 2 + Math.sin(a) * s * 0.21;
      seed(ctx, x, y, a + Math.PI / 2, s * 0.17, s * 0.115, "#c93413");
      seed(ctx, x, y, a + Math.PI / 2, s * 0.14, s * 0.088, "#dd6a24");
      for (let k = 0; k < 9; k++) {
        const b = random() * Math.PI * 2;
        seed(ctx, x + Math.cos(b) * s * 0.075, y + Math.sin(b) * s * 0.065, b, s * 0.021, s * 0.012, "#f6d183");
      }
    }
    disc(ctx, s, 0.13, "#f0785a");
  });

export const cucumberFace = () =>
  canvasTexture((ctx, s) => {
    disc(ctx, s, 1.02, "#3c7a2a");
    disc(ctx, s, 0.93, "#a9d179");
    disc(ctx, s, 0.86, "#d3e9ae");
    disc(ctx, s, 0.56, "#c0dd92");
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      const r = s * (i % 2 ? 0.2 : 0.145);
      seed(ctx, s / 2 + Math.cos(a) * r, s / 2 + Math.sin(a) * r, a, s * 0.036, s * 0.014, "#edf5cf");
    }
    ctx.strokeStyle = "rgba(240,248,214,.9)";
    ctx.lineWidth = s * 0.014;
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(s / 2, s / 2);
      ctx.lineTo(s / 2 + Math.cos(a) * s * 0.27, s / 2 + Math.sin(a) * s * 0.27);
      ctx.stroke();
    }
  });

export const lemonFace = () =>
  canvasTexture((ctx, s) => {
    disc(ctx, s, 1.02, "#f2c21c");
    disc(ctx, s, 0.93, "#fdf6d3");
    const parts = 9;
    for (let i = 0; i < parts; i++) {
      ctx.save();
      ctx.translate(s / 2, s / 2);
      ctx.rotate((i / parts) * Math.PI * 2);
      const half = Math.PI / parts - 0.045;
      const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, s * 0.42);
      gradient.addColorStop(0, "#fbe37c");
      gradient.addColorStop(1, "#f4c92e");
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.moveTo(s * 0.035, 0);
      ctx.lineTo(Math.cos(half) * s * 0.39, Math.sin(half) * s * 0.39);
      ctx.quadraticCurveTo(s * 0.445, 0, Math.cos(half) * s * 0.39, -Math.sin(half) * s * 0.39);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "rgba(255,246,190,.6)";
      for (let k = 0; k < 14; k++) {
        const a = (random() - 0.5) * half * 1.5;
        const r = s * (0.13 + random() * 0.18);
        ctx.lineWidth = 1 + random() * 2.5;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
        ctx.lineTo(Math.cos(a) * (r + s * 0.07), Math.sin(a) * (r + s * 0.07));
        ctx.stroke();
      }
      ctx.restore();
    }
  });

export const leafTexture = () =>
  canvasTexture((ctx, s) => {
    const base = ctx.createLinearGradient(0, 0, s, 0);
    base.addColorStop(0, "#3f8a22");
    base.addColorStop(0.5, "#6cb03a");
    base.addColorStop(1, "#3f8a22");
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, s, s);
    ctx.strokeStyle = "rgba(196,226,130,.75)";
    ctx.lineCap = "round";
    ctx.lineWidth = s * 0.026;
    ctx.beginPath();
    ctx.moveTo(s / 2, s);
    ctx.lineTo(s / 2, 0);
    ctx.stroke();
    for (let i = 0; i < 8; i++) {
      const y = s * (0.95 - i * 0.115);
      for (const side of [-1, 1]) {
        ctx.lineWidth = s * 0.009;
        ctx.beginPath();
        ctx.moveTo(s / 2, y);
        ctx.quadraticCurveTo(s / 2 + side * s * 0.28, y - s * 0.05, s / 2 + side * s * 0.47, y - s * 0.17);
        ctx.stroke();
      }
    }
  });

export const glowTexture = () =>
  canvasTexture((ctx, s) => {
    const g = ctx.createRadialGradient(s / 2, s / 2, s * 0.1, s / 2, s / 2, s / 2);
    g.addColorStop(0, "rgba(30,20,10,.5)");
    g.addColorStop(0.55, "rgba(30,20,10,.26)");
    g.addColorStop(1, "rgba(30,20,10,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, s, s);
  }, 256);
