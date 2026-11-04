"use server";

import { isSpam, validateInquiry, type Inquiry, type InquiryErrors } from "@/lib/inquiry/schema";
import { sendInquiry } from "@/lib/inquiry/send";

export type FormState = {
  status: "idle" | "success" | "error" | "invalid";
  errors?: InquiryErrors;
  values?: Partial<Record<keyof Inquiry, string>>;
};

const FIELDS = ["name", "email", "projectType", "budget", "timeline", "message"] as const;

export async function submitInquiry(_prev: FormState, formData: FormData): Promise<FormState> {
  const raw: Record<string, string> = {};
  for (const [key, value] of formData.entries()) if (typeof value === "string") raw[key] = value;

  // 機器人：假裝成功，不寄信
  if (isSpam(raw)) return { status: "success" };

  const result = validateInquiry(raw);
  if (!result.ok) {
    const values = Object.fromEntries(FIELDS.map((f) => [f, raw[f] ?? ""]));
    return { status: "invalid", errors: result.errors, values };
  }

  const sent = await sendInquiry(result.data);
  if (!sent.ok) return { status: "error", values: result.data };
  return { status: "success" };
}
