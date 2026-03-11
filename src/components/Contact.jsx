import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './Contact.css'

gsap.registerPlugin(ScrollTrigger)

const Contact = () => {
  const sectionRef = useRef(null)
  const formBoxRef = useRef(null)

  useEffect(() => {
    gsap.fromTo(formBoxRef.current,
      { y: 50, opacity: 0 },
      {
        y: 0, opacity: 1, duration: 0.9, ease: 'power2.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' }
      }
    )
  }, [])

  return (
    <section id="contact" className="contact-section" ref={sectionRef}>
      <h2 className="contact-main-title">Contactez-nous</h2>
      
      <div className="contact-wrapper" ref={formBoxRef}>
        <div className="contact-form-side">
          <p className="contact-desc">
            Vous avez un projet en tête ? Notre équipe est prête à vous accompagner
            dans votre transformation digitale. Contactez-nous dès aujourd'hui.
          </p>

          {/* Using Web3Forms */}
          <form action="https://api.web3forms.com/submit" method="POST" className="web3-contact-form">
            <input type="hidden" name="access_key" value="3946c4da-5f9d-4ec5-9672-794346fdc405" />
            
            <div className="form-row">
              <div className="form-group">
                <label>Nom complet</label>
                <input type="text" name="name" placeholder="Votre nom" required />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input type="email" name="email" placeholder="votre@email.com" required />
              </div>
            </div>
            
            <div className="form-row">
              <div className="form-group">
                <label>Téléphone</label>
                <input type="tel" name="phone" placeholder="+212 600 000 000" />
              </div>
              <div className="form-group">
                <label>Objet</label>
                <input type="text" name="subject" placeholder="Sujet de votre message" required />
              </div>
            </div>
            
            <div className="form-group">
              <label>Message</label>
              <textarea name="message" placeholder="Comment pouvons-nous vous aider ?" rows="5" required></textarea>
            </div>
            
            <div className="form-submit-wrapper">
              <button type="submit" className="submit-btn">
                Envoyer le message
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact
