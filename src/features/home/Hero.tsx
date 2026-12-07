import { CONTACT, HERO } from "@/content/site";
import HeroCanvas from "@/features/hero/HeroCanvas";

/** The text is server-rendered so it shows first; the WebGL scene loads afterwards and fades in. */
export default function Hero() {
  return (
    <section className="hero" id="top">
      <HeroCanvas />
      <div className="vig" />
      <div className="hc">
        <p className="hi">{HERO.hi}</p>
        <h1>{HERO.title}</h1>
        <p className="sub">{HERO.sub}</p>
        <div className="cta">
          <a className="btn solid" href={CONTACT.line.url} target="_blank" rel="noopener">LINE 直接問</a>
          <a className="btn" href="#work">看作品</a>
        </div>
      </div>
      <a className="scrollhint" href="#services">SCROLL</a>
    </section>
  );
}
