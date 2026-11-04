import { expect, test } from "vitest";
import { anchors, markup, readPage } from "./helpers";
import { flat, specItems } from "./spec";

const home = markup(readPage("/"));
const text = flat(home);

test("hero copy is verbatim and buttons link correctly", () => {
  const [title, sub, primary, secondary] = specItems("Hero ✅").map((l) => l.replace(/^[^：]+：/, ""));
  const hero = home.slice(home.indexOf("data-hero"), home.indexOf('id="trust"'));
  expect(flat(hero)).toContain(flat(title));
  expect(flat(hero)).toContain(flat(sub));
  const [pLabel, pHref] = primary.split(" → ");
  const [sLabel, sHref] = secondary.split(" → ");
  expect(anchors(hero).some((a) => a.includes(`href="${pHref}"`) && a.includes(pLabel))).toBe(true);
  expect(anchors(hero).some((a) => a.includes(`href="${sHref}"`) && a.includes(sLabel))).toBe(true);
});

test("trust numbers: spec copy (4th adjusted per ruling) with source links", () => {
  const items = specItems("信任數字列");
  items[3] = "2 間舞蹈教室用 GOOGOOCARD 點名"; // Ruling: 「每天」無出處
  // 「174 人：…」的冒號只是數字與說明的分隔，版面上兩者分行顯示
  for (const item of items) expect(text, item).toContain(flat(item.replace("：", "")));
  const sources = ["eagletrade", "sd-event", "dance-notes", "googoocard"];
  const section = home.slice(home.indexOf('id="trust"'));
  for (const slug of sources) expect(section, slug).toContain(`href="/projects/${slug}"`);
});

test("services copy is verbatim", () => {
  for (const line of specItems("服務")) {
    const [head, body] = line.split("：");
    for (const part of head.split("｜")) expect(text, part).toContain(flat(part));
    expect(text, head).toContain(flat(body));
  }
  expect(home).toContain('id="services"');
});
