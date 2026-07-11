import React from "react";

export default function Contact() {
  return (
    <section id="contact">
      <div className="section-head">
        <span className="idx mono">05</span>
        <h2>CONNECT</h2>
        <div className="line" />
      </div>
      <div className="terminal">
        <div className="line">
          <span className="prompt">$</span> whoami
        </div>
        <div className="line">dipesh_gupta — cs_student // builder // researcher</div>
        <div className="line">
          <span className="prompt">$</span> contact --list
        </div>
        <div className="line">email: your.email@example.com</div>
        <div className="line">github: github.com/dipesh-gupta03</div>
        <div className="line">
          <span className="prompt">$</span> <span className="cursor" />
        </div>
      </div>
    </section>
  );
}
