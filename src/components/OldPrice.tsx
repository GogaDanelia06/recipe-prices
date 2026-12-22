import { oldPayOf, type Choice } from "@/domain/cost";
import { formatLari } from "@/domain/money";

export function OldPrice({ choice }: { choice: Choice }) {
  const old = oldPayOf(choice);
  return old === null ? null : <s>{formatLari(old)}</s>;
}
