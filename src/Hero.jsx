import React from 'react';
import "./index.css"

function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="container hero-content">
        <h1>Найди вдохновение для своего следующего шедевра</h1>
        <a href="#gallery" className="hero-btn">
          Смотреть эскизы
        </a>
      </div>
    </section>
  );
}

export default Hero;