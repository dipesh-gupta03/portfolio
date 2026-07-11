import React from "react";
import { ACHIEVEMENTS } from "../data/achievements";

export default function Achievements() {
  return (
    <section id="achievements">
      <div className="section-head">
        <span className="idx mono">03</span>
        <h2>COMMENDATIONS</h2>
        <div className="line" />
      </div>
      <div className="badge-row">
        {ACHIEVEMENTS.map((a) => (
          <div className="badge" key={a.label + a.event}>
            <div className="label">{a.label}</div>
            <div className="event">{a.event}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
