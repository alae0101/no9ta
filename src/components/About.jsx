import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './About.css'

gsap.registerPlugin(ScrollTrigger)

const blocks = [
  {
    align: 'right',
    title: 'NAYAEXPRESS.AI',
    text: "Nous sommes une plateforme d'intelligence artificielle conçue pour accompagner les entreprises dans leur transformation digitale. Grâce à nos outils IA avancés, nous digitalisons et automatisons vos processus métiers pour vous permettre de vous concentrer sur l'essentiel : la croissance.",
    icon: (
      <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="about-icon-svg">
        <circle cx="60" cy="60" r="58" fill="#1a1a1c" stroke="#ff7a18" strokeWidth="1.5" opacity="0.5"/>
        <rect x="30" y="45" width="60" height="40" rx="8" fill="#232325"/>
        <rect x="38" y="35" width="44" height="12" rx="4" fill="#2a2a2c"/>
        <circle cx="49" cy="41" r="4" fill="#ff7a18"/>
        <circle cx="61" cy="41" r="4" fill="#ff7a18" opacity="0.5"/>
        <circle cx="73" cy="41" r="4" fill="#ff7a18" opacity="0.3"/>
        <rect x="38" y="55" width="44" height="3" rx="1.5" fill="#ff7a18" opacity="0.8"/>
        <rect x="38" y="62" width="32" height="3" rx="1.5" fill="#3a3a3c"/>
        <rect x="38" y="69" width="38" height="3" rx="1.5" fill="#3a3a3c"/>
        <rect x="38" y="76" width="24" height="3" rx="1.5" fill="#ff7a18" opacity="0.4"/>
        <rect x="50" y="85" width="20" height="4" rx="2" fill="#2a2a2c"/>
        <rect x="40" y="89" width="40" height="5" rx="2.5" fill="#2a2a2c"/>
      </svg>
    ),
  },
  {
    align: 'left',
    title: 'Notre engagement',
    text: "Chez NAYAEXPRESS.AI, nous plaçons l'humain au cœur de notre vision. Nous accompagnons les entreprises dans leur transition vers le digital en leur proposant des outils fiables, intelligents et accessibles. Notre engagement : des solutions sur mesure qui s'adaptent à vos besoins spécifiques et évoluent avec votre entreprise.",
    icon: (
      <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="about-icon-svg">
        <circle cx="60" cy="60" r="58" fill="#1a1a1c" stroke="#ff7a18" strokeWidth="1.5" opacity="0.5"/>
        <path d="M35 75 C35 55 85 55 85 75" stroke="#ff7a18" strokeWidth="2" fill="none"/>
        <circle cx="60" cy="45" r="12" fill="#232325" stroke="#ff7a18" strokeWidth="1.5"/>
        <circle cx="60" cy="45" r="6" fill="#ff7a18"/>
        <path d="M48 72 L52 65 L60 70 L68 65 L72 72" stroke="#ff7a18" strokeWidth="1.5" fill="none" strokeLinejoin="round"/>
        <circle cx="38" cy="58" r="8" fill="#232325" stroke="#ff7a18" strokeWidth="1" opacity="0.6"/>
        <circle cx="38" cy="58" r="4" fill="#ff7a18" opacity="0.5"/>
        <circle cx="82" cy="58" r="8" fill="#232325" stroke="#ff7a18" strokeWidth="1" opacity="0.6"/>
        <circle cx="82" cy="58" r="4" fill="#ff7a18" opacity="0.5"/>
      </svg>
    ),
  },
  {
    align: 'right',
    title: 'Notre promesse',
    text: "Automatiser pour mieux servir. Chaque solution que nous déployons vise un seul objectif : vous faire gagner du temps, réduire les coûts et offrir à vos clients une expérience exceptionnelle. Nous promettons des résultats mesurables dès les premières semaines de déploiement.",
    icon: (
      <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="about-icon-svg">
        <circle cx="60" cy="60" r="58" fill="#1a1a1c" stroke="#ff7a18" strokeWidth="1.5" opacity="0.5"/>
        <path d="M40 65 L55 80 L85 45" stroke="#ff7a18" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="60" cy="60" r="25" stroke="#ff7a18" strokeWidth="1.5" strokeDasharray="6 3" opacity="0.4"/>
        <circle cx="60" cy="60" r="32" stroke="#ff7a18" strokeWidth="1" strokeDasharray="4 4" opacity="0.2"/>
      </svg>
    ),
  },
]

const About = () => {
  const blocksRef = useRef([])

  useEffect(() => {
    blocksRef.current.forEach((block, i) => {
      if (!block) return
      gsap.fromTo(block,
        { y: 60, opacity: 0 },
        {
          y: 0, opacity: 1,
          duration: 0.9,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: block,
            start: 'top 82%',
          }
        }
      )
    })
  }, [])

  return (
    <section id="entreprise" className="about">
      <div className="container">
        <div className="about-blocks">
          {blocks.map((block, i) => (
            <div
              key={i}
              className={`about-block about-block--${block.align}`}
              ref={el => blocksRef.current[i] = el}
            >
              <div className="about-icon">
                {block.icon}
              </div>
              <div className="about-text">
                <h2 className="about-title">{block.title}</h2>
                <p className="about-desc">{block.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default About
