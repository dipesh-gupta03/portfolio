import React from "react";

export default function About() {
  return (
    <section id="about">
      <div className="section-head">
        <span className="idx mono">00</span>
        <h2>ABOUT</h2>
        <div className="line" />
      </div>
      <div className="about-grid">
        <p>
          I'm a third-year Computer Science student at ADGIPS, working across ML, systems, and
          full-stack engineering. I like problems that force me to go read the paper, trace the
          math, and understand *why* something works — whether that's{" "}
          <strong>DBSCAN clustering whale clicks</strong> or propagating a satellite's orbit from
          raw TLE data.
        </p>
        <p>
          Outside of code, I read widely and think in long chains — connecting ideas across
          philosophy, literature, and engineering until they click into a single coherent view.
        </p>
      </div>
    </section>
  );
}
