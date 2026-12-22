import { expect, it } from "vitest";
import { offer } from "./fixtures";
import { isValidOffer, tbilisiDate } from "./offers";

const ending = offer("x", 100, { seenOn: "2026-12-20", endsOn: "2026-12-22" });

it("keeps an offer until the end of its last day in Tbilisi", () => {
  expect(isValidOffer(ending, tbilisiDate(new Date("2026-12-22T19:59:00Z")))).toBe(true);
  expect(isValidOffer(ending, tbilisiDate(new Date("2026-12-22T20:01:00Z")))).toBe(false);
});

it("drops a price not seen for more than 7 days", () => {
  expect(isValidOffer(offer("x", 100, { seenOn: "2026-12-15" }), "2026-12-22")).toBe(true);
  expect(isValidOffer(offer("x", 100, { seenOn: "2026-12-14" }), "2026-12-22")).toBe(false);
  expect(isValidOffer(offer("x", 100, { seenOn: "2026-12-28" }), "2027-01-04")).toBe(true);
});
