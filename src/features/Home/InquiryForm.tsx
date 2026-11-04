"use client";

import { useActionState, useEffect, useRef } from "react";
import { submitInquiry, type FormState } from "@/app/actions/inquiry";
import { withFailureFallback } from "@/lib/inquiry/safeAction";
import { BUDGETS, HONEYPOT_FIELD, MESSAGE_MAX, PROJECT_TYPES, TIMELINES } from "@/lib/inquiry/schema";

const FIELDS = ["name", "email", "projectType", "budget", "timeline", "message"] as const;
const safeSubmit = withFailureFallback<FormState>(submitInquiry, FIELDS);

export const SUCCESS_MESSAGE = "收到了！我通常會在 1–2 個工作天內回覆你。";
export const ERROR_MESSAGE = "送出失敗了，可以直接寄信到 j606888@gmail.com 或用 LINE 找我。";

const field =
  "w-full rounded-[3px] border-2 border-board bg-white px-3 py-3 text-base text-ink placeholder:text-ink-muted/70 focus:outline-none focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-cta aria-[invalid=true]:border-line-website";
const labelCls = "flex items-baseline gap-2 text-base font-black";

const Required = () => <span className="text-sm font-bold text-line-website">必填</span>;

const ErrorText = ({ id, text }: { id: string; text?: string }) =>
  text ? (
    <p id={id} className="text-sm font-bold text-line-website">
      {text}
    </p>
  ) : null;

const InquiryForm = () => {
  const [state, action, pending] = useActionState<FormState, FormData>(safeSubmit, { status: "idle" });
  const formRef = useRef<HTMLFormElement>(null);
  const v = state.values ?? {};
  const e = state.errors ?? {};

  // 驗證失敗時把焦點移到第一個有錯的欄位
  useEffect(() => {
    if (state.status !== "invalid") return;
    formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
  }, [state]);

  if (state.status === "success") {
    return (
      <div role="status" className="flex flex-col gap-3 rounded-[4px] bg-board p-6 text-on-board md:p-8">
        <p className="text-2xl font-black">{SUCCESS_MESSAGE}</p>
      </div>
    );
  }

  const invalid = (name: keyof typeof e) => (e[name] ? { "aria-invalid": true, "aria-describedby": `${name}-error` } : {});

  return (
    <form ref={formRef} action={action} noValidate className="flex flex-col gap-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="name" className={labelCls}>
            稱呼 <Required />
          </label>
          <input id="name" name="name" required autoComplete="name" defaultValue={v.name} className={field} {...invalid("name")} />
          <ErrorText id="name-error" text={e.name} />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="email" className={labelCls}>
            Email <Required />
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            inputMode="email"
            defaultValue={v.email}
            className={field}
            {...invalid("email")}
          />
          <ErrorText id="email-error" text={e.email} />
        </div>
      </div>
      <div className="grid gap-6 sm:grid-cols-3">
        {(
          [
            ["projectType", "專案類型", PROJECT_TYPES],
            ["budget", "預算區間", BUDGETS],
            ["timeline", "希望時程", TIMELINES],
          ] as const
        ).map(([name, label, options]) => (
          <div key={name} className="flex flex-col gap-2">
            <label htmlFor={name} className={labelCls}>
              {label}
            </label>
            <div className="relative">
              {/* key：React 19 在 action 後會 reset 表單，select 要重新掛載才會回到使用者選的值 */}
              <select
                key={`${name}:${v[name] ?? ""}`}
                id={name}
                name={name}
                defaultValue={v[name] ?? ""}
                className={`${field} appearance-none pr-10`}
              >
                <option value="">請選擇</option>
                {options.map((o) => (
                  <option key={o} value={o}>
                    {o}
                  </option>
                ))}
              </select>
              <svg
                aria-hidden
                width="14"
                height="9"
                viewBox="0 0 14 9"
                className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2"
              >
                <path d="M1 1l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2.5" />
              </svg>
            </div>
          </div>
        ))}
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="message" className={labelCls}>
          需求描述 <Required />
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={6}
          maxLength={MESSAGE_MAX + 500}
          placeholder="想做什麼、給誰用、有沒有參考的網站或 App"
          defaultValue={v.message}
          className={`${field} resize-y`}
          {...invalid("message")}
        />
        <ErrorText id="message-error" text={e.message} />
      </div>
      {/* 給機器人的陷阱欄位：人看不到也不會用 Tab 跳進來 */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={HONEYPOT_FIELD}>請勿填寫</label>
        <input id={HONEYPOT_FIELD} name={HONEYPOT_FIELD} tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>
      {state.status === "error" && (
        <p role="alert" className="rounded-[3px] bg-cta px-4 py-3 font-bold text-board">
          {ERROR_MESSAGE}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="flex h-14 items-center justify-center whitespace-nowrap rounded-[3px] bg-cta px-8 text-lg font-black text-board transition-[filter] hover:brightness-95 disabled:cursor-wait disabled:opacity-70 sm:self-start"
      >
        {pending ? "送出中…" : "送出需求"}
      </button>
    </form>
  );
};

export default InquiryForm;
