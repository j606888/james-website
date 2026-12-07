import Link from "next/link";

export default function NotFound() {
  return (
    <main className="lost">
      <h1>找不到這一頁</h1>
      <p>網址可能打錯了，或是這一頁已經搬家。</p>
      <Link className="btn solid" href="/">回首頁</Link>
    </main>
  );
}
