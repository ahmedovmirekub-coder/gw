import React, { useState } from 'react';
import "./index.css"
import Navbar from './Navbar';
import Hero from './Hero';
import ElementGrid from './ElementGrid';
import Footer from './Footer';
import ImageModal from './ImageModal';
import AddSketchModal from './AddSketchModal';
import './App.css';


function App() {
  const [selectedSketch, setSelectedSketch] = useState(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const [sketches, setSketches] = useState([
    {
      id: 1,
      title: 'Рисунок Кунг фу панды',
      author: 's_a_marin',
      category: 'Мультфильмы',
      image: 'https://i.pinimg.com/736x/fd/a4/57/fda4579f1a6a81119ff27c3534bf56b7.jpg',
    },
    {
      id: 2,
      title: 'Random guy',
      author: 'Noa',
      category: 'Люди ',
      image: 'https://i.pinimg.com/736x/34/9d/74/349d742c3eaf1ada6e958eae979aca6c.jpg',
    },
    {
      id: 3,
      title: 'Горный ручей весной (акварель)',
      author: 'Zidan Ramadhan',
      category: 'Пейзаж',
      image: 'https://i.pinimg.com/1200x/3d/ec/7c/3dec7cc9d791ddd10bf00af33f712116.jpg',
    },
    {
      id: 4,
      title: 'Лунный рыцарь ',
      author: 'mavi güvercin',
      category: 'Искуство Marvel',
      image: 'https://i.pinimg.com/736x/96/33/78/9633788dc45e990cecbaa36a1a0c3747.jpg',
    },
    {
      id: 5,
      title: 'Призрачный гонщик',
      author: '...',
      category: 'Скетчи',
      image: 'https://i.pinimg.com/736x/c2/bb/0e/c2bb0eb7a6275a243ef8ef2f2d853c06.jpg',
    },
    {
      id: 6,
      title: 'ужасы',
      author: '𝙼𝚊𝚢𝚛𝚒𝚜',
      category: 'Хорроры ',
      image: 'https://i.pinimg.com/736x/e1/e5/a4/e1e5a499eab4fc899126cca95f88138a.jpg',
    },
    {
      id: 7,
      title: 'дракон',
      author: 'Krista Ridell',
      category: 'Пейзаж ',
      image: 'https://i.pinimg.com/736x/32/e1/3d/32e13dc48e2d1eb3efd1e8088d26242d.jpg',
    },
    {
      id: 8,
      title: 'Самурай',
      author: 'Ahmed Sulehri',
      category: 'Пейзаж ',
      image: 'https://i.pinimg.com/736x/81/84/c7/8184c782f52a1f966cb6625c605dee9e.jpg',
    },
    {
      id: 9,
      title: 'Лес',
      author: '...',
      category: 'Пейзаж ',
      image: 'https://i.pinimg.com/736x/ec/99/d0/ec99d0a46d17b8b81b5d4047d819bb31.jpg',
    },
    {
      id: 10,
      title: 'Лес',
      author: '...',
      category: 'Пейзаж ',
      image: 'https://i.pinimg.com/1200x/f6/c8/98/f6c8982288313c0fbea218ffa222ffbb.jpg',
    },
    {
      id: 11,
      title: 'Королева',
      author: '...',
      category: 'Люди ',
      image: 'https://i.pinimg.com/736x/b3/60/a2/b360a23168ba2fa453f9a2a93ce69170.jpg'
    },
    {
      id: 12,
      title: 'Парень',
      author: '...',
      category: 'Люди',
      image: 'https://i.pinimg.com/736x/a6/6f/f2/a66ff2c45bf7a4e9e7b5fe15aab20fad.jpg',
    },
    {
      id: 13,
      title: 'Парень',
      author: '...',
      category: 'Люди',
      image: 'https://i.pinimg.com/1200x/ea/d3/eb/ead3ebd0e8c93caccf22dfcb3c280336.jpg'
    },
    {
      id: 14,
      title: 'Парень',
      author: '...',
      category: 'Люди',
      image: 'https://i.pinimg.com/736x/1f/36/a1/1f36a1c171816e960a100abb8aa10a2b.jpg',
    },
    {
      id: 15,
      title: 'Человек паук ',
      author: '...',
      category: 'Исскуство Marvel',
      image: 'https://i.pinimg.com/1200x/d5/50/7c/d5507c63bb26281b0872eea4bba26621.jpg',
    },
    {
      id: 16,
      title: 'Железный человек',
      author: '...',
      category: 'Исскуство Marvel',
      image: 'https://i.pinimg.com/1200x/5d/15/f2/5d15f2e7bf1cd4985589b2068ae10bbd.jpg'
    },
    {
      id: 17,
      title: 'Капитан Америка',
      author: '...',
      category: 'Исскуство Marvel',
      image: 'https://i.pinimg.com/1200x/1d/de/6e/1dde6eb43dbc24b93e7c87acfcf579af.jpg',
    },
    {
      id: 18,
      title: 'Детпул',
      author: '...',
      category: 'Исскуство Marvel',
      image: ' https://i.pinimg.com/1200x/9f/57/d8/9f57d85c2044b1f1fe1af685d604cad5.jpg',
    },
    {
      id: 19,
      title: 'Медведи',
      author: '...',
      category: 'скетчи',
      image: 'https://i.pinimg.com/736x/fc/9f/eb/fc9febe59bef8dd54aa001af14141de3.jpg',
    },
    {
      id: 20,
      title: 'Атом',
      author: '...',
      category: 'скетчи',
      image: 'https://i.pinimg.com/1200x/e0/95/af/e095afd5e24ae7dfaf152f40e071c6d6.jpg',
    },
    {
      id: 21,
      title: 'Мышка Фредди',
      author: '...',
      category: 'скетчи',
      image: 'https://i.pinimg.com/1200x/c1/09/95/c10995c127838e50ca87398ae2f31cc2.jpg',
    },
    {
      id: 22,
      title: 'Беззубик',
      author: '...',
      category: 'скетчи',
      image: 'https://i.pinimg.com/1200x/71/21/34/712134d2aa7c24864373463db879445d.jpg',
    },
    {
      id: 23,
      title: 'Springtrap',
      author: '...',
      category: 'Хорроры',
      image: 'https://i.pinimg.com/736x/34/d1/e9/34d1e9a249dfe461418a78a933d8be57.jpg',
    },
    {
      id: 24,
      title: 'Catnap',
      author: '...',
      category: 'Хорроры',
      image: 'https://i.pinimg.com/736x/dd/13/8e/dd138eed910cfcd46fa48fef199898e1.jpg',
    },
    {
      id: 25,
      title: 'Хагги Вагги',
      author: '...',
      category: 'Хорроры',
      image: 'https://i.pinimg.com/736x/b0/e1/84/b0e18445066ca4989cca85459cc0d84d.jpg',
    },
    {
      id: 26,
      title: 'Prototipe',
      author: '...',
      category: 'Хорроры',
      image: 'https://i.pinimg.com/736x/4e/21/c7/4e21c73917f01f732c5eb8228e20ee9e.jpg',
    },
    {
      id: 27,
      title: 'Мигель',
      author: '...',
      category: 'Мультфильмы',
      image: 'https://i.pinimg.com/736x/f6/e0/7c/f6e07cc1bf768fd00890ceea38763008.jpg',
    },
    {
      id: 28,
      title: 'Хиро',
      author: '...',
      category: 'Мультфильмы',
      image: 'https://i.pinimg.com/736x/e9/14/d2/e914d22962d29b752f74d277a6a3a54c.jpg',
    },
    {
      id: 29,
      title: 'Герои Энвела',
      author: '...',
      category: 'Мультфильмы',
      image: 'https://i.pinimg.com/1200x/86/71/51/867151619f21b9b0496addac8e13a041.jpg',
    },
    {
      id: 30,
      title: 'Факел',
      author: '...',
      category: 'Мультфильмы',
      image: 'https://i.pinimg.com/736x/c4/23/18/c423187ad94821274e3f9a589bd33dee.jpg'
    }
  ]);

  const handleAddSketch = (newSketch) => {
    setSketches([newSketch, ...sketches]);
  };

  const handleDeleteSketch = (id) => {
    if (window.confirm('Вы уверены, что хотите удалить эту идею?')) {
      setSketches(sketches.filter((item) => item.id !== id));
    }
  };

  return (
    <div id="top" className="app">
      <Navbar />
      <main>
        <Hero />
        <ElementGrid
          items={sketches}
          onSelect={setSelectedSketch}
          onDelete={handleDeleteSketch}
          onOpenAddModal={() => setIsAddModalOpen(true)}
        />
      </main>
      <Footer />

      {/* Модальное окно просмотра / увеличения */}
      <ImageModal
        item={selectedSketch}
        onClose={() => setSelectedSketch(null)}
      />

      {/* Модальное окно добавления новой идеи */}
      <AddSketchModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAdd={handleAddSketch}
      />
    </div>
  );
}

export default App;