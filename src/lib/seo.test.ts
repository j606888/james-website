import { describe, expect, it } from "vitest";
import { absoluteUrl, pageMetadata } from "./seo";

describe("absoluteUrl", () => {
  it("joins paths onto the site origin", () => {
    expect(absoluteUrl("/about")).toBe("https://hello-world.j606888.com/about");
    expect(absoluteUrl("/")).toBe("https://hello-world.j606888.com");
  });
});

describe("pageMetadata", () => {
  it("builds canonical, Open Graph and Twitter fields for a titled page", () => {
    const m = pageMetadata({ title: "關於我", description: "d", path: "/about" });
    expect(m.title).toBe("關於我");
    expect(m.description).toBe("d");
    expect(m.alternates?.canonical).toBe("/about");
    expect(m.openGraph).toMatchObject({
      title: "關於我｜李彥增（丁丁）",
      description: "d",
      url: "/about",
      siteName: "李彥增（丁丁）",
      locale: "zh_TW",
      type: "website",
    });
    expect(m.twitter).toMatchObject({ card: "summary_large_image", title: "關於我｜李彥增（丁丁）" });
  });

  it("uses the default site title when no title is given", () => {
    const m = pageMetadata({ description: "d", path: "/" });
    expect("title" in m).toBe(false);
    expect(m.openGraph?.title).toBe("李彥增（丁丁）｜台南接案工程師");
  });
});
