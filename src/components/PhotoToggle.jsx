import React, { useState } from "react";
import { PORTRAIT_SRC } from "../data/portrait";

export default function PhotoToggle() {
  const [cyber, setCyber] = useState(false);
  const [transitioning, setTransitioning] = useState(false);

  const toggle = () => {
    setTransitioning(true);
    setTimeout(() => {
      setCyber((c) => !c);
      setTimeout(() => setTransitioning(false), 350);
    }, 220);
  };

  return (
    <button
      className={`photo-frame ${cyber ? "cyber" : ""} ${transitioning ? "glitching" : ""}`}
      onClick={toggle}
      aria-label="Toggle cyberpunk mode"
    >
      <img src={PORTRAIT_SRC} alt="Portrait" />
      <div className="scanlines" />
      <div className="photo-tag">{cyber ? "AUGMENTED // ONLINE" : "click to jack in"}</div>
      {cyber && <div className="hud-reticle" />}
    </button>
  );
}
