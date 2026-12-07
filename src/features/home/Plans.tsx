import { PLANS } from "@/content/site";

export default function Plans() {
  return (
    <section className="band" id="plans">
      <h2 className="reveal">{PLANS.title}</h2>
      <p className="lead reveal">{PLANS.lead}</p>
      <ol className="pl-steps reveal">
        {PLANS.steps.map((s, i) => (
          <li key={s}><b>{String(i + 1).padStart(2, "0")}</b>{s}</li>
        ))}
      </ol>
      <div className="pls">
        {PLANS.items.map((p) => (
          <article className="pl reveal" key={p.name}>
            <span className="tag">{p.fit}</span>
            <h3>{p.name}</h3>
            <p>{p.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
