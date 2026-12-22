import { DRAW } from "./Bowl";
import { JARS, LOOKS } from "./looks";

/** One food, drawn on its own. Decorative: the name is always next to it. */
export function FoodPicture({ ingredientId, className }: { ingredientId: string; className?: string }) {
  const look = LOOKS[ingredientId];
  return (
    <svg className={className} viewBox="-44 -44 88 88" aria-hidden>
      {look ? DRAW[look.shape](look.color, look.inner) : (
        <>
          <rect x="-15" y="-32" width="30" height="10" rx="3" fill="#8a5129" />
          <rect x="-21" y="-23" width="42" height="54" rx="9" fill="#fff" stroke="#d8d1c0" strokeWidth="2" />
          <path d="M-18-10H18V22Q18 28 12 28H-12Q-18 28-18 22Z" fill={JARS[ingredientId] ?? "#e8d9b8"} />
          <rect x="-13" y="0" width="26" height="14" rx="3" fill="#fff" opacity=".85" />
        </>
      )}
    </svg>
  );
}
