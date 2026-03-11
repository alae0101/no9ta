import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import './Hero.css'

const Hero = () => {
  const sectionRef = useRef(null)
  const titleRef = useRef(null)
  const subtitleRef = useRef(null)
  const descRef = useRef(null)
  const btnRef = useRef(null)
  const illustrationRef = useRef(null)
  const dotsRef = useRef([])

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.6 })

    tl.fromTo(titleRef.current,
      { x: -80, opacity: 0 },
      { x: 0, opacity: 1, duration: 1, ease: 'power3.out' }
    )
    .fromTo(descRef.current,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: 'power2.out' },
      '-=0.5'
    )
    .fromTo(btnRef.current,
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out' },
      '-=0.4'
    )
    .fromTo(illustrationRef.current,
      { x: 80, opacity: 0 },
      { x: 0, opacity: 1, duration: 1, ease: 'power3.out' },
      '-=1.2'
    )

    // Floating dots
    dotsRef.current.forEach((dot, i) => {
      if (!dot) return
      gsap.to(dot, {
        y: i % 2 === 0 ? -18 : 18,
        x: i % 3 === 0 ? 10 : -10,
        duration: 2.5 + i * 0.5,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
        delay: i * 0.3,
      })
    })
  }, [])

  return (
    <section id="hero" className="hero" ref={sectionRef}>
      {/* Decorative dots */}
      <span className="dot dot-orange hero-dot hero-dot-1" ref={el => dotsRef.current[0] = el} />
      <span className="dot dot-gray hero-dot hero-dot-2" ref={el => dotsRef.current[1] = el} />
      <span className="dot dot-orange hero-dot hero-dot-3" ref={el => dotsRef.current[2] = el} />
      <span className="dot dot-gray hero-dot hero-dot-4" ref={el => dotsRef.current[3] = el} />

      {/* Background glow */}
      <div className="hero-glow" />

      <div className="container hero-inner">
        {/* Left Content */}
        <div className="hero-content">
          <span className="section-tag">Plateforme IA #1 au Maroc</span>
          <h1 className="hero-title" ref={titleRef}>
            NOTRE MISSION<br />
            <span className="accent">NAYAEXPRESS.AI</span>
          </h1>
          <p className="hero-desc" ref={descRef}>
            NAYAEXPRESS.AI est une plateforme d'intelligence artificielle conçue pour aider
            les entreprises à <strong>automatiser leurs opérations</strong>, améliorer
            l'expérience client et accélérer leur transformation digitale grâce à des
            solutions intelligentes et évolutives.
          </p>
          <div className="hero-actions" ref={btnRef}>
            <button className="btn-primary">Démarrer maintenant</button>
            <button className="btn-outline">En savoir plus</button>
          </div>

          <div className="hero-stats">
            <div className="stat">
              <span className="stat-value">500+</span>
              <span className="stat-label">Entreprises</span>
            </div>
            <div className="stat-divider" />
            <div className="stat">
              <span className="stat-value">24/7</span>
              <span className="stat-label">Support IA</span>
            </div>
            <div className="stat-divider" />
            <div className="stat">
              <span className="stat-value">99%</span>
              <span className="stat-label">Satisfaction</span>
            </div>
          </div>
        </div>

        {/* Right Illustration */}
        <div className="hero-illustration" ref={illustrationRef}>
          <div className="hero-img-wrap">
            <RobotIllustration />
          </div>
        </div>
      </div>
    </section>
  )
}

const RobotIllustration = () => (
  <svg viewBox="0 0 480 400" fill="none" xmlns="http://www.w3.org/2000/svg" className="hero-svg">
    {/* Conveyor belt base */}
    <rect x="60" y="280" width="360" height="24" rx="12" fill="#1e1e20" />
    <rect x="60" y="280" width="360" height="24" rx="12" fill="url(#conveyorGrad)" />
    {/* Belt segments */}
    {[80,120,160,200,240,280,320,360].map((x,i) => (
      <line key={i} x1={x} y1="280" x2={x} y2="304" stroke="#2a2a2c" strokeWidth="2"/>
    ))}
    {/* Rollers */}
    <circle cx="72" cy="292" r="14" fill="#232325"/>
    <circle cx="408" cy="292" r="14" fill="#232325"/>
    <circle cx="72" cy="292" r="7" fill="#333335"/>
    <circle cx="408" cy="292" r="7" fill="#333335"/>

    {/* Packages */}
    <rect x="120" y="246" width="52" height="36" rx="6" fill="#ff7a18"/>
    <rect x="120" y="246" width="52" height="10" rx="3" fill="#cc6010"/>
    <line x1="146" y1="246" x2="146" y2="282" stroke="#cc6010" strokeWidth="2"/>
    <line x1="120" y1="263" x2="172" y2="263" stroke="#cc6010" strokeWidth="2"/>

    <rect x="210" y="252" width="44" height="30" rx="6" fill="#2a2a2c"/>
    <rect x="210" y="252" width="44" height="8" rx="3" fill="#3a3a3c"/>
    <line x1="232" y1="252" x2="232" y2="282" stroke="#3a3a3c" strokeWidth="2"/>

    <rect x="300" y="248" width="48" height="34" rx="6" fill="#ff7a18" opacity="0.7"/>
    <rect x="300" y="248" width="48" height="9" rx="3" fill="#cc6010" opacity="0.7"/>

    {/* Robot body */}
    <rect x="200" y="140" width="80" height="100" rx="12" fill="#1e1e20"/>
    <rect x="200" y="140" width="80" height="100" rx="12" fill="url(#robotBodyGrad)"/>

    {/* Robot head */}
    <rect x="214" y="98" width="52" height="44" rx="10" fill="#232325"/>
    <rect x="218" y="102" width="44" height="36" rx="8" fill="#1a1a1c"/>
    {/* Eyes */}
    <circle cx="230" cy="116" r="7" fill="#ff7a18"/>
    <circle cx="250" cy="116" r="7" fill="#ff7a18"/>
    <circle cx="230" cy="116" r="3" fill="#fff"/>
    <circle cx="250" cy="116" r="3" fill="#fff"/>
    {/* Mouth */}
    <rect x="226" y="128" width="28" height="4" rx="2" fill="#ff7a18" opacity="0.5"/>

    {/* Antenna */}
    <line x1="240" y1="98" x2="240" y2="76" stroke="#3a3a3c" strokeWidth="3"/>
    <circle cx="240" cy="72" r="6" fill="#ff7a18"/>
    <circle cx="240" cy="72" r="3" fill="#fff" opacity="0.8"/>

    {/* Arms */}
    <rect x="160" y="150" width="44" height="16" rx="8" fill="#1e1e20"/>
    <rect x="160" y="150" width="44" height="16" rx="8" fill="url(#armGrad)"/>
    <rect x="147" y="148" width="16" height="20" rx="8" fill="#2a2a2c"/>

    <rect x="276" y="150" width="44" height="16" rx="8" fill="#1e1e20"/>
    <rect x="276" y="150" width="44" height="16" rx="8" fill="url(#armGradR)"/>
    <rect x="317" y="148" width="16" height="20" rx="8" fill="#2a2a2c"/>

    {/* Legs */}
    <rect x="215" y="238" width="22" height="44" rx="8" fill="#1e1e20"/>
    <rect x="243" y="238" width="22" height="44" rx="8" fill="#1e1e20"/>
    <rect x="210" y="275" width="32" height="12" rx="6" fill="#232325"/>
    <rect x="237" y="275" width="32" height="12" rx="6" fill="#232325"/>

    {/* Screen on body */}
    <rect x="214" y="158" width="52" height="34" rx="6" fill="#0d0d0e"/>
    <rect x="218" y="162" width="44" height="26" rx="4" fill="#0a1520"/>
    {/* Screen content lines */}
    <rect x="222" y="167" width="24" height="3" rx="1.5" fill="#ff7a18" opacity="0.9"/>
    <rect x="222" y="174" width="36" height="2" rx="1" fill="#2a4a6a"/>
    <rect x="222" y="179" width="30" height="2" rx="1" fill="#2a4a6a"/>
    <rect x="222" y="184" width="20" height="2" rx="1" fill="#ff7a18" opacity="0.4"/>

    {/* Small robot top right */}
    <rect x="330" y="190" width="50" height="66" rx="8" fill="#1a1a1c"/>
    <rect x="338" y="172" width="34" height="20" rx="6" fill="#202022"/>
    <circle cx="349" cy="180" r="4" fill="#ff7a18"/>
    <circle cx="361" cy="180" r="4" fill="#ff7a18"/>
    <circle cx="349" cy="180" r="2" fill="#fff"/>
    <circle cx="361" cy="180" r="2" fill="#fff"/>
    <line x1="355" y1="172" x2="355" y2="158" stroke="#333" strokeWidth="2"/>
    <circle cx="355" cy="154" r="4" fill="#ff7a18" opacity="0.7"/>
    <rect x="320" y="206" width="10" height="30" rx="5" fill="#2a2a2c"/>
    <rect x="380" y="206" width="10" height="30" rx="5" fill="#2a2a2c"/>

    {/* Floating particles */}
    <circle cx="100" cy="180" r="5" fill="#ff7a18" opacity="0.6"/>
    <circle cx="380" cy="140" r="4" fill="#ff7a18" opacity="0.4"/>
    <circle cx="130" cy="240" r="3" fill="rgba(255,255,255,0.2)"/>
    <circle cx="420" cy="220" r="6" fill="rgba(255,255,255,0.1)"/>

    {/* WiFi/signal arcs around head */}
    <path d="M 200 82 Q 240 50 280 82" stroke="#ff7a18" strokeWidth="2" fill="none" opacity="0.3" strokeDasharray="4 3"/>
    <path d="M 188 72 Q 240 30 292 72" stroke="#ff7a18" strokeWidth="1.5" fill="none" opacity="0.15" strokeDasharray="4 3"/>

    {/* Gradients */}
    <defs>
      <linearGradient id="conveyorGrad" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#1a1a1c"/>
        <stop offset="50%" stopColor="#242426"/>
        <stop offset="100%" stopColor="#1a1a1c"/>
      </linearGradient>
      <linearGradient id="robotBodyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#2a2a2c"/>
        <stop offset="100%" stopColor="#1a1a1c"/>
      </linearGradient>
      <linearGradient id="armGrad" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#2a2a2c"/>
        <stop offset="100%" stopColor="#1e1e20"/>
      </linearGradient>
      <linearGradient id="armGradR" x1="100%" y1="0%" x2="0%" y2="0%">
        <stop offset="0%" stopColor="#2a2a2c"/>
        <stop offset="100%" stopColor="#1e1e20"/>
      </linearGradient>
    </defs>
  </svg>
)

export default Hero
