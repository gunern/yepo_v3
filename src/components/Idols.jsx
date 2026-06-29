import React, { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import './Idols.css'

function Idols({ idols, t }) {
  const [shuffledIdols, setShuffledIdols] = useState([]);
  const scrollRef = useRef(null);
  const autoScrollTimer = useRef(null);

  // Fisher-Yates shuffle algorithm
  const shuffleArray = (array) => {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  };

  useEffect(() => {
    if (idols && idols.length > 0) {
      setShuffledIdols(shuffleArray(idols));
    }
  }, [idols]);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      
      if (direction === 'right') {
        // If we are at the end (approx), loop back to start
        if (scrollLeft + clientWidth >= scrollWidth - 10) {
          scrollRef.current.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          scrollRef.current.scrollTo({ 
            left: scrollLeft + clientWidth / 2, 
            behavior: 'smooth' 
          });
        }
      } else {
        // If we are at the start, loop to the end
        if (scrollLeft <= 10) {
          scrollRef.current.scrollTo({ left: scrollWidth, behavior: 'smooth' });
        } else {
          scrollRef.current.scrollTo({ 
            left: scrollLeft - clientWidth / 2, 
            behavior: 'smooth' 
          });
        }
      }
    }
  };

  useEffect(() => {
    const startAutoScroll = () => {
      autoScrollTimer.current = setInterval(() => {
        scroll('right');
      }, 2000);
    };

    const stopAutoScroll = () => {
      if (autoScrollTimer.current) clearInterval(autoScrollTimer.current);
    };

    startAutoScroll();

    return () => stopAutoScroll();
  }, [shuffledIdols]);

  return (
    <div id="idols" className="container fadeIn" 
         onMouseEnter={() => { if (autoScrollTimer.current) clearInterval(autoScrollTimer.current); }}
         onMouseLeave={() => {
           autoScrollTimer.current = setInterval(() => {
             scroll('right');
           }, 2000);
         }}>
      <div className="carousel-controls">
        <button className="carousel-btn prev" onClick={() => scroll('left')} aria-label="Previous">
          ←
        </button>
        <button className="carousel-btn next" onClick={() => scroll('right')} aria-label="Next">
          →
        </button>
      </div>
      <div id="idol-grid" className="idol-grid" ref={scrollRef}>
        {shuffledIdols.map(([name, breed, gender, img], index) => (
          <Link
            key={name}
            to={`/dogs/${name.toLowerCase()}`}
            className="idol-card"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="idol-image-wrapper">
              <img src={`/idol_img/${img}`} alt={name} />
            </div>
            <div className="idol-info">
              <h3 className="idol-name">{name}</h3>
              <span className="breed-tag">{breed} • {gender}</span>
              <p>{t.common.adorable.replace('{breed}', breed)}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default Idols