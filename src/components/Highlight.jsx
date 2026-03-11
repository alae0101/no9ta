import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './Highlight.css'

gsap.registerPlugin(ScrollTrigger)

const Highlight = () => {
  const sectionRef = useRef(null)
  const tagRef = useRef(null)
  const titleRef = useRef(null)
  const dotsRef = useRef([])

  useEffect(() => {
    gsap.fromTo(tagRef.current,
      { y: 30, opacity: 0 },
      {
        y: 0, opacity: 1, duration: 0.7,
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' }
      }
    )

    // Split text animation word by word
    const words = titleRef.current.querySelectorAll('.hl-word')
    gsap.fromTo(words,
      { y: 40, opacity: 0 },
      {
        y: 0, opacity: 1, duration: 0.6,
        stagger: 0.08,
        ease: 'power2.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' }
      }
    )

    // Floating dots
    dotsRef.current.forEach((dot, i) => {
      if (!dot) return
      gsap.to(dot, {
        y: i % 2 === 0 ? -20 : 20,
        x: i % 3 === 0 ? 12 : -12,
        duration: 3 + i * 0.6,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
        delay: i * 0.4,
      })
    })
  }, [])

  const fullText = "L'intelligence qui connecte, automatise et transforme vos relations clients"
  const words = fullText.split(' ')

  return (
    <section className="highlight" ref={sectionRef}>
      {/* Floating dots */}
      {[
        { cls: 'hl-dot hl-dot-1 dot dot-orange', ref: 0 },
        { cls: 'hl-dot hl-dot-2 dot dot-gray', ref: 1 },
        { cls: 'hl-dot hl-dot-3 dot dot-orange', ref: 2 },
        { cls: 'hl-dot hl-dot-4 dot dot-gray', ref: 3 },
        { cls: 'hl-dot hl-dot-5 dot dot-orange', ref: 4 },
        { cls: 'hl-dot hl-dot-6 dot dot-gray', ref: 5 },
      ].map((d, i) => (
        <span key={i} className={d.cls} ref={el => dotsRef.current[d.ref] = el} />
      ))}

      <div className="container highlight-inner">
        <span className="section-tag" ref={tagRef}>NAYAEXPRESS.AI</span>
        <h2 className="highlight-title" ref={titleRef}>
          {words.map((word, i) => (
            <span key={i} className={`hl-word${['connecte,', 'automatise', 'transforme'].includes(word) ? ' hl-accent' : ''}`}>
              {word}{' '}
            </span>
          ))}
        </h2>
      </div>
    </section>
  )
}

export default Highlight
