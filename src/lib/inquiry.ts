// 「有想法直接聊」的表單：選項、驗證和通知信內容。表單元件和 /api/inquiry 共用這一份。

export const INQUIRY_KINDS = [
  { id: "website", label: "網站／官網" },
  { id: "backend", label: "後台系統" },
  { id: "app", label: "App" },
  { id: "game", label: "遊戲" },
  { id: "ai", label: "用 AI 優化介面" },
  { id: "unsure", label: "還不確定" },
] as const;

export type InquiryKind = (typeof INQUIRY_KINDS)[number]["id"];

export const LIMITS = { idea: 2000, name: 40, contact: 120 } as const;

/** 送出太快（打開不到幾秒就送）多半是機器人。 */
export const MIN_FILL_MS = 3000;

export type Inquiry = { kinds: InquiryKind[]; idea: string; name: string; contact: string };

export type InquiryInput = {
  kinds?: unknown;
  idea?: unknown;
  name?: unknown;
  contact?: unknown;
  /** 隱藏欄位，真人看不到也不會填；有值就是機器人。 */
  website?: unknown;
  /** 表單打開後經過的毫秒數。 */
  elapsed?: unknown;
};

export type FieldErrors = Partial<Record<"kinds" | "idea" | "name" | "contact", string>>;

export type ValidateResult =
  | { ok: true; inquiry: Inquiry }
  | { ok: false; errors: FieldErrors }
  | { ok: false; bot: true };

const KIND_IDS = new Set<string>(INQUIRY_KINDS.map((k) => k.id));
const text = (v: unknown) => (typeof v === "string" ? v.trim() : "");

export function validateInquiry(input: InquiryInput): ValidateResult {
  if (text(input.website)) return { ok: false, bot: true };
  if (typeof input.elapsed === "number" && input.elapsed < MIN_FILL_MS) return { ok: false, bot: true };

  const kinds = Array.isArray(input.kinds)
    ? [...new Set(input.kinds.filter((k): k is InquiryKind => typeof k === "string" && KIND_IDS.has(k)))]
    : [];
  const idea = text(input.idea);
  const name = text(input.name);
  const contact = text(input.contact);

  const errors: FieldErrors = {};
  if (kinds.length === 0) errors.kinds = "選一個最接近的，不確定就選「還不確定」";
  if (!idea) errors.idea = "寫一兩句就好，例如現在遇到什麼麻煩";
  else if (idea.length > LIMITS.idea) errors.idea = `最多 ${LIMITS.idea} 字`;
  if (!name) errors.name = "怎麼稱呼你？";
  else if (name.length > LIMITS.name) errors.name = `最多 ${LIMITS.name} 字`;
  if (!contact) errors.contact = "留一個聯絡方式，我才找得到你";
  else if (contact.length > LIMITS.contact) errors.contact = `最多 ${LIMITS.contact} 字`;

  return Object.keys(errors).length ? { ok: false, errors } : { ok: true, inquiry: { kinds, idea, name, contact } };
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** 對方留的是 Email 的話，通知信直接按回覆就能寄給他。 */
export function replyToOf(contact: string): string | undefined {
  return EMAIL_RE.test(contact) ? contact : undefined;
}

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export function inquiryEmail(q: Inquiry) {
  const kinds = q.kinds.map((id) => INQUIRY_KINDS.find((k) => k.id === id)!.label).join("、");
  const rows: [string, string][] = [
    ["想做什麼", kinds],
    ["怎麼稱呼", q.name],
    ["聯絡方式", q.contact],
  ];
  const subject = `網站新詢問：${q.name}（${kinds}）`;
  const textBody = [...rows.map(([k, v]) => `${k}：${v}`), "", "想法：", q.idea].join("\n");
  const html = `<div style="font:15px/1.7 -apple-system,'PingFang TC',sans-serif;color:#111">
${rows.map(([k, v]) => `<p style="margin:0 0 6px"><b>${k}：</b>${escapeHtml(v)}</p>`).join("\n")}
<p style="margin:16px 0 6px"><b>想法：</b></p>
<p style="margin:0;white-space:pre-wrap">${escapeHtml(q.idea)}</p>
</div>`;
  return { subject, text: textBody, html };
}
