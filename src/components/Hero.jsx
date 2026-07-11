import React from "react";
import PhotoToggle from "./PhotoToggle";

export default function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero-inner">
        <div className="hero-text">
          <div className="eyebrow">// COMPUTER SCIENCE · ADGIPS, DELHI</div>
          <h1>
            DIPESH <span>GUPTA</span>
          </h1>
          <p className="tagline">
            Building things that ship — from a whale bioacoustic pipeline to production systems
            with real users. Third-year CS student, always tracing an idea down to its root.
          </p>
          <div className="hero-ctas">
            <a href="#projects" className="btn-cyber">
              VIEW PROJECTS
            </a>
            <a href="#simulator" className="btn-ghost">
              ENTER SIMULATOR →
            </a>
          </div>
        </div>
        <PhotoToggle />
      </div>
    </section>
  );
}
