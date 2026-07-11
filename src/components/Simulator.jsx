import React from "react";
import SnakeGame from "./SnakeGame";

export default function Simulator() {
  return (
    <section id="simulator">
      <div className="section-head">
        <span className="idx mono">04</span>
        <h2>TRAINING SIMULATOR</h2>
        <div className="line" />
      </div>
      <SnakeGame />
    </section>
  );
}
