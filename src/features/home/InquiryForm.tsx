"use client";
import { useRef, useState, type FormEvent } from "react";
import { CONTACT } from "@/content/site";
import { INQUIRY_KINDS, LIMITS, validateInquiry, type FieldErrors, type InquiryKind } from "@/lib/inquiry";

type Status = "idle" | "sending" | "sent" | "failed";

export default function InquiryForm() {
  const [kinds, setKinds] = useState<InquiryKind[]>([]);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const openedAt = useRef(0);
  const touch = () => {
    if (!openedAt.current) openedAt.current = Date.now();
  };

  const toggle = (id: InquiryKind) => {
    touch();
    setKinds((ks) => (ks.includes(id) ? ks.filter((k) => k !== id) : [...ks, id]));
    setErrors((e) => ({ ...e, kinds: undefined }));
  };

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const input = {
      kinds,
      idea: f.get("idea"),
      name: f.get("name"),
      contact: f.get("contact"),
      website: f.get("website"),
      elapsed: openedAt.current ? Date.now() - openedAt.current : 0,
    };
    const checked = validateInquiry({ ...input, website: "", elapsed: undefined });
    if (!checked.ok && "errors" in checked) {
      setErrors(checked.errors);
      const first = Object.keys(checked.errors)[0];
      e.currentTarget.querySelector<HTMLElement>(`[data-field="${first}"]`)?.focus();
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok) return setStatus("sent");
      if (data.errors) setErrors(data.errors);
      setStatus(data.errors ? "idle" : "failed");
    } catch {
      setStatus("failed");
    }
  };

  if (status === "sent")
    return (
      <div className="inq inq-done" role="status">
        <strong>收到了，謝謝你！</strong>
        <p>我看完會用你留的聯絡方式找你。急的話也可以直接加 LINE：{CONTACT.line.id}</p>
      </div>
    );

  const err = (k: keyof FieldErrors) =>
    errors[k] ? (
      <span className="inq-err" id={`inq-${k}-err`}>
        {errors[k]}
      </span>
    ) : null;
  const clear = (k: keyof FieldErrors) => () => {
    touch();
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  return (
    <form className="inq" onSubmit={submit} noValidate>
      <fieldset aria-describedby={errors.kinds ? "inq-kinds-err" : undefined}>
        <legend>
          <b>01</b>你想做什麼？<i>可以複選</i>
        </legend>
        <div className="inq-kinds">
          {INQUIRY_KINDS.map((k, i) => (
            <button
              key={k.id}
              type="button"
              className="inq-kind"
              aria-pressed={kinds.includes(k.id)}
              onClick={() => toggle(k.id)}
              data-field={i === 0 ? "kinds" : undefined}
            >
              {k.label}
            </button>
          ))}
        </div>
        {err("kinds")}
      </fieldset>

      <label className="inq-field">
        <span className="inq-label">
          <b>02</b>簡單說說你的想法
        </span>
        <textarea
          name="idea"
          rows={4}
          maxLength={LIMITS.idea}
          data-field="idea"
          onChange={clear("idea")}
          aria-invalid={!!errors.idea}
          aria-describedby={errors.idea ? "inq-idea-err" : undefined}
          placeholder="例如：舞蹈教室想讓學生線上報名、繳費，現在都用 LINE 一個一個對帳……還沒想清楚也沒關係，寫你遇到的麻煩就好。"
        />
        {err("idea")}
      </label>

      <div className="inq-row">
        <label className="inq-field">
          <span className="inq-label">
            <b>03</b>怎麼稱呼你
          </span>
          <input
            name="name"
            autoComplete="name"
            maxLength={LIMITS.name}
            data-field="name"
            onChange={clear("name")}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "inq-name-err" : undefined}
            placeholder="名字或公司名稱"
          />
          {err("name")}
        </label>
        <label className="inq-field">
          <span className="inq-label">
            <b>04</b>怎麼聯絡你
          </span>
          <input
            name="contact"
            maxLength={LIMITS.contact}
            data-field="contact"
            onChange={clear("contact")}
            aria-invalid={!!errors.contact}
            aria-describedby={errors.contact ? "inq-contact-err" : undefined}
            placeholder="LINE ID、Email 或電話都可以"
          />
          {err("contact")}
        </label>
      </div>

      <input className="inq-trap" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />

      <div className="inq-foot">
        <button className="btn solid" type="submit" disabled={status === "sending"}>
          {status === "sending" ? "送出中…" : "送出"}
        </button>
        {status === "failed" ? (
          <p className="inq-err" role="alert">
            沒有送出去，可能是網路的問題。再試一次，或直接加 LINE：{CONTACT.line.id}
          </p>
        ) : (
          <p>只會用來回覆你，不會拿去做別的事。</p>
        )}
      </div>
    </form>
  );
}
