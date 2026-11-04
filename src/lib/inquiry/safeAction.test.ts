import { expect, test } from "vitest";
import { withFailureFallback } from "./safeAction";

type S = { status: string; values?: Record<string, string> };

const fd = () => {
  const f = new FormData();
  f.set("name", "王小明");
  f.set("projectType", "App");
  f.set("company_website", "");
  return f;
};

test("passes through the action's result", async () => {
  const action = withFailureFallback<S>(async () => ({ status: "success" }), ["name"]);
  expect(await action({ status: "idle" }, fd())).toEqual({ status: "success" });
});

test("a rejected action becomes an error state that keeps the typed values", async () => {
  const action = withFailureFallback<S>(async () => {
    throw new TypeError("Failed to fetch");
  }, ["name", "projectType"]);
  expect(await action({ status: "idle" }, fd())).toEqual({
    status: "error",
    values: { name: "王小明", projectType: "App" },
  });
});
