"use client";
import { useEffect, useRef, useState } from "react";
import type { PlushShark, SkinId, SpeciesId } from "./plushShark";
import { SKINS, SPECIES, createPlushShark } from "./plushShark";

const SPECIES_IDS = Object.keys(SPECIES) as SpeciesId[];
const pick = <T,>(xs: readonly T[]) => xs[Math.floor(Math.random() * xs.length)];

/** A plush shark with a small panel to change species, fur and how fast it swims. */
export default function PlushCard() {
  const stage = useRef<HTMLDivElement>(null);
  const shark = useRef<PlushShark | null>(null);
  const [species, setSpecies] = useState<SpeciesId>("hammer");
  const [skin, setSkin] = useState<SkinId>("taupe");
  const [fur, setFur] = useState(0.04);
  const [beat, setBeat] = useState(0.75);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!stage.current) return;
    try {
      shark.current = createPlushShark(stage.current, { species: "hammer", skin: "taupe" });
    } catch {
      setFailed(true); // no WebGL
    }
    return () => {
      shark.current?.destroy();
      shark.current = null;
    };
  }, []);

  useEffect(() => {
    shark.current?.set({ species });
  }, [species]);
  useEffect(() => {
    shark.current?.set({ skin, furLength: fur, tailBeat: beat });
  }, [skin, fur, beat]);

  const random = () => {
    setSpecies(pick(SPECIES_IDS));
    setSkin(pick(SKINS).id);
    setFur(+(0.025 + Math.random() * 0.08).toFixed(3));
    setBeat(+(0.5 + Math.random() * 1.1).toFixed(2));
  };

  const skinName = SKINS.find((s) => s.id === skin)?.zh;

  return (
    <>
      <div ref={stage} className="shark-stage" aria-label="一隻在畫面上游來游去的毛絨鯊魚" role="img" />
      <div className="shark-title">
        <p className="shark-kicker">小專案・Three.js</p>
        <h1>毛絨鯊魚<span>{SPECIES[species].zh}</span></h1>
        <p className="shark-note">
          {failed ? "你的瀏覽器沒辦法顯示 3D 畫面，換一台裝置試試看。" : "點畫面任一處，牠會游過去。沒有用任何 3D 模型或圖片，毛是即時算出來的。"}
        </p>
      </div>
      <div className="shark-panel">
        <div className="shark-cap">鯊魚</div>
        <div className="shark-species">
          {SPECIES_IDS.map((id) => (
            <button key={id} type="button" aria-pressed={id === species} onClick={() => setSpecies(id)}>{SPECIES[id].zh}</button>
          ))}
        </div>
        <div className="shark-cap">皮膚<span>{skinName}</span></div>
        <div className="shark-skins">
          {SKINS.map((s) => (
            <button
              key={s.id}
              type="button"
              aria-label={s.zh}
              aria-pressed={s.id === skin}
              onClick={() => setSkin(s.id)}
              style={{ background: s.p === 4 ? "linear-gradient(90deg,#e58a8a,#e5d08a,#8ae5a6,#8ab6e5)" : `linear-gradient(135deg,${s.c} 55%,${s.c2} 55%)` }}
            />
          ))}
        </div>
        <div className="shark-sliders">
          <label>毛長<input type="range" min="0.015" max="0.14" step="0.001" value={fur} onChange={(e) => setFur(+e.target.value)} /></label>
          <label>擺尾<input type="range" min="0.3" max="2.2" step="0.01" value={beat} onChange={(e) => setBeat(+e.target.value)} /></label>
        </div>
        <button type="button" className="shark-rand" onClick={random}>隨機一隻</button>
      </div>
    </>
  );
}
