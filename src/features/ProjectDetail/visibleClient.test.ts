import { expect, test } from "vitest";
import type { Project } from "@/data/projects";
import { projects } from "@/data/projects";
import { visibleClient } from "./visibleClient";

const base = projects.find((p) => p.slug === "eagletrade")!;

test("public client is shown", () => {
  expect(visibleClient(base)?.name).toBe("馬太網路");
});

test("non-public client is hidden", () => {
  const p: Project = { ...base, client: { ...base.client!, public: false } };
  expect(visibleClient(p)).toBeUndefined();
});

test("no client", () => {
  const p: Project = { ...base, client: undefined };
  expect(visibleClient(p)).toBeUndefined();
});
