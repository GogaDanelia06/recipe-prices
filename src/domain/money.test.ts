import { expect, it } from "vitest";
import { formatLari, parseLari } from "./money";

it.each([[1240, "12.40₾"], [5, "0.05₾"], [399, "3.99₾"], [0, "0.00₾"]])("formats %i tetri", (tetri, text) => {
  expect(formatLari(tetri)).toBe(text);
});

it.each([["15", 1500], ["15,5", 1550], ["15.50", 1550], [" 15 ₾ ", 1500], ["", null], ["0", null], ["-3", null], ["abc", null], ["1e5", null], ["99999999", null]])(
  "reads %j as %j", (input, tetri) => {
    expect(parseLari(input)).toBe(tetri);
  });
