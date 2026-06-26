import React from 'react'
import './Directory.css'

function Directory() {
  return (
    <div id="directory" className="container fadeIn">
      <h2 className="section-title">Liên hệ</h2>
      <div className="directory-grid" style={{ gridTemplateColumns: '1fr' }}>
        <div className="info-box" style={{ maxWidth: '600px', margin: '0 auto', width: '100%' }}>
          <div className="info-list">
            <div className="info-item">
              <span className="info-label">Address</span>
              <span className="info-value">237 Bến Vân Đồn, P. Vĩnh Hội, Quận 4, TP.HCM</span>
            </div>
            <div className="info-item">
              <span className="info-label">Opening Hours</span>
              <span className="info-value">10:00 AM – 9:00 PM daily</span>
            </div>
            <div className="info-item">
              <span className="info-label">Idol Meet Time</span>
              <span className="info-value">10:00 AM – 2:00 PM &amp; 4:00 PM – 8:00 PM</span>
            </div>
            <div className="info-item">
              <span className="info-label">Hotline</span>
              <span className="info-value">
                <a href="tel:0961229449" className="phone-link">0961 229 449</a>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Directory