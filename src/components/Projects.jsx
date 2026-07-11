import React from "react";
import { PROJECTS } from "../data/projects";

export default function Projects() {
  return (
    <section id="projects">
      <div className="section-head">
        <span className="idx mono">01</span>
        <h2>PROJECT FILES</h2>
        <div className="line" />
      </div>
      <div className="project-grid">
        {PROJECTS.map((p) => (
          <div className="project-card" key={p.id}>
            <div className="file-row">
              <span className="file-name">{p.file}</span>
              <span className="status" style={{ color: p.statusColor }}>
                {p.status}
              </span>
            </div>
            <p>{p.desc}</p>
            <div className="tag-row">
              {p.tags.map((t) => (
                <span className="tag" key={t}>
                  {t}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
