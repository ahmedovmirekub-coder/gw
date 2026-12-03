import React, { useState, useEffect } from 'react';
import "./index.css"

function AddSketchModal({ isOpen, onClose, onAdd }) {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [category, setCategory] = useState('Архитектура');
  const [image, setImage] = useState('');

  // Закрытие по Escape
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !author.trim() || !image.trim()) {
      alert('Пожалуйста, заполните все поля!');
      return;
    }

    onAdd({
      id: Date.now(),
      title,
      author,
      category,
      image,
    });

    // Очищаем форму и закрываем
    setTitle('');
    setAuthor('');
    setImage('');
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-window add-modal-window" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3 className="modal-title">✨ Добавить новую идею</h3>
          <button className="modal-controls modal-close-btn" onClick={onClose}>✕</button>
        </div>
        <form onSubmit={handleSubmit} className="add-form">
          <div className="form-group">
            <label>Название идеи / эскиза</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Например: Закат в горах"
              required
            />
          </div>
          <div className="form-group">
            <label>Автор</label>
            <input
              type="text"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              placeholder="Ваше имя"
              required
            />
          </div>
          <div className="form-group">
            <label>Жанр / Категория</label>
            <select value={category} onChange={(e) => setCategory(e.target.value)}>
              <option value="Архитектура">Архитектура</option>
              <option value="Портрет">Портрет</option>
              <option value="Пейзаж">Пейзаж</option>
              <option value="Концепт-арт">Концепт-арт</option>
              <option value="Скетчинг">Скетчинг</option>
              <option value="Городской скетч">Городской скетч</option>
            </select>
          </div>
          <div className="form-group">
            <label>Ссылка на картинку (URL)</label>
            <input
              type="url"
              value={image}
              onChange={(e) => setImage(e.target.value)}
              placeholder="https://images.unsplash.com/..."
              required
            />
          </div>
          <div className="form-actions">
            <button type="button" className="btn-secondary" onClick={onClose}>Отмена</button>
            <button type="submit" className="btn-primary">Добавить идею</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddSketchModal;