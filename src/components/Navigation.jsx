import React from 'react'
import './Navigation.css'

function Navigation({ lang, setLang, t }) {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="nav-container">
      <nav>
        <div className="nav-logo">
          <a href="#hero" onClick={(e) => { e.preventDefault(); scrollToSection('hero'); }}>
            <img src="/Logo.svg" alt="YEPO Logo" className="logo-img" />
          </a>
        </div>
        <div className="nav-links">
          <a href="#hero" onClick={(e) => { e.preventDefault(); scrollToSection('hero'); }}>Home</a>
          <a href="#idols" onClick={(e) => { e.preventDefault(); scrollToSection('idols'); }}>{t.sections.idols}</a>
          <a href="#menu" onClick={(e) => { e.preventDefault(); scrollToSection('menu'); }}>{t.sections.menu}</a>
        </div>
        <div className="lang-switcher">
          <button 
            className={lang === 'vi' ? 'active' : ''} 
            onClick={() => setLang('vi')}
          >VI</button>
          <button 
            className={lang === 'en' ? 'active' : ''} 
            onClick={() => setLang('en')}
          >EN</button>
        </div>
      </nav>
    </div>
  )
}

export default Navigation