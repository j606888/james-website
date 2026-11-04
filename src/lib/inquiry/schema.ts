// 需求表單欄位與選項取自規格第 4 節「需求表單欄位」。

export const PROJECT_TYPES = ["網站", "App", "後台系統", "LINE 機器人", "AI 顧問或教學", "還不確定"] as const;
export const BUDGETS = ["NT$2–5 萬", "5–10 萬", "10 萬以上", "還不確定"] as const;
export const TIMELINES = ["1 個月內", "1–3 個月", "不急"] as const;

export const HONEYPOT_FIELD = "company_website";
export const MESSAGE_MAX = 5000;
export const NAME_MAX = 100;

export type Inquiry = {
  name: string;
  email: string;
  projectType?: string;
  budget?: string;
  timeline?: string;
  message: string;
};

export type InquiryErrors = Partial<Record<keyof Inquiry, string>>;

type Raw = Record<string, string | undefined>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const pick = (value: string | undefined, options: readonly string[]) => {
  const v = value?.trim();
  return v && options.includes(v) ? v : undefined;
};

export function validateInquiry(form: Raw): { ok: true; data: Inquiry } | { ok: false; errors: InquiryErrors } {
  const name = form.name?.trim() ?? "";
  const email = form.email?.trim() ?? "";
  const message = form.message?.trim() ?? "";
  const errors: InquiryErrors = {};

  if (!name) errors.name = "請填寫稱呼";
  else if (name.length > NAME_MAX) errors.name = `稱呼太長了，請精簡到 ${NAME_MAX} 字以內`;

  if (!email) errors.email = "請填寫 Email";
  else if (!EMAIL.test(email)) errors.email = "Email 格式看起來不對";

  if (!message) errors.message = "請簡單描述你的需求";
  else if (message.length > MESSAGE_MAX) errors.message = `需求描述太長了，請精簡到 ${MESSAGE_MAX} 字以內`;

  if (Object.keys(errors).length) return { ok: false, errors };

  const projectType = pick(form.projectType, PROJECT_TYPES);
  const budget = pick(form.budget, BUDGETS);
  const timeline = pick(form.timeline, TIMELINES);
  return {
    ok: true,
    data: {
      name,
      email,
      ...(projectType && { projectType }),
      ...(budget && { budget }),
      ...(timeline && { timeline }),
      message,
    },
  };
}

export function isSpam(form: Raw): boolean {
  return Boolean(form[HONEYPOT_FIELD]?.trim());
}
