import { describe, expect, it } from "vitest";
import { readFilters, readIds } from "./query";

describe("readFilters", () => {
  it("reads known values", () => {
    expect(readFilters({ health: "junk", meal: "soup", price: "15", time: "30", sort: "quickest" }))
      .toEqual({ filters: { health: "junk", meal: "soup", maxPrice: 1500, maxMinutes: 30 }, sort: "quickest" });
  });
  it("ignores unknown, repeated and empty values", () => {
    expect(readFilters({ health: "magic", meal: ["soup", "main"], price: "-5", time: "abc", sort: "" })).toEqual({ filters: {}, sort: "cheapest" });
    expect(readFilters({ meal: "toString", price: "16" })).toEqual({ filters: {}, sort: "cheapest" });
  });
});

it("reads each known id once", () => {
  expect(readIds("rice,egg,rice,unicorn,", ["egg", "rice"])).toEqual(["rice", "egg"]);
  expect(readIds(undefined, ["egg"])).toEqual([]);
  expect(readIds(["egg"], ["egg"])).toEqual([]);
});
