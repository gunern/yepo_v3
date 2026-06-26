import React from 'react'
import './Footer.css'

function Footer({ t }) {
  return (
    <footer className="footer-container">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand-col">
            <span className="footer-logo">YEPO</span>
            <p className="footer-tagline">{t.footer.tagline}</p>
            <div className="footer-socials">
              <a href="#" title="Facebook">
                <img src="/icons/facebook.svg" alt="Facebook" className="social-icon" onError={(e) => e.target.style.display='none'} />
              </a>
              <a href="#" title="Instagram">
                <img src="/icons/instagram.svg" alt="Instagram" className="social-icon" onError={(e) => e.target.style.display='none'} />
              </a>
              <a href="#" title="TikTok">
                <img src="/icons/tiktok.svg" alt="TikTok" className="social-icon" onError={(e) => e.target.style.display='none'} />
              </a>
            </div>
          </div>

          <div className="footer-col">
            <h4>{t.sections.quickLinks}</h4>
            <div className="footer-links">
              <a href="#hero">{t.sections.home}</a>
              <a href="#idols">{t.sections.idols}</a>
              <a href="#menu">{t.sections.menu}</a>
            </div>
          </div>

          <div className="footer-col">
            <h4>{t.sections.contactInfo}</h4>
            <div className="footer-links">
              <p className="footer-info-text">{t.footer.address}: 237 Bến Vân Đồn, P. Vĩnh Hội, Quận 4, TP.HCM</p>
              <p className="footer-info-text">{t.footer.hotline}: <a href="tel:0961229449">0961 229 449</a></p>
              <p className="footer-info-text">{t.footer.hours}: 10:00 AM – 9:00 PM daily</p>
              <p className="footer-info-text">{t.footer.email}: <a href="mailto:hello@yepo.vn">hello@yepo.vn</a></p>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copyright">{t.footer.copyright}</p>
          <div className="footer-legal">
            <a href="#">{t.sections.privacy}</a>
            <a href="#">{t.sections.terms}</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer