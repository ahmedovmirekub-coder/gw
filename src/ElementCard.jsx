import React from 'react';
import "./index.css"

function ElementCard({ item, onSelect, onDelete }) {
  return (
    <article className="element-card" onClick={() => onSelect(item)}>
      <div className="card-image-wrapper">
        <img src={item.image} alt={item.title} className="card-image" />
        <span className="card-badge">{item.category}</span>
        
        <button
          className="card-delete-btn"
          title="Удалить идею"
          onClick={(e) => {
            e.stopPropagation(); 
            onDelete(item.id);
          }}
        >
          🗑️
        </button>

        <span className="card-zoom-hint">🔍 Увеличить</span>
      </div>
      <div className="card-body">
        <h3 className="card-title">{item.title}</h3>
        <p className="card-author">Автор: {item.author}</p>
      </div>
    </article>
  );
}

export default ElementCard;