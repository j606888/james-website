"use client";

import Link from "next/link";

/** 全站保底：任何沒接住的錯誤都至少給出聯絡方式。 */
export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="mx-auto flex max-w-[720px] flex-col gap-6 px-4 py-24">
      <h1 className="text-4xl font-black">出了點問題</h1>
      <p className="text-lg leading-relaxed">
        頁面暫時無法顯示。可以重新整理，或直接寄信到{" "}
        <a href="mailto:j606888@gmail.com" className="font-bold underline underline-offset-4">
          j606888@gmail.com
        </a>
        。
      </p>
      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={reset}
          className="h-12 rounded-[3px] bg-cta px-5 font-black text-board hover:brightness-95"
        >
          重試
        </button>
        <Link href="/" className="flex h-12 items-center rounded-[3px] border-2 border-board px-5 font-bold">
          回首頁
        </Link>
      </div>
    </main>
  );
}
