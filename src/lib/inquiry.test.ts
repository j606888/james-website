import { describe, expect, it } from "vitest";
import { inquiryEmail, replyToOf, validateInquiry } from "./inquiry";

const good = { kinds: ["website", "ai"], idea: "想做舞蹈教室官網", name: "小美", contact: "line: mei123", website: "", elapsed: 20000 };

describe("validateInquiry", () => {
  it("accepts a filled form and trims it", () => {
    const r = validateInquiry({ ...good, name: "  小美 " });
    expect(r).toEqual({ ok: true, inquiry: { kinds: ["website", "ai"], idea: "想做舞蹈教室官網", name: "小美", contact: "line: mei123" } });
  });

  it("reports every missing field", () => {
    const r = validateInquiry({ kinds: [], idea: " ", name: "", contact: "" });
    expect(r.ok).toBe(false);
    expect(Object.keys("errors" in r ? r.errors : {})).toEqual(["kinds", "idea", "name", "contact"]);
  });

  it("drops unknown or repeated kinds", () => {
    const r = validateInquiry({ ...good, kinds: ["game", "game", "hack"] });
    expect(r.ok && r.inquiry.kinds).toEqual(["game"]);
  });

  it("flags bots by the hidden field or a too-fast submit", () => {
    expect(validateInquiry({ ...good, website: "http://spam" })).toEqual({ ok: false, bot: true });
    expect(validateInquiry({ ...good, elapsed: 500 })).toEqual({ ok: false, bot: true });
  });

  it("rejects text over the limits", () => {
    const r = validateInquiry({ ...good, idea: "字".repeat(2001) });
    expect(!r.ok && "errors" in r && r.errors.idea).toBeTruthy();
  });
});

describe("inquiry email", () => {
  it("escapes what the visitor typed", () => {
    const r = validateInquiry({ ...good, idea: "<script>alert(1)</script>" });
    if (!r.ok) throw new Error("should be valid");
    const mail = inquiryEmail(r.inquiry);
    expect(mail.subject).toBe("網站新詢問：小美（網站／官網、用 AI 優化介面）");
    expect(mail.html).not.toContain("<script>");
    expect(mail.text).toContain("<script>");
  });

  it("replies straight to an email contact only", () => {
    expect(replyToOf("mei@example.com")).toBe("mei@example.com");
    expect(replyToOf("0912345678")).toBeUndefined();
  });
});
