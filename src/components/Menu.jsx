import React from 'react'
import './Menu.css'

function Menu({ menu, t, lang = 'en' }) {
  const isVietnamese = lang === 'vi'
  const tiers = [
    { key: 'sig_100k', title: 'Signature', price: '100k', className: 'tier-signature' },
    { key: 'pre_90k',  title: 'Premium',   price: '90k',  className: 'tier-premium' },
    { key: 'cla_80k',  title: 'Classic',   price: '80k',  className: 'tier-classic' }
  ]

  return (
    <div id="menu" className="container fadeIn">
      <div className="menu-grid">
        {/* Ice Cream Tiers */}
        <div className="ice-cream-tiers">
          {tiers.map(tier => (
            <div key={tier.key} className={`tier-section ${tier.className}`}>
              <div className="tier-header">
                <h3 style={{ textTransform: 'capitalize' }}>{tier.title}</h3>
                <div className="tier-price">{tier.price}</div>
              </div>
              <div className="ice-grid">
                {menu.ice[tier.key].map(([name, img], index) => (
                  <div key={name} className="ice-card" style={{ animationDelay: `${index * 0.1}s` }}>
                    <div className="ice-image-wrapper">
                      <img src={`/${img}`} alt={name} />
                    </div>
                    <div className="ice-info">
                      <h4>{name}</h4>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Drinks */}
        <div className="drinks-section">
          <div className="drinks-header">
            <h3>{isVietnamese ? 'Đồ uống' : 'Drinks'}</h3>
          </div>
          <div className="drinks-grid">
            {menu.drk.map(([viName, enName, price]) => {
              const name = isVietnamese ? viName : enName

              return (
                <div key={viName} className="drink-item">
                  <span className="drink-name">{name}</span>
                  <span className="drink-price">{price === 0 ? (isVietnamese ? 'Miễn phí' : 'Free') : `${price}k`}</span>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Menu
