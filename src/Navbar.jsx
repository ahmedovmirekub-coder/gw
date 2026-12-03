import React from 'react';
import "./index.css"

function Navbar() {
  return (
    <header className="navbar">
      <div className="container navbar-content">
        <a href="#top" className="logo">
          🎨 Идеи для художников
        </a>
        <nav className="nav-menu">
          <a href="#hero">Главная</a>
          <a href="#gallery">Эскизы</a>
          <a href="#contacts">Контакты</a>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;