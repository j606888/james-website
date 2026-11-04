import { expect, test } from "vitest";
import { HONEYPOT_FIELD, isSpam, validateInquiry } from "./schema";

const good = {
  name: "  王小明 ",
  email: " ming@example.com ",
  projectType: "網站",
  budget: "NT$2–5 萬",
  timeline: "1–3 個月",
  message: " 想做一個預約網站 ",
};

test("empty form reports the three required fields", () => {
  const r = validateInquiry({});
  expect(r.ok).toBe(false);
  if (!r.ok) expect(r.errors).toEqual({ name: "請填寫稱呼", email: "請填寫 Email", message: "請簡單描述你的需求" });
});

test("whitespace-only counts as empty", () => {
  const r = validateInquiry({ name: "   ", email: " ", message: "\n\t" });
  expect(r.ok).toBe(false);
  if (!r.ok) expect(Object.keys(r.errors).sort()).toEqual(["email", "message", "name"]);
});

test("malformed email", () => {
  const r = validateInquiry({ ...good, email: "a@" });
  expect(r.ok).toBe(false);
  if (!r.ok) expect(r.errors.email).toBe("Email 格式看起來不對");
});

test("message longer than 5000 characters", () => {
  const r = validateInquiry({ ...good, message: "字".repeat(5001) });
  expect(r.ok).toBe(false);
  if (!r.ok) expect(r.errors.message).toBe("需求描述太長了，請精簡到 5000 字以內");
});

test("name longer than 100 characters", () => {
  const r = validateInquiry({ ...good, name: "a".repeat(101) });
  expect(r.ok).toBe(false);
  if (!r.ok) expect(r.errors.name).toBeTruthy();
});

test("unknown select values are dropped, not rejected", () => {
  const r = validateInquiry({ ...good, budget: "100萬", projectType: "<script>" });
  expect(r.ok).toBe(true);
  if (r.ok) {
    expect(r.data.budget).toBeUndefined();
    expect(r.data.projectType).toBeUndefined();
  }
});

test("valid input is trimmed", () => {
  const r = validateInquiry(good);
  expect(r).toEqual({
    ok: true,
    data: {
      name: "王小明",
      email: "ming@example.com",
      projectType: "網站",
      budget: "NT$2–5 萬",
      timeline: "1–3 個月",
      message: "想做一個預約網站",
    },
  });
});

test("honeypot", () => {
  expect(isSpam({ [HONEYPOT_FIELD]: "http://spam" })).toBe(true);
  expect(isSpam({ [HONEYPOT_FIELD]: "" })).toBe(false);
  expect(isSpam({})).toBe(false);
});

test("honeypot name won't attract browser or password-manager autofill", () => {
  expect(HONEYPOT_FIELD).not.toMatch(/company|organi[sz]ation|website|url|name|mail|phone|tel|address|city|zip/i);
});
