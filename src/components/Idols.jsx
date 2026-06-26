import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import './Idols.css'

function Idols({ idols, t }) {
  const [shuffledIdols, setShuffledIdols] = useState([]);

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

  return (
    <div id="idols" className="container fadeIn">
      <div id="idol-grid" className="idol-grid">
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