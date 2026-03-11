import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './Contact.css'

gsap.registerPlugin(ScrollTrigger)

const contactItems = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M2 4.5A1.5 1.5 0 0 1 3.5 3h13A1.5 1.5 0 0 1 18 4.5v11a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 2 15.5v-11Z" stroke="#ff7a18" strokeWidth="1.4"/>
        <path d="M2 5l8 6 8-6" stroke="#ff7a18" strokeWidth="1.4" strokeLinecap="round"/>
      </svg>
    ),
    label: 'Email',
    value: 'contact@nayaexpress.ai',
    href: 'mailto:contact@nayaexpress.ai',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M4 3h3l1.5 4L7 8.5a10 10 0 0 0 4.5 4.5L13 11.5l4 1.5v3a1 1 0 0 1-1 1C5.6 17 3 9 3 4a1 1 0 0 1 1-1Z" stroke="#ff7a18" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    label: 'Téléphone',
    value: '+212 6XX XXX XXX',
    href: 'tel:+212600000000',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M10 2a6 6 0 0 0-6 6c0 4.5 6 10 6 10s6-5.5 6-10a6 6 0 0 0-6-6Z" stroke="#ff7a18" strokeWidth="1.4"/>
        <circle cx="10" cy="8" r="2" stroke="#ff7a18" strokeWidth="1.4"/>
      </svg>
    ),
    label: 'Adresse',
    value: 'Casablanca, Maroc',
    href: '#',
  },
]

const Contact = () => {
  const sectionRef = useRef(null)
  const leftRef = useRef(null)
  const rightRef = useRef(null)

  useEffect(() => {
    gsap.fromTo(leftRef.current,
      { x: -50, opacity: 0 },
      {
        x: 0, opacity: 1, duration: 0.9, ease: 'power2.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' }
      }
    )
    gsap.fromTo(rightRef.current,
      { x: 50, opacity: 0 },
      {
        x: 0, opacity: 1, duration: 0.9, ease: 'power2.out', delay: 0.15,
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' }
      }
    )
  }, [])

  return (
    <section id="contact" className="contact" ref={sectionRef}>
      <div className="container contact-inner">
        {/* Left */}
        <div className="contact-left" ref={leftRef}>
          <span className="section-tag">Parlons-en</span>
          <h2 className="contact-title">Contactez-<br />nous</h2>
          <p className="contact-desc">
            Vous avez un projet en tête ? Notre équipe est prête à vous accompagner
            dans votre transformation digitale. Contactez-nous dès aujourd'hui et
            découvrez comment NAYAEXPRESS.AI peut révolutionner votre activité.
          </p>
          <button className="btn-primary contact-cta">
            Prendre rendez-vous
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>

        {/* Right */}
        <div className="contact-right" ref={rightRef}>
          <div className="contact-card">
            <h3 className="contact-card-title">Informations de contact</h3>
            <div className="contact-items">
              {contactItems.map((item, i) => (
                <a key={i} href={item.href} className="contact-item">
                  <div className="contact-item-icon">
                    {item.icon}
                  </div>
                  <div className="contact-item-info">
                    <span className="contact-item-label">{item.label}</span>
                    <span className="contact-item-value">{item.value}</span>
                  </div>
                </a>
              ))}
            </div>

            <div className="contact-divider" />

            <div className="contact-social">
              <span className="contact-social-label">Suivez-nous</span>
              <div className="contact-social-links">
                {['LinkedIn', 'Twitter', 'Facebook'].map(s => (
                  <a key={s} href="#" className="social-btn">{s[0]}</a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
