import type { CSSProperties } from "react";
import { SERVICES } from "@/content/site";
import { SERVICE_ART } from "./serviceArt";
import Spotlight from "./Spotlight";

export default function Services() {
  return (
    <section className="band" id="services">
      <h2 className="reveal">我能幫你做什麼</h2>
      <p className="lead reveal">一個人顧好整個流程，不用在設計師、前端、後端之間傳話。</p>
      <Spotlight className="svc" id="svc">
        {SERVICES.map((s, i) => (
          <article className="sv reveal" key={s.title}>
            <svg
              className="art"
              viewBox="0 0 500 240"
              aria-hidden="true"
              style={{ "--dl": `${-i * 0.9}s` } as CSSProperties}
              dangerouslySetInnerHTML={{ __html: `<g>${SERVICE_ART[i].svg}</g>` }}
            />
            <h3>{s.title}</h3>
            <p>{s.body}</p>
            <span className="ex">{s.example}</span>
          </article>
        ))}
      </Spotlight>
    </section>
  );
}
