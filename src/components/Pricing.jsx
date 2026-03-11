import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './Pricing.css'

gsap.registerPlugin(ScrollTrigger)

const plans = [
  {
    name: 'Basic',
    price: '699',
    period: 'MAD / mois',
    features: [
      'Chatbot IA 24/7',
      'Jusqu\'à 500 conversations/mois',
      'Tableau de bord basique',
      'Support par email',
      '1 canal intégré',
    ],
    cta: 'Commencer',
    highlighted: false,
  },
  {
    name: 'Avantage',
    price: '1499',
    period: 'MAD / mois',
    badge: 'Populaire',
    features: [
      'Tout le pack Basic',
      'Jusqu\'à 2000 conversations/mois',
      'Prospection automatisée',
      'CRM intégré',
      '5 canaux intégrés',
      'Support prioritaire',
    ],
    cta: 'Choisir ce plan',
    highlighted: true,
  },
  {
    name: 'Professionnel',
    price: '3499',
    period: 'MAD / mois',
    features: [
      'Tout le pack Avantage',
      'Conversations illimitées',
      'IA personnalisée',
      'Gestionnaire de compte dédié',
      'Canaux illimités',
      'API & intégrations custom',
      'SLA garanti 99.9%',
    ],
    cta: 'Contactez-nous',
    highlighted: false,
  },
]

const Pricing = () => {
  const sectionRef = useRef(null)
  const titleRef = useRef(null)
  const cardsRef = useRef([])

  useEffect(() => {
    gsap.fromTo(titleRef.current,
      { y: 40, opacity: 0 },
      {
        y: 0, opacity: 1, duration: 0.8,
        scrollTrigger: { trigger: titleRef.current, start: 'top 85%' }
      }
    )

    cardsRef.current.forEach((card, i) => {
      if (!card) return
      gsap.fromTo(card,
        { y: 60, opacity: 0, scale: 0.93 },
        {
          y: 0, opacity: 1, scale: 1,
          duration: 0.7,
          delay: i * 0.15,
          ease: 'back.out(1.4)',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' }
        }
      )
    })
  }, [])

  return (
    <section id="tarifs" className="pricing" ref={sectionRef}>
      <div className="container">
        <div className="pricing-header" ref={titleRef}>
          <span className="section-tag">Tarification</span>
          <h2 className="pricing-title">NOS TARIFS</h2>
          <p className="pricing-subtitle">
            Choisissez le plan adapté à votre entreprise. Pas de frais cachés.
          </p>
        </div>

        <div className="pricing-grid">
          {plans.map((plan, i) => (
            <div
              key={i}
              className={`pricing-card${plan.highlighted ? ' pricing-card--featured' : ''}`}
              ref={el => cardsRef.current[i] = el}
            >
              {plan.badge && <span className="pricing-badge">{plan.badge}</span>}
              <div className="pricing-plan-name">{plan.name}</div>
              <div className="pricing-price">
                <span className="price-amount">{plan.price}</span>
                <span className="price-period">{plan.period}</span>
              </div>

              <div className="pricing-divider" />

              <ul className="pricing-features">
                {plan.features.map((feat, fi) => (
                  <li key={fi} className="pricing-feature">
                    <span className="feat-check">
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <circle cx="8" cy="8" r="7" fill={plan.highlighted ? 'rgba(255,122,24,0.15)' : 'rgba(255,255,255,0.05)'}/>
                        <path d="M5 8l2 2 4-4" stroke="#ff7a18" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </span>
                    {feat}
                  </li>
                ))}
              </ul>

              <button className={plan.highlighted ? 'btn-primary pricing-btn' : 'btn-outline pricing-btn'}>
                {plan.cta}
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Pricing
