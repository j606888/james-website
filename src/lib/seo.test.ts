import { describe, expect, it } from "vitest";
import { absoluteUrl, pageMetadata } from "./seo";

describe("absoluteUrl", () => {
  it("joins paths onto the site origin", () => {
    expect(absoluteUrl("/work/eagletrade")).toBe("https://hello-world.j606888.com/work/eagletrade");
    expect(absoluteUrl("/")).toBe("https://hello-world.j606888.com");
  });
});

describe("pageMetadata", () => {
  it("builds canonical, Open Graph and Twitter fields", () => {
    const m = pageMetadata({ title: "EagleTrade", ogTitle: "EagleTrade｜丁丁", description: "d", path: "/work/eagletrade" });
    expect(m.title).toBe("EagleTrade");
    expect(m.alternates?.canonical).toBe("/work/eagletrade");
    expect(m.openGraph).toMatchObject({ title: "EagleTrade｜丁丁", description: "d", url: "/work/eagletrade", siteName: "丁丁", locale: "zh_TW" });
    expect(m.twitter).toMatchObject({ card: "summary_large_image", title: "EagleTrade｜丁丁" });
  });

  it("leaves the title to the layout default on the home page", () => {
    expect("title" in pageMetadata({ ogTitle: "x", description: "d", path: "/" })).toBe(false);
  });
});
