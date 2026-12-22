import { expect, it } from "vitest";
import { readServings } from "./servings";

it.each([["1", 1], ["4", 4], ["12", 12], ["0", 2], ["13", 2], ["-3", 2], ["2.5", 2], ["abc", 2], ["", 2], [undefined, 2], [["3", "4"], 2]])(
  "reads %s as %s", (value, expected) => expect(readServings(value)).toBe(expected));
