import React from 'react'
import './Footer.css'

const socialLinks = [
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/yepo.dog.icecream/',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M14 8.3h2.2V4.6c-.4-.1-1.7-.2-3.2-.2-3.2 0-5.3 1.9-5.3 5.5v3.1H4.2v4.1h3.5v9.8h4.3v-9.8h3.4l.5-4.1H12v-2.7c0-1.2.3-2 2-2Z" />
      </svg>
    )
  },
  {
    name: 'YouTube',
    href: 'https://www.youtube.com/@yepo.dog.and.icecream',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M21.5 7.1a3 3 0 0 0-2.1-2.1C17.5 4.5 12 4.5 12 4.5s-5.5 0-7.4.5a3 3 0 0 0-2.1 2.1A31.2 31.2 0 0 0 2 12a31.2 31.2 0 0 0 .5 4.9 3 3 0 0 0 2.1 2.1c1.9.5 7.4.5 7.4.5s5.5 0 7.4-.5a3 3 0 0 0 2.1-2.1A31.2 31.2 0 0 0 22 12a31.2 31.2 0 0 0-.5-4.9ZM10 15.5v-7l6 3.5-6 3.5Z" />
      </svg>
    )
  },
  {
    name: 'TikTok',
    href: 'https://www.tiktok.com/@yepo.ice.cream',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M15.2 3c.3 2.4 1.6 4 4 4.4v3.5a7.3 7.3 0 0 1-4-1.2v5.8c0 3.6-2.5 5.5-5.5 5.5A5.2 5.2 0 0 1 4.4 16c0-3.4 2.8-5.7 6.2-5.2v3.6c-1.6-.5-2.7.5-2.7 1.7 0 1 .8 1.7 1.8 1.7 1.2 0 2-.7 2-2.4V3h3.5Z" />
      </svg>
    )
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/yepo.dog.icecream/',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M7.5 2.8h9A4.7 4.7 0 0 1 21.2 7.5v9a4.7 4.7 0 0 1-4.7 4.7h-9a4.7 4.7 0 0 1-4.7-4.7v-9a4.7 4.7 0 0 1 4.7-4.7Zm0 3A1.7 1.7 0 0 0 5.8 7.5v9a1.7 1.7 0 0 0 1.7 1.7h9a1.7 1.7 0 0 0 1.7-1.7v-9a1.7 1.7 0 0 0-1.7-1.7h-9Zm4.5 2.7a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7Zm0 2.2a1.3 1.3 0 1 0 0 2.6 1.3 1.3 0 0 0 0-2.6Zm4-3.1a.9.9 0 1 1 0 1.8.9.9 0 0 1 0-1.8Z" />
      </svg>
    )
  }
]

function Footer({ t }) {
  return (
    <footer className="footer-container">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand-col">
            <img src="/Logo.svg" alt="YEPO" className="footer-logo" />
            <p className="footer-tagline">{t.footer.tagline}</p>
            <div className="footer-socials">
              {socialLinks.map(({ name, href, icon }) => (
                <a key={name} href={href} aria-label={name} title={name} target="_blank" rel="noreferrer">
                  {icon}
                </a>
              ))}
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
