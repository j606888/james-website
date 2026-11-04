import { expect, test } from "vitest";
import { stationState } from "./stations";

test("stations before, at and after the active one", () => {
  expect(stationState(0, 2)).toBe("done");
  expect(stationState(2, 2)).toBe("current");
  expect(stationState(3, 2)).toBe("upcoming");
});

test("nothing active means everything upcoming", () => {
  expect(stationState(0, -1)).toBe("upcoming");
});

test("active index is clamped to the station count", () => {
  expect(stationState(6, 99, 7)).toBe("current");
  expect(stationState(5, 99, 7)).toBe("done");
  expect(stationState(0, -5, 7)).toBe("upcoming");
});
