import { afterEach, expect, test, vi } from "vitest";
import { sendInquiry } from "./send";
import type { Inquiry } from "./schema";

const inquiry: Inquiry = { name: "王小明", email: "ming@example.com", projectType: "網站", message: "想做網站" };
const env = {
  RESEND_API_KEY: "re_test",
  INQUIRY_TO: "j606888@gmail.com",
  INQUIRY_FROM: "丁丁接案網站 <onboarding@resend.dev>",
  INQUIRY_TRANSPORT: "resend",
};

afterEach(() => vi.restoreAllMocks());

test("log transport never calls fetch", async () => {
  vi.spyOn(console, "info").mockImplementation(() => {});
  const fetchImpl = vi.fn();
  expect(await sendInquiry(inquiry, { INQUIRY_TRANSPORT: "log" }, fetchImpl)).toEqual({ ok: true });
  expect(fetchImpl).not.toHaveBeenCalled();
});

test("resend transport posts the email", async () => {
  const fetchImpl = vi.fn().mockResolvedValue(new Response("{}", { status: 200 }));
  expect(await sendInquiry(inquiry, env, fetchImpl)).toEqual({ ok: true });
  const [url, init] = fetchImpl.mock.calls[0];
  expect(url).toBe("https://api.resend.com/emails");
  expect(init.headers.Authorization).toBe("Bearer re_test");
  const body = JSON.parse(init.body);
  expect(body.to).toBe("j606888@gmail.com");
  expect(body.from).toBe("丁丁接案網站 <onboarding@resend.dev>");
  expect(body.reply_to).toBe("ming@example.com");
  expect(body.subject).toBe("新需求：王小明（網站）");
  expect(body.text).toContain("想做網站");
});

test("subject falls back when no project type", async () => {
  const fetchImpl = vi.fn().mockResolvedValue(new Response("{}", { status: 200 }));
  await sendInquiry({ ...inquiry, projectType: undefined }, env, fetchImpl);
  expect(JSON.parse(fetchImpl.mock.calls[0][1].body).subject).toBe("新需求：王小明（未指定）");
});

test("missing API key fails without calling fetch", async () => {
  vi.spyOn(console, "error").mockImplementation(() => {});
  const fetchImpl = vi.fn();
  expect(await sendInquiry(inquiry, { ...env, RESEND_API_KEY: "" }, fetchImpl)).toEqual({ ok: false });
  expect(fetchImpl).not.toHaveBeenCalled();
});

test("non-2xx response fails", async () => {
  vi.spyOn(console, "error").mockImplementation(() => {});
  const fetchImpl = vi.fn().mockResolvedValue(new Response("nope", { status: 500 }));
  expect(await sendInquiry(inquiry, env, fetchImpl)).toEqual({ ok: false });
});

test("network error fails", async () => {
  vi.spyOn(console, "error").mockImplementation(() => {});
  const fetchImpl = vi.fn().mockRejectedValue(new Error("boom"));
  expect(await sendInquiry(inquiry, env, fetchImpl)).toEqual({ ok: false });
});

test("errors are logged without the message content", async () => {
  const err = vi.spyOn(console, "error").mockImplementation(() => {});
  const fetchImpl = vi.fn().mockResolvedValue(new Response("nope", { status: 422 }));
  await sendInquiry(inquiry, env, fetchImpl);
  const logged = JSON.stringify(err.mock.calls);
  expect(logged).toContain("422");
  expect(logged).not.toContain("想做網站");
  expect(logged).not.toContain("ming@example.com");
});
