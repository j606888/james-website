import Link from "next/link";
import Photo from "@/components/Photo";
import { CONTACT } from "@/content/site";
import { WORKS, type Work } from "@/content/works";

/** Links off the site open in a new tab; ones to our own pages (e.g. /shark) stay in this tab. */
const external = (url: string) => (url.startsWith("/") ? {} : { target: "_blank", rel: "noopener" });

/** Body of a work page: shared by the overlay (opened from the home page) and the standalone /work/<slug> page. */
export default function CaseView({ work, closeHref = "/#work", onClose }: { work: Work; closeHref?: string; onClose?: () => void }) {
  // By slug: the overlay gets a serialised copy of the work, not the same object.
  const i = WORKS.findIndex((w) => w.slug === work.slug);
  const prev = WORKS[(i + WORKS.length - 1) % WORKS.length], next = WORKS[(i + 1) % WORKS.length];
  const details = [work.images.details[0], work.images.details[1]];
  return (
    <>
      <div className="case-bar">
        {onClose ? (
          <a className="btn" href={closeHref} id="case-close" onClick={(e) => { e.preventDefault(); onClose(); }}>返回作品</a>
        ) : (
          <Link className="btn" href={closeHref} id="case-close">返回作品</Link>
        )}
        <div className="case-bar-r">
          <span>{i + 1} / {WORKS.length}</span>
          {onClose && <button className="btn" type="button" onClick={onClose}>關閉</button>}
        </div>
      </div>
      <div className="case-in">
        <span className="tag">{work.tag}</span>
        <h1 id="case-title">{work.title}</h1>
        <p className="one">{work.one}</p>
        {work.cta && (
          <a className="btn solid case-get" href={work.cta.url} {...external(work.cta.url)}>{work.cta.label}</a>
        )}
        <Photo className="hero-ph" src={work.images.hero} alt={work.images.alt} width={1600} height={900} missing="主視覺圖片待補" priority zoomable />
        <div className="pair">
          {details.map((src, k) => (
            <Photo key={k} src={src} alt={work.images.detailAlts?.[k] ?? `${work.title} 細節 ${k + 1}`} width={800} height={600} missing="細節圖待補" zoomable />
          ))}
        </div>
        <div className="cs"><h2>遇到的問題</h2><p>{work.problem}</p></div>
        <div className="cs">
          <h2>我怎麼解決</h2>
          <ul>{work.how.map((h) => <li key={h}>{h}</li>)}</ul>
        </div>
        <div className="cs">
          <h2>{work.results === null && !work.testimonials?.length ? "實際成品" : "成果"}</h2>
          <div>
            {work.results === null ? null : work.results.length ? (
              <ul>{work.results.map((r) => <li key={r}>{r}</li>)}</ul>
            ) : (
              <p className="todo">待補：寫一個具體的改變，例如每月省下幾小時、多少人在用、上線後客人的反應。</p>
            )}
            {work.testimonials?.map((t) => <blockquote key={t}>「{t}」</blockquote>)}
            {work.links.length > 0 && (
              <p className="links">
                {work.links.map((l) => (
                  <a key={l.url} href={l.url} {...external(l.url)}>{l.label}</a>
                ))}
              </p>
            )}
          </div>
        </div>
        <div className="case-cta">
          <b>有類似的需求？</b>
          <a className="btn solid mag" href={CONTACT.line.url} target="_blank" rel="noopener">LINE 直接問</a>
        </div>
        <nav className="case-nav" aria-label="其他作品">
          <Link href={`/work/${prev.slug}`} scroll={false} replace={!!onClose}><small>上一個</small><strong>{prev.title}</strong></Link>
          <Link href={`/work/${next.slug}`} scroll={false} replace={!!onClose}><small>下一個</small><strong>{next.title}</strong></Link>
        </nav>
      </div>
    </>
  );
}
