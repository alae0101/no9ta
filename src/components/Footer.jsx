import './Footer.css'

const Footer = () => {
  const columns = [
    {
      title: 'Entreprise',
      links: [
        { label: 'À propos de nous', href: '#' },
        { label: 'Services', href: '#services' },
        { label: 'Produits', href: '#' },
      ],
    },
    {
      title: 'Légal',
      links: [
        { label: 'Préférences de cookies', href: '#' },
        { label: "Conditions d'utilisation", href: '#' },
        { label: 'Politique de confidentialité', href: '#' },
      ],
    },
    {
      title: 'Support',
      links: [
        { label: 'Contact', href: '#contact' },
        { label: 'FAQ', href: '#' },
      ],
    },
  ]

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-top">
          {/* Logo + description */}
          <div className="footer-brand">
            <a href="#" className="footer-logo">
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                <rect width="28" height="28" rx="8" fill="#ff7a18"/>
                <path d="M7 14l7-7 7 7-7 7-7-7z" fill="white"/>
              </svg>
              <span className="footer-logo-text">NAYA<span className="accent"> EXPRESS</span></span>
            </a>
            <p className="footer-brand-desc">
              Plateforme IA dédiée à l'automatisation et à la transformation digitale des entreprises marocaines.
            </p>
            <div className="footer-social">
              {['Li', 'Tw', 'Fb', 'Ig'].map(s => (
                <a key={s} href="#" className="footer-social-btn">{s}</a>
              ))}
            </div>
          </div>

          {/* Nav columns */}
          <div className="footer-nav">
            {columns.map((col, i) => (
              <div key={i} className="footer-col">
                <h4 className="footer-col-title">{col.title}</h4>
                <ul className="footer-col-links">
                  {col.links.map((link, li) => (
                    <li key={li}>
                      <a href={link.href} className="footer-link">{link.label}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="footer-bottom">
          <p className="footer-copy">© 2025 Naya express – Tous droits réservés</p>
          <div className="footer-bottom-links">
            <a href="#" className="footer-bottom-link">Confidentialité</a>
            <a href="#" className="footer-bottom-link">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
