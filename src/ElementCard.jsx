import React from 'react';

function ElementCard({ item, onSelect }) {
  return (
    <article className="element-card" onClick={() => onSelect(item)}>
      <div className="card-image-wrapper">
        <img src={item.image} alt={item.title} className="card-image" />
        <span className="card-badge">{item.category}</span>
        <span className="card-zoom-hint">🔍 Открыть</span>
      </div>
      <div className="card-body">
        <h3 className="card-title">{item.title}</h3>
        <p className="card-author">Автор: {item.author}</p>
      </div>
    </article>
  );
}

export default ElementCard;