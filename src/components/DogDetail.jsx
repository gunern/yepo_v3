import React, { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import data from '../data/data.json'
import translations from '../translations'
import './DogDetail.css'

function DogDetail({ lang }) {
  const { dogName } = useParams()
  const [dog, setDog] = useState(null)
  const t = translations[lang] || translations.en;

  useEffect(() => {
    const foundDog = data.idol.find(([name]) => name.toLowerCase() === dogName.toLowerCase())
    if (foundDog) {
      const [name, breed, gender, img] = foundDog
      setDog({ name, breed, gender, img })
    }
  }, [dogName])

  if (!dog) {
    return <div className="container">Loading...</div>
  }

  const personaData = t.dogPersonas?.[dog.name] || {
    bio: `${dog.name} is an adorable ${dog.breed.toLowerCase()} who loves making new friends at YEPO!`,
    habits: "Professional treat-seeker.",
    likes: "Belly rubs and naps.",
    dislikes: "Baths."
  };

  return (
    <div className="container">
      <section id="dog-detail-container">
        <div className="dog-detail-section">
          <div className="dog-detail-image">
            <img src={`/idol_img/${dog.img}`} alt={dog.name} />
          </div>
          <div className="dog-detail-info">
            <h1 className="dog-name-title">{dog.name}</h1>
            <div className="dog-meta">
              <p><strong style={{fontFamily: 'var(--font-body)'}}>{t.common.breed || 'Breed:'}</strong> {dog.breed}</p>
              <p><strong style={{fontFamily: 'var(--font-body)'}}>{t.common.gender || 'Gender:'}</strong> {dog.gender === 'M' ? (t.common.male || 'Male') : (t.common.female || 'Female')}</p>
            </div>
            <div className="dog-bio-section">
              <h3 className="bio-label">{t.common.myStory}</h3>
              <p className="dog-first-person-bio">
                "{personaData.bio}"
              </p>
            </div>
            <div className="dog-tinder-stats">
              <div className="stat-item">
                <span className="stat-label">🐾 {t.common.habit}</span>
                <span className="stat-value">{personaData.habits}</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">❤️ {t.common.likes}</span>
                <span className="stat-value">{personaData.likes}</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">❌ {t.common.dislikes}</span>
                <span className="stat-value">{personaData.dislikes}</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default DogDetail