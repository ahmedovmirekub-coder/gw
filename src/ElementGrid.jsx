import React, { useState } from 'react';
import "./index.css"
import ElementCard from './ElementCard';

function ElementGrid({ items, onSelect, onDelete, onOpenAddModal }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Все');

  // Уникальные жанры для кнопок фильтра
  const categories = ['Все', 'Архитектура', 'Портрет', 'Пейзаж', 'Концепт-арт', 'Скетчинг', 'Городской скетч'];

  // Фильтрация элементов по поиску и жанру
  const filteredItems = items.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.author.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'Все' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <section id="gallery" className="gallery-section">
      <div className="container">
        <div className="gallery-top-panel">
          <h2 className="section-title">Галерея эскизов и идей</h2>
          <button className="btn-primary add-idea-btn" onClick={onOpenAddModal}>
            + Добавить свою идею
          </button>
        </div>

        {/* Панель поиска и фильтров */}
        <div className="filter-search-bar">
          <input
            type="text"
            className="search-input"
            placeholder="🔍 Поиск по названию или автору..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          <div className="category-filters">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`filter-btn ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Сетка элементов или сообщение, если ничего не найдено */}
        {filteredItems.length > 0 ? (
          <div className="elements-grid">
            {filteredItems.map((item) => (
              <ElementCard
                key={item.id}
                item={item}
                onSelect={onSelect}
                onDelete={onDelete}
              />
            ))}
          </div>
        ) : (
          <div className="no-results">
            <p>Ничего не найдено по вашему запросу 😔</p>
          </div>
        )}
      </div>
    </section>
  );
}

export default ElementGrid;