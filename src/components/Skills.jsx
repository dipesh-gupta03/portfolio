import React from "react";
import { SKILLS } from "../data/skills";

export default function Skills() {
  return (
    <section id="skills">
      <div className="section-head">
        <span className="idx mono">02</span>
        <h2>SKILL MATRIX</h2>
        <div className="line" />
      </div>
      <div className="skills-list">
        {SKILLS.map((s) => (
          <div className="skill-row" key={s.name}>
            <div className="skill-label">
              <span>{s.name}</span>
              <span>{s.level}%</span>
            </div>
            <div className="skill-bar">
              <div className="skill-fill" style={{ width: `${s.level}%` }} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
