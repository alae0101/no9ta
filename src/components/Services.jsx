import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './Services.css'

gsap.registerPlugin(ScrollTrigger)

const services = [
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <circle cx="16" cy="16" r="15" stroke="#ff7a18" strokeWidth="1.5"/>
        <path d="M10 16c0-3.31 2.69-6 6-6s6 2.69 6 6-2.69 6-6 6" stroke="#ff7a18" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="16" cy="16" r="2" fill="#ff7a18"/>
        <path d="M16 10V8M16 24v-2M22 16h2M8 16h2" stroke="#ff7a18" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    title: 'Assistance intelligente 24/7',
    description: 'Notre solution intègre un chatbot IA avancé capable de gérer les demandes clients en temps réel, 24h/24, 7j/7. Réduction des délais de réponse et amélioration de la satisfaction client.',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <rect x="2" y="8" width="28" height="18" rx="4" stroke="#ff7a18" strokeWidth="1.5"/>
        <path d="M8 14h16M8 18h10" stroke="#ff7a18" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="24" cy="8" r="5" fill="#0f0f10" stroke="#ff7a18" strokeWidth="1.5"/>
        <path d="M22 8l1.5 1.5L26 6.5" stroke="#ff7a18" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: 'Prospection et fidélisation automatisée',
    description: "L'IA analyse le comportement des prospects et clients pour déclencher des actions marketing ciblées : relances automatiques, offres personnalisées, campagnes email/SMS intelligentes.",
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M28 8H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h24a2 2 0 0 0 2-2V10a2 2 0 0 0-2-2Z" stroke="#ff7a18" strokeWidth="1.5"/>
        <path d="M2 13h28M9 18h6M9 22h4" stroke="#ff7a18" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="24" cy="20" r="3" stroke="#ff7a18" strokeWidth="1.5"/>
        <path d="M24 18v2l1 1" stroke="#ff7a18" strokeWidth="1.2" strokeLinecap="round"/>
      </svg>
    ),
    title: 'Gestion centralisée du service client',
    description: 'Centralisez tous vos canaux de communication dans une interface unique. Suivi des tickets, historique client, escalade automatique et tableaux de bord analytiques en temps réel.',
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <rect x="4" y="4" width="10" height="10" rx="2" stroke="#ff7a18" strokeWidth="1.5"/>
        <rect x="18" y="4" width="10" height="10" rx="2" stroke="#ff7a18" strokeWidth="1.5"/>
        <rect x="4" y="18" width="10" height="10" rx="2" stroke="#ff7a18" strokeWidth="1.5"/>
        <rect x="18" y="18" width="10" height="10" rx="2" stroke="#ff7a18" strokeWidth="1.5"/>
        <circle cx="9" cy="9" r="2" fill="#ff7a18"/>
        <path d="M20 9h6M23 6v6M9 20l2 2-2 2M18 23h6" stroke="#ff7a18" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: 'Solutions dédiées au professionnel',
    description: "Gestion intelligente des stocks, suivi des commandes, analyse prédictive des ventes et tableaux de bord métiers pour les professionnels souhaitant optimiser chaque aspect de leur activité.",
  },
]

const Services = () => {
  const sectionRef = useRef(null)
  const titleRef = useRef(null)
  const cardsRef = useRef([])

  useEffect(() => {
    gsap.fromTo(titleRef.current,
      { x: -40, opacity: 0 },
      {
        x: 0, opacity: 1, duration: 0.8, ease: 'power2.out',
        scrollTrigger: { trigger: titleRef.current, start: 'top 85%' }
      }
    )

    cardsRef.current.forEach((card, i) => {
      if (!card) return
      gsap.fromTo(card,
        { y: 50, opacity: 0, scale: 0.96 },
        {
          y: 0, opacity: 1, scale: 1,
          duration: 0.7,
          delay: i * 0.12,
          ease: 'power2.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' }
        }
      )
    })
  }, [])

  return (
    <section id="services" className="services" ref={sectionRef}>
      <div className="container services-inner">
        <div className="services-header" ref={titleRef}>
          <span className="section-tag">Ce que nous offrons</span>
          <h2 className="services-title">Nos services</h2>
          <p className="services-subtitle">
            Des solutions IA complètes pour automatiser, optimiser<br />
            et transformer votre activité.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service, i) => (
            <div
              key={i}
              className="service-card"
              ref={el => cardsRef.current[i] = el}
            >
              <div className="service-icon-wrap">
                {service.icon}
              </div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-desc">{service.description}</p>
              <div className="service-arrow">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M4 10h12M11 5l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services
