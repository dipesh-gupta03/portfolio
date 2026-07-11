import React, { useState, useEffect } from "react";

export default function Nav() {
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`nav ${solid ? "solid" : ""}`}>
      <div className="nav-logo">DG_//</div>
      <div className="nav-links">
        <a href="#about">ABOUT</a>
        <a href="#projects">PROJECTS</a>
        <a href="#skills">SKILLS</a>
        <a href="#simulator">SIMULATOR</a>
        <a href="#contact">CONTACT</a>
      </div>
    </nav>
  );
}
