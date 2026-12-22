"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useOptimistic, useTransition } from "react";

/** Keeps choices in the address. The control changes at once; the results follow from the server. */
export function useQueryState(history: "push" | "replace") {
  const router = useRouter();
  const pathname = usePathname();
  const [query, show] = useOptimistic(useSearchParams().toString());
  const [pending, start] = useTransition();

  const set = (name: string, value: string) =>
    start(() => {
      const next = new URLSearchParams(query);
      if (value) next.set(name, value);
      else next.delete(name);
      show(next.toString());
      router[history](next.size > 0 ? `${pathname}?${next}` : pathname, { scroll: false });
    });

  return { params: new URLSearchParams(query), set, pending };
}
