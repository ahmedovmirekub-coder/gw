import React, { useState, useEffect } from 'react';
import "./index.css"

function ImageModal({ item, onClose }) {
  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  // Сбрасываем масштаб при открытии новой картинки
  useEffect(() => {
    setScale(1);
    setPosition({ x: 0, y: 0 });
  }, [item]);

  // Закрытие по клавише Escape
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!item) return null;

  const zoomIn = () => setScale((prev) => Math.min(prev + 0.3, 4));
  const zoomOut = () => {
    setScale((prev) => {
      const next = Math.max(prev - 0.3, 0.5);
      if (next <= 1) setPosition({ x: 0, y: 0 });
      return next;
    });
  };
  const resetZoom = () => {
    setScale(1);
    setPosition({ x: 0, y: 0 });
  };

  // Масштабирование колёсиком мыши
  const handleWheel = (e) => {
    e.preventDefault();
    if (e.deltaY < 0) {
      zoomIn();
    } else {
      zoomOut();
    }
  };

  // Перетаскивание увеличенной картинки
  const handleMouseDown = (e) => {
    if (scale <= 1) return;
    e.preventDefault();
    setIsDragging(true);
    setDragStart({ x: e.clientX - position.x, y: e.clientY - position.y });
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    setPosition({
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y,
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-window" onClick={(e) => e.stopPropagation()}>
        {/* Верхняя панель с названием и кнопками зума */}
        <div className="modal-header">
          <div>
            <h3 className="modal-title">{item.title}</h3>
            <p className="modal-author">Автор: {item.author} • {item.category}</p>
          </div>
          <div className="modal-controls">
            <button onClick={zoomOut} title="Уменьшить">−</button>
            <span className="zoom-level">{Math.round(scale * 100)}%</span>
            <button onClick={zoomIn} title="Увеличить">+</button>
            <button onClick={resetZoom} title="Сбросить масштаб">Сброс</button>
            <button className="modal-close-btn" onClick={onClose} title="Закрыть">✕</button>
          </div>
        </div>

        {/* Область просмотра изображения */}
        <div
          className="modal-image-area"
          onWheel={handleWheel}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
        >
          <img
            src={item.image}
            alt={item.title}
            className="modal-image"
            style={{
              transform: `translate(${position.x}px, ${position.y}px) scale(${scale})`,
              cursor: scale > 1 ? (isDragging ? 'grabbing' : 'grab') : 'zoom-in',
            }}
            onClick={() => {
              if (scale === 1) zoomIn();
            }}
          />
        </div>
      </div>
    </div>
  );
}

export default ImageModal;