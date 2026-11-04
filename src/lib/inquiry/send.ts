import type { Inquiry } from "./schema";

type Env = Record<string, string | undefined>;

const DEFAULT_TO = "j606888@gmail.com";
const DEFAULT_FROM = "丁丁接案網站 <onboarding@resend.dev>";

function render(inquiry: Inquiry): string {
  return [
    `稱呼：${inquiry.name}`,
    `Email：${inquiry.email}`,
    `專案類型：${inquiry.projectType ?? "未填"}`,
    `預算區間：${inquiry.budget ?? "未填"}`,
    `希望時程：${inquiry.timeline ?? "未填"}`,
    "",
    "需求描述：",
    inquiry.message,
  ].join("\n");
}

/** 寄出需求。INQUIRY_TRANSPORT=log 時只記錄不寄信（本機與測試用）。 */
export async function sendInquiry(
  inquiry: Inquiry,
  env: Env = process.env,
  fetchImpl: typeof fetch = fetch,
): Promise<{ ok: boolean }> {
  if (env.INQUIRY_TRANSPORT === "log") {
    console.info("[inquiry] log transport, not sending:", inquiry.name, inquiry.projectType ?? "-");
    return { ok: true };
  }
  if (!env.RESEND_API_KEY) {
    console.error("[inquiry] RESEND_API_KEY is not set");
    return { ok: false };
  }
  try {
    const res = await fetchImpl("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: env.INQUIRY_FROM || DEFAULT_FROM,
        to: env.INQUIRY_TO || DEFAULT_TO,
        reply_to: inquiry.email,
        subject: `新需求：${inquiry.name}（${inquiry.projectType ?? "未指定"}）`,
        text: render(inquiry),
      }),
    });
    if (!res.ok) {
      console.error("[inquiry] Resend responded", res.status);
      return { ok: false };
    }
    return { ok: true };
  } catch (e) {
    console.error("[inquiry] Resend request failed", e instanceof Error ? e.name : "unknown");
    return { ok: false };
  }
}
