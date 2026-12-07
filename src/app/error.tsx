"use client";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="lost">
      <h1>這一頁出了點問題</h1>
      <p>再試一次看看，還是不行的話可以直接用 LINE 跟我說。</p>
      <button className="btn solid" type="button" onClick={reset}>再試一次</button>
    </main>
  );
}
