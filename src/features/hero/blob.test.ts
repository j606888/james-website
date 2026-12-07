import { describe, expect, it } from "vitest";
import { pickBlob } from "./blob";

describe("pickBlob", () => {
  it("honours ?blob=a1 and ?blob=a4", () => {
    expect(pickBlob("?blob=a1", () => 0.9)).toBe("a1");
    expect(pickBlob("?blob=a4", () => 0.1)).toBe("a4");
  });
  it("picks at random otherwise, including for unknown values", () => {
    expect(pickBlob("", () => 0.1)).toBe("a1");
    expect(pickBlob("", () => 0.9)).toBe("a4");
    expect(pickBlob("?blob=zz", () => 0.9)).toBe("a4");
  });
});
