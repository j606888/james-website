"use client";
import { useEffect, useRef, useState } from "react";
import type { FlavorId, JellyFish, JellySpeciesId } from "./jellyFish";
import { FLAVORS, SPECIES, createJellyFish } from "./jellyFish";

const SPECIES_IDS = Object.keys(SPECIES) as JellySpeciesId[];

/** A sea animal cast in jelly: grab it, stretch it, throw it. */
export default function JellyCard() {
  const stage = useRef<HTMLDivElement>(null);
  const jelly = useRef<JellyFish | null>(null);
  const [species, setSpecies] = useState<JellySpeciesId>("dolphin");
  const [flavor, setFlavor] = useState<FlavorId>("soda");
  const [firmness, setFirmness] = useState(0.4);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!stage.current) return;
    try {
      jelly.current = createJellyFish(stage.current, { species: "dolphin", flavor: "soda" });
    } catch {
      setFailed(true); // no WebGL
    }
    return () => {
      jelly.current?.destroy();
      jelly.current = null;
    };
  }, []);

  useEffect(() => {
    jelly.current?.set({ species });
  }, [species]);
  useEffect(() => {
    jelly.current?.set({ flavor, firmness });
  }, [flavor, firmness]);

  const flavorName = FLAVORS.find((f) => f.id === flavor)?.zh;

  return (
    <>
      <div ref={stage} className="shark-stage" aria-label={`一隻${flavorName}口味的果凍${SPECIES[species].zh}，躺在桌上晃`} role="img" />
      <div className="shark-title">
        <p className="shark-kicker">小專案・Three.js</p>
        <h1>果凍{SPECIES[species].zh}<span>{flavorName}口味</span></h1>
        <p className="shark-note">
          {failed ? "你的瀏覽器沒辦法顯示 3D 畫面，換一台裝置試試看。" : "抓住牠拉一拉，再放手看牠彈回去。沒有用任何 3D 模型，形狀和晃動都是即時算出來的。"}
        </p>
      </div>
      <div className="shark-panel">
        <div className="shark-cap">動物</div>
        <div className="shark-species">
          {SPECIES_IDS.map((id) => (
            <button key={id} type="button" aria-pressed={id === species} onClick={() => setSpecies(id)}>{SPECIES[id].zh}</button>
          ))}
        </div>
        <div className="shark-cap">口味<span>{flavorName}</span></div>
        <div className="shark-skins shark-flavors">
          {FLAVORS.map((f) => (
            <button key={f.id} type="button" aria-label={f.zh} aria-pressed={f.id === flavor} onClick={() => setFlavor(f.id)} style={{ background: `radial-gradient(circle at 35% 30%,#fff 0,${f.c} 55%)` }} />
          ))}
        </div>
        <div className="shark-sliders shark-one">
          <label>軟硬<input type="range" min="0" max="1" step="0.01" value={firmness} onChange={(e) => setFirmness(+e.target.value)} /></label>
        </div>
        <div className="shark-actions">
          <button type="button" className="shark-rand" onClick={() => jelly.current?.toss()}>拋起來</button>
          <button type="button" className="shark-rand" onClick={() => jelly.current?.kick()}>{SPECIES[species].kick === "wings" ? "拍翅膀" : "擺尾"}</button>
          <button type="button" className="shark-rand" onClick={() => jelly.current?.reset()}>重來</button>
        </div>
      </div>
    </>
  );
}
