import Photo from "@/components/Photo";
import { ABOUT } from "@/content/site";

export default function About() {
  return (
    <section className="band" id="about">
      <div className="ab">
        <div className="me reveal">
          <Photo src={ABOUT.photo} alt="丁丁" width={800} height={1000} missing="個人照片待補" />
        </div>
        <div>
          <h2 className="reveal">{ABOUT.title}</h2>
          <p className="lead reveal">{ABOUT.lead}</p>
          <ul className="tl reveal">
            {ABOUT.timeline.map(([b, s]) => (
              <li key={b}>
                <b>{b}</b>
                <span>{s}</span>
              </li>
            ))}
          </ul>
          <div className="langs reveal">
            {ABOUT.chips.map((c) => (
              <span key={c}>{c}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
