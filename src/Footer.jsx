import React from 'react';
import "./index.css"

function Footer() {
  return (
    <footer id="contacts" className="footer">
      <div className="container footer-content">
        <div className="footer-info">
          <h3>Идеи для художников</h3>
          <p>Платформа для обмена эскизами и творческого поиска.</p>
        </div>
        <div className="footer-contacts">
          <h4>Контакты</h4>
          <p>Email: info@art-ideas.uz</p>
          <p>Telegram: @art_ideas_community</p>
          <p>Телефон: +998 (90) 123-45-67</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2026 mening-saytim. Все права защищены.</p>
      </div>
    </footer>
  );
}

export default Footer;
