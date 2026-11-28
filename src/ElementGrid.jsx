import React from 'react';
import ElementCard from './ElementCard';

function ElementGrid({ items, onSelect }) {
  return (
    <section id="gallery" className="gallery-section">
      <div className="container">
        <h2 className="section-title">Галерея эскизов и идей</h2>
        <div className="elements-grid">
          {items.map((item) => (
            <ElementCard
              key={item.id}
              item={item}
              onSelect={onSelect}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default ElementGrid;