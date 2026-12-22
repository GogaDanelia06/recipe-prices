import type { ReactNode } from "react";
import { BASES, LOOKS, type Shape } from "./looks";

const MAX_FOODS = 6;
const RING = 46;
const around = (count: number, radius: number, start = 0) =>
  Array.from({ length: count }, (_, i) => {
    const angle = start + (i / count) * Math.PI * 2;
    return { x: Math.cos(angle) * radius, y: Math.sin(angle) * radius, turn: (angle * 180) / Math.PI, i };
  });
// Rounded, so the server and the browser print the same text.
const n = (value: number) => value.toFixed(1);

export const DRAW: Record<Shape, (color: string, inner: string) => ReactNode> = {
  rounds: (color, inner) => [-1, 0, 1].map((k) => (
    <g key={k} transform={`translate(${k * 15} ${n(Math.abs(k) * 5)})`}>
      <circle r="17" fill={color} /><circle r="13.5" fill={inner} /><circle r="3" fill={color} opacity=".35" />
    </g>
  )),
  dots: (color, inner) => [...around(7, 20), ...around(5, 10, 0.4), { x: 0, y: 0, turn: 0, i: 0 }].map((p, k) => (
    <circle key={k} cx={n(p.x)} cy={n(p.y)} r="7.5" fill={k % 3 ? color : inner} />
  )),
  leaves: (color, inner) => around(4, 9, 0.5).map((p) => (
    <g key={p.i} transform={`translate(${n(p.x)} ${n(p.y)}) rotate(${n(p.turn)})`}>
      <path d="M-6 0C2-14 18-13 27 0 18 13 2 14-6 0Z" fill={color} /><path d="M-4 0H24" stroke={inner} strokeWidth="1.8" />
    </g>
  )),
  strips: (color, inner) => [-1.5, -0.5, 0.5, 1.5].map((k) => (
    <g key={k} transform={`rotate(18) translate(${n(k * 13)} 0)`}>
      <rect x="-7.5" y="-25" width="15" height="50" rx="7" fill={color} />
      <path d="M-5-12 5-7M-5 0 5 5M-5 12 5 17" stroke={inner} strokeWidth="2.6" strokeLinecap="round" />
    </g>
  )),
  halves: (color, inner) => [-1, 1].map((k) => (
    <g key={k} transform={`translate(${k * 13} ${k * 6}) rotate(${k * 20})`}>
      <ellipse rx="16" ry="20" fill={color} /><circle r="9" cy="1" fill={inner} />
    </g>
  )),
  chunks: (color, inner) => [...around(5, 18), { x: 0, y: 0, turn: 30, i: 5 }].map((p) => (
    <g key={p.i} transform={`translate(${n(p.x)} ${n(p.y)}) rotate(${n(p.turn)})`}>
      <rect x="-9" y="-8" width="18" height="16" rx="4" fill={color} /><path d="M-5 5H5" stroke={inner} strokeWidth="2.4" strokeLinecap="round" />
    </g>
  )),
};

/** A bowl seen from above, drawn from what is really in the recipe. */
export function Bowl({ ingredientIds, className }: { ingredientIds: string[]; className?: string }) {
  const base = BASES.find(([id]) => ingredientIds.includes(id))?.[1] ?? "#e8d9b8";
  const foods = ingredientIds.filter((id) => LOOKS[id]).slice(0, MAX_FOODS);
  const places = foods.length > 1 ? around(foods.length, RING, -Math.PI / 2) : [{ x: 0, y: 0, turn: 0, i: 0 }];
  return (
    <svg className={className} viewBox="-112 -112 224 224" aria-hidden>
      <circle r="106" fill="#8a5129" /><circle r="102" fill="#b87843" /><circle r="93" fill="#6f3f1e" /><circle r="90" fill={base} />
      {foods.map((id, i) => {
        const { shape, color, inner } = LOOKS[id]!;
        return <g key={id} transform={`translate(${n(places[i]!.x)} ${n(places[i]!.y)})`}>{DRAW[shape](color, inner)}</g>;
      })}
    </svg>
  );
}
