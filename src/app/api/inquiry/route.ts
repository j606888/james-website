import { CONTACT } from "@/content/site";
import { inquiryEmail, replyToOf, validateInquiry, type InquiryInput } from "@/lib/inquiry";

// 收「有想法直接聊」表單，用 Resend 寄通知信給丁丁。
// 需要的環境變數：RESEND_API_KEY、INQUIRY_FROM（例如「丁丁網站 <hello@j606888.com>」，網域要先在 Resend 驗證）、
// INQUIRY_TO（收件人，沒設就寄到網站上公開的 Email）。

export async function POST(req: Request) {
  let input: InquiryInput;
  try {
    input = await req.json();
  } catch {
    return Response.json({ error: "bad_request" }, { status: 400 });
  }

  const result = validateInquiry(input);
  // 機器人：假裝成功，不讓它知道被擋下來。
  if (!result.ok && "bot" in result) return Response.json({ ok: true });
  if (!result.ok) return Response.json({ error: "invalid", errors: result.errors }, { status: 422 });

  const key = process.env.RESEND_API_KEY;
  const from = process.env.INQUIRY_FROM;
  const to = process.env.INQUIRY_TO || CONTACT.email;
  if (!key || !from) {
    console.error("[inquiry] RESEND_API_KEY or INQUIRY_FROM is not set");
    return Response.json({ error: "unavailable" }, { status: 503 });
  }

  const mail = inquiryEmail(result.inquiry);
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from, to: [to], reply_to: replyToOf(result.inquiry.contact), ...mail }),
  });
  if (!res.ok) {
    console.error("[inquiry] Resend failed", res.status, await res.text());
    return Response.json({ error: "send_failed" }, { status: 502 });
  }
  return Response.json({ ok: true });
}
