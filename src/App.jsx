import React, { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navigation from './components/Navigation'
import Idols from './components/Idols'
import Menu from './components/Menu'
import Directory from './components/Directory'
import Footer from './components/Footer'
import DogDetail from './components/DogDetail'
import data from './data/data.json'
import translations from './translations'
import './App.css'

function App() {
  const [lang, setLang] = useState('vi');
  const t = translations[lang];

  return (
    <Router>
      <div className="App">
        <Navigation lang={lang} setLang={setLang} t={t} />

        <Routes>
          <Route path="/" element={
            <div className="container">
              <section id="hero" className="hero-section fadeIn">
                <div className="hero-grid">
                  <div className="hero-content">
                    <h1 className="hero-title">{t.heroTitle}</h1>
                    <p className="hero-subtitle">{t.heroSubTitle}</p>
                    <p className="hero-info-bar">{t.heroInfo}</p>
                    
                    <div className="hero-main-categories">
                      <div className="category-card" onClick={() => document.getElementById('menu').scrollIntoView({ behavior: 'smooth' })}>
                        <span className="cat-icon">🍦</span>
                        <span className="cat-label">{t.sections.menu}</span>
                      </div>
                      <div className="category-card" onClick={() => document.getElementById('idols').scrollIntoView({ behavior: 'smooth' })}>
                        <span className="cat-icon">🐶</span>
                        <span className="cat-label">{t.sections.idols}</span>
                      </div>
                      <div className="category-card" onClick={() => alert('Coming Soon!')}>
                        <span className="cat-icon">🛍️</span>
                        <span className="cat-label">{t.sections.merch}</span>
                      </div>
                    </div>
                  </div>
                  <div className="hero-visual">
                     <div className="video-placeholder">
                        <span className="play-icon">▶</span>
                        <p>Video: Happy Dogs & Gelato</p>
                     </div>
                  </div>
                </div>
              </section>

              <section id="about" className="about-section fadeIn">
                <h2>{t.sections.about}</h2>
                <p>{t.aboutText}</p>
              </section>

              <div className="divider-p1"></div>

              <div id="idols" className="fadeIn">
                <h2 className="section-title">{t.sections.idols}</h2>
                <Idols idols={data.idol} t={t} />
              </div>

              <div className="divider-s2"></div>

              <div id="menu" className="fadeIn">
                <h2 className="section-title">{t.sections.menu}</h2>
                <Menu menu={data.menu} t={t} />
              </div>
            </div>
          } />
          <Route path="/dogs/:dogName" element={<DogDetail />} />
        </Routes>

        <Footer lang={lang} t={t} />
      </div>
    </Router>
  )
}

export default App