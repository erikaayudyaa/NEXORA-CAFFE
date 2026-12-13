
import { useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import {
  ArrowDown,
  ArrowUpRight,
  ArrowUp,
  Menu,
  X
} from 'lucide-react'
import './App.css'

gsap.registerPlugin(ScrollTrigger)

// Disable browser scroll position restoration
if ('scrollRestoration' in window.history) {
  window.history.scrollRestoration = 'manual'
}

window.scrollTo(0, 0)

function App() {
  const appRef = useRef(null)
  const cursorRef = useRef(null)

  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [loading, setLoading] = useState(true)

  useLayoutEffect(() => {
    // ALWAYS START FROM TOP ON REFRESH
    window.history.scrollRestoration = 'manual'
    window.scrollTo(0, 0)

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

   const lenis = new Lenis({
  duration: reduceMotion ? 0.1 : 1.2,
  smoothWheel: !reduceMotion,
  wheelMultiplier: 0.65,
  touchMultiplier: 1,
  anchors: false,
  lerp: 0.08
})

    // Force page to start at the top
    lenis.scrollTo(0, { immediate: true })

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        lenis.scrollTo(0, { immediate: true })
        ScrollTrigger.refresh()
      })
    })

    lenis.on('scroll', ({ scroll }) => {
      ScrollTrigger.update()
      setScrolled(scroll > 40)
    })

    const update = (time) => lenis.raf(time * 1000)
    gsap.ticker.add(update)
    gsap.ticker.lagSmoothing(0)

    const ctx = gsap.context(() => {
      // PRELOADER
      const loader = gsap.timeline({
        onComplete: () => {
          setLoading(false)

          requestAnimationFrame(() => {
            ScrollTrigger.refresh()
          })
        }
      })

      loader
        .to('.preloader-progress', {
          scaleX: 1,
          duration: reduceMotion ? 0.1 : 1.5,
          ease: 'power2.inOut'
        })
        .to('.preloader-counter', {
          duration: 0.1,
          onStart: () => {
            const counter = document.querySelector('.preloader-counter')
            if (counter) counter.textContent = '100%'
          }
        })
        .to('.preloader-content', {
          y: -25,
          opacity: 0,
          duration: 0.4
        })
        .to('.preloader', {
          yPercent: -100,
          duration: 0.9,
          ease: 'power4.inOut'
        })

      // HERO INTRO
      const intro = gsap.timeline({
        delay: reduceMotion ? 0 : 1.3
      })

      intro
        .from('.hero-image', {
          scale: 1.2,
          duration: 2,
          ease: 'power3.out'
        })
        .from('.hero-product', {
          x: 90,
          opacity: 0,
          duration: 1.8,
          ease: 'power3.out'
        }, '-=1.5')
        .from(
          '.hero-kicker, .hero-title, .hero-description, .hero-actions',
          {
            y: 45,
            opacity: 0,
            duration: 1,
            stagger: 0.15,
            ease: 'power3.out'
          },
          '-=1.2'
        )
        .from(
          '.navbar',
          {
            y: -30,
            opacity: 0,
            duration: 0.8
          },
          '-=1'
        )

      // GLOBAL SCROLL PROGRESS
      gsap.to('.scroll-progress-fill', {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: appRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.25
        }
      })

      // STACK HEADING REVEAL
      gsap.from('.stack-heading > *', {
        y: 45,
        opacity: 0,
        stagger: 0.13,
        duration: 1.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.stack-section',
          start: 'top 65%',
          once: true
        }
      })

      // MENU FOOTNOTE REVEAL
      gsap.from('.menu-bottom-note', {
        y: 25,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.menu-bottom-note',
          start: 'top 90%',
          once: true
        }
      })

      // FOOTER REVEAL
      gsap.from('.footer > *', {
        y: 20,
        opacity: 0,
        stagger: 0.1,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.footer',
          start: 'top 95%',
          once: true
        }
      })

      // HERO PARALLAX
      gsap.to('.hero-image', {
        yPercent: 18,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: 'bottom top',
          scrub: true
        }
      })

      // EXPERIENCE — EDITORIAL MOTION
      const experienceReveal = gsap.timeline({
        scrollTrigger: {
          trigger: '.intro-section',
          start: 'top 70%',
          once: true
        }
      })

      experienceReveal
        .from('.intro-topline', {
          y: 20,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out'
        })
        .from('.intro-copy .eyebrow', {
          y: 25,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out'
        }, '-=0.3')
        .from('.intro-heading', {
          y: 75,
          opacity: 0,
          duration: 1.2,
          ease: 'power4.out'
        }, '-=0.3')
        .from('.intro-description', {
          y: 30,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out'
        }, '-=0.55')
        .from('.text-link', {
          y: 20,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out'
        }, '-=0.4')
        .from('.intro-visual', {
          clipPath: 'inset(12% 12% 12% 12%)',
          scale: 1.08,
          opacity: 0,
          duration: 1.4,
          ease: 'power3.out'
        }, '-=1.1')

      // IMAGE PARALLAX
      gsap.to('.intro-image', {
        yPercent: -10,
        ease: 'none',
        scrollTrigger: {
          trigger: '.intro-section',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1
        }
      })

      // STACKED STORY
      const stack = gsap.timeline({
        scrollTrigger: {
          trigger: '.stack-section',
          start: 'top top',
          end: '+=3000',
          scrub: 1.8,
          pin: true
        }
      })

      stack
        .to('.stack-card-one', {
          yPercent: -115,
          rotate: -8,
          scale: 0.82,
          opacity: 0.45,
          ease: 'power2.inOut'
        })
        .to(
          '.stack-card-two',
          {
            yPercent: -110,
            rotate: 7,
            scale: 0.84,
            opacity: 0.5,
            ease: 'power2.inOut'
          },
          '<0.15'
        )
        .to(
          '.stack-card-three',
          {
            scale: 1,
            rotate: 0,
            ease: 'power2.out'
          },
          '<0.15'
        )

      // STACK IMAGE PARALLAX
      gsap.utils.toArray('.stack-card-image').forEach((image) => {
        gsap.fromTo(
          image,
          { scale: 1.15 },
          {
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: image,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true
            }
          }
        )
      })

      // MENU REVEAL
      gsap.from('.menu-heading', {
        y: 70,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.menu-section',
          start: 'top 75%',
          once: true
        }
      })

      gsap.from('.menu-card', {
        y: 60,
        opacity: 0,
        rotate: 2,
        stagger: 0.2,
        duration: 1.2,
        ease: 'power3.out',
        immediateRender: false,
        scrollTrigger: {
          trigger: '.menu-grid',
          start: 'top 85%',
          once: true
        }
      })

      // MENU PHOTO REVEAL
      gsap.utils.toArray('.menu-photo').forEach((photo) => {
        gsap.from(photo, {
          clipPath: 'inset(12% 12% 12% 12%)',
          scale: 1.12,
          duration: 1.3,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: photo,
            start: 'top 85%'
          }
        })
      })

      // ORIGIN STORY
      gsap.from('.origin-visual', {
        x: -80,
        opacity: 0,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.origin-section',
          start: 'top 70%',
          toggleActions: 'play none none reverse'
        }
      })

      // ORIGIN STORY — EDITORIAL REVEAL
      const originReveal = gsap.timeline({
        scrollTrigger: {
          trigger: '.origin-section',
          start: 'top 70%',
          toggleActions: 'play none none reverse'
        }
      })

      originReveal
        .from('.origin-copy .eyebrow', {
          y: 20,
          opacity: 0,
          duration: 0.7,
          ease: 'power3.out'
        })
        .from('.origin-copy h2', {
          y: 65,
          opacity: 0,
          duration: 1.1,
          ease: 'power4.out'
        }, '-=0.25')
        .from('.origin-copy h2 em', {
          x: 35,
          duration: 1.1,
          ease: 'power3.out'
        }, '-=0.7')
        .from('.origin-description', {
          y: 30,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out'
        }, '-=0.55')
        .from('.origin-details > div', {
          y: 35,
          opacity: 0,
          stagger: 0.18,
          duration: 0.8,
          ease: 'power3.out'
        }, '-=0.35')
        .from('.origin-link', {
          y: 20,
          opacity: 0,
          duration: 0.7,
          ease: 'power3.out'
        }, '-=0.3')

      gsap.fromTo(
        '.origin-video',
        { scale: 1.12 },
        {
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.origin-section',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1
          }
        }
      )

      gsap.to('.origin-video', {
        yPercent: 8,
        ease: 'none',
        scrollTrigger: {
          trigger: '.origin-section',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1
        }
      })

      // FINAL SECTION
      gsap.from('.final-image', {
        scale: 1.2,
        scrollTrigger: {
          trigger: '.final-section',
          start: 'top bottom',
          end: 'bottom bottom',
          scrub: true
        }
      })

      gsap.from('.final-content > *', {
        y: 60,
        opacity: 0,
        stagger: 0.15,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.final-section',
          start: 'top 60%'
        }
      })
    }, appRef)

    // CUSTOM CURSOR
    const cursor = cursorRef.current
    let moveX
    let moveY

    const canUseCustomCursor =
      cursor &&
      !reduceMotion &&
      window.matchMedia('(hover: hover) and (pointer: fine)').matches

    const handleMove = (event) => {
      moveX(event.clientX - 18)
      moveY(event.clientY - 18)
      cursor.classList.add('is-visible')
    }

    const handleOver = (event) => {
      if (event.target.closest('a, button, .menu-card')) {
        cursor.classList.add('is-hovering')
      } else {
        cursor.classList.remove('is-hovering')
      }
    }

    const handleLeave = () => {
      cursor.classList.remove('is-visible')
    }

    if (canUseCustomCursor) {
      moveX = gsap.quickTo(cursor, 'x', {
        duration: 0.35,
        ease: 'power3'
      })

      moveY = gsap.quickTo(cursor, 'y', {
        duration: 0.35,
        ease: 'power3'
      })

      window.addEventListener('pointermove', handleMove)
      document.addEventListener('pointerover', handleOver)
      document.addEventListener('pointerleave', handleLeave)
    }

    return () => {
      ctx.revert()
      gsap.ticker.remove(update)
      lenis.destroy()

      if (canUseCustomCursor) {
        window.removeEventListener('pointermove', handleMove)
        document.removeEventListener('pointerover', handleOver)
        document.removeEventListener('pointerleave', handleLeave)
      }
    }
  }, [])

  const closeMenu = () => setMenuOpen(false)
  const handleNavigation = (event, target) => {
  event.preventDefault()
  setMenuOpen(false)

  if (target === '#home') {
    lenisRef.current?.scrollTo(0)
    return
  }

  const section = document.querySelector(target)

  if (section) {
    lenisRef.current?.scrollTo(section, {
      offset: -20,
      duration: 1.2
    })
  }
}

  const scrollToTop = () => {
    closeMenu()
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <main ref={appRef}>
      <div className="scroll-progress">
        <div className="scroll-progress-fill" />
      </div>

      {/* PRELOADER */}
      {loading && (
        <div className="preloader">
          <div className="preloader-content">
            <div className="preloader-logo">
              NEXORA<span>.</span>
            </div>

            <p>PREPARING YOUR EXPERIENCE</p>

            <div className="preloader-track">
              <div className="preloader-progress" />
            </div>

            <div className="preloader-bottom">
              <span>COFFEE, BEYOND THE ORDINARY</span>
              <span className="preloader-counter">00%</span>
            </div>
          </div>
        </div>
      )}

      {/* CUSTOM CURSOR */}
      <div className="custom-cursor" ref={cursorRef}>
        <span />
      </div>

      {/* NAVIGATION */}
      <nav className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
        <a href="#home" className="brand" onClick={closeMenu}>
          NEXORA<span>.</span>
        </a>

        <div className={`nav-links ${menuOpen ? 'active' : ''}`}>
          <a href="#experience" onClick={closeMenu}>
            Experience
          </a>

          <a href="#menu" onClick={closeMenu}>
            The Menu
          </a>

          <a href="#origin" onClick={closeMenu}>
            Our Story
          </a>
        </div>

        <button
          className="mobile-menu"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </nav>

      {/* HERO */}
      <section className="hero" id="home">
        <div className="hero-motion-bg">
  <div className="coffee-orb orb-one" />
  <div className="coffee-orb orb-two" />
  <div className="coffee-smoke smoke-one" />
  <div className="coffee-smoke smoke-two" />

  {Array.from({ length: 18 }).map((_, i) => (
    <span
      className="coffee-particle"
      key={i}
      style={{
        left: `${(i * 37) % 100}%`,
        animationDelay: `${(i % 7) * -1.8}s`,
        animationDuration: `${7 + (i % 5) * 2}s`
      }}
    />
  ))}
</div>
        <div className="hero-image" />
        <div className="hero-shade" />
        <div className="hero-ambient-light" />

        {/* COFFEE PRODUCT IMAGE */}
        <div className="hero-product">
          <div className="hero-product-glow" />

          <img
            src="/coffee-cup.webp"
            alt="NEXORA signature coffee"
          />
        </div>

        <div className="hero-content">
          <p className="hero-kicker">
            <span /> COFFEE, BEYOND THE ORDINARY
          </p>

          <h1 className="hero-title">
            A DIFFERENT
            <br />
            KIND OF
            <br />
            <em>ENERGY.</em>
          </h1>

          <p className="hero-description">
            More than a cup. A space to slow down,
            reconnect, and discover something new.
          </p>

          <div className="hero-actions">
            <a href="#experience" className="primary-button">
              Discover NEXORA <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="intro-section" id="experience">
        <div className="intro-topline">
          <span>THE NEXORA PHILOSOPHY</span>
        </div>

        <div className="intro-layout">
          <div className="intro-copy">
            <p className="eyebrow">NOT JUST ANOTHER COFFEE</p>
            <div className="origin-atmosphere">
  <div className="origin-light origin-light-one" />
  <div className="origin-light origin-light-two" />

  {Array.from({ length: 12 }).map((_, i) => (
    <span
      className="origin-particle"
      key={i}
      style={{
        left: `${(i * 43) % 100}%`,
        animationDelay: `${i * -1.3}s`,
        animationDuration: `${8 + (i % 4) * 2}s`
      }}
    />
  ))}
</div>

            <h2 className="intro-heading">
              Find your
              <br />
              <em>own rhythm.</em>
            </h2>

            <p className="intro-description">
              Some moments deserve more than a quick coffee.
              NEXORA is made for the conversations, the
              quiet pauses, and the ideas that happen in between.
            </p>

            <a href="#origin" className="text-link">
              GET TO KNOW US <ArrowUpRight size={16} />
            </a>
          </div>

          <div className="intro-visual">
            <div className="intro-image" />
            <span className="image-caption">A MOMENT, YOURS.</span>
          </div>
        </div>
      </section>

      {/* STACKED STORY */}
      <section className="stack-section">
        <div className="stack-atmosphere" aria-hidden="true">
          <span className="coffee-bean bean-one" />
          <span className="coffee-bean bean-two" />
          <span className="coffee-bean bean-three" />

          <span className="coffee-dust dust-one" />
          <span className="coffee-dust dust-two" />
          <span className="coffee-dust dust-three" />
          <span className="coffee-dust dust-four" />
          <span className="coffee-dust dust-five" />
          <span className="coffee-dust dust-six" />
        </div>

        <div className="stack-heading">
          <p className="eyebrow">A WORLD OF ITS OWN</p>

          <h2>
            Made to be <em>experienced.</em>
          </h2>

          <p>Every layer has a story. Take your time.</p>
        </div>

        <div className="stack-stage">
          <article className="stack-card stack-card-one">
            <div className="stack-card-image image-one" />

            <div className="stack-card-copy">
              <span>THE ORIGIN</span>

              <h3>
                Rooted in
                <br />
                <em>every detail.</em>
              </h3>

              <p>Good things begin with the right ingredients.</p>
            </div>
          </article>

          <article className="stack-card stack-card-two">
            <div className="stack-card-image image-two" />

            <div className="stack-card-copy">
              <span>02 — THE CRAFT</span>

              <h3>
                Made with
                <br />
                <em>intention.</em>
              </h3>

              <p>Thoughtful craft in every single pour.</p>
            </div>
          </article>

          <article className="stack-card stack-card-three">
            <div className="stack-card-image image-three" />

            <div className="stack-card-copy">
              <span>03 — THE MOMENT</span>

              <h3>
                Stay for
                <br />
                <em>the feeling.</em>
              </h3>

              <p>Because the best part is everything around it.</p>
              <div className="unexpected-atmosphere">
  <div className="unexpected-glow glow-a" />
  <div className="unexpected-glow glow-b" />
  <div className="unexpected-ring ring-a" />
  <div className="unexpected-ring ring-b" />
  <div className="unexpected-streak" />

  {Array.from({ length: 28 }).map((_, i) => (
    <span
      className="unexpected-particle"
      key={i}
      style={{
        left: `${(i * 37) % 100}%`,
        top: `${(i * 61) % 100}%`,
        animationDelay: `${i * -0.7}s`,
        animationDuration: `${6 + (i % 6) * 2}s`
      }}
    />
  ))}
</div>
            </div>
          </article>
        </div>

        <div className="stack-progress">
          SCROLL THROUGH THE STORY ↓
        </div>
      </section>

      {/* MENU */}
      <section className="menu-section" id="menu">
        <div className="menu-heading">
          <div>
            <p className="eyebrow">THE NEXORA SELECTION</p>

            <h2>
              A menu for
              <br />
              <em>every mood.</em>
            </h2>
          </div>
        </div>

        <div className="menu-grid">
          <article className="menu-card menu-card-large">
            <div className="menu-photo menu-photo-one">
              <a
                className="menu-photo-action"
                href="mailto:hello@nexora.cafe?subject=The%20Originals"
                aria-label="Ask about The Originals"
              >
                <ArrowUpRight />
              </a>
            </div>

            <div className="menu-card-info">
              <div>
                <span>SIGNATURE</span>
                <h3>The Originals</h3>

                <p className="menu-card-description">
                  Discover the signature side of NEXORA.
                </p>
              </div>

              <ArrowUpRight className="menu-card-arrow" />
            </div>
          </article>

          <article className="menu-card">
            <div className="menu-photo menu-photo-two">
              <a
                className="menu-photo-action"
                href="mailto:hello@nexora.cafe?subject=Slow%20Brew"
                aria-label="Ask about Slow Brew"
              >
                <ArrowUpRight />
              </a>
            </div>

            <div className="menu-card-info">
              <div>
                <span>SLOW MOMENTS</span>
                <h3>Slow Brew</h3>

                <p className="menu-card-description">
                  Take your time with a slower coffee ritual.
                </p>
              </div>

              <ArrowUpRight className="menu-card-arrow" />
            </div>
          </article>

          <article className="menu-card">
            <div className="menu-photo menu-photo-three">
              <a
                className="menu-photo-action"
                href="mailto:hello@nexora.cafe?subject=Beyond%20Coffee"
                aria-label="Ask about Beyond Coffee"
              >
                <ArrowUpRight />
              </a>
            </div>

            <div className="menu-card-info">
              <div>
                <span>SOMETHING ELSE</span>
                <h3>Beyond Coffee</h3>

                <p className="menu-card-description">
                  For moments that call for something different.
                </p>
              </div>

              <ArrowUpRight className="menu-card-arrow" />
            </div>
          </article>
        </div>

        <div className="coffee-motion-scene">
          <div className="coffee-atmosphere" />

          <div className="coffee-liquid">
            <div className="liquid-wave wave-back" />
            <div className="liquid-wave wave-middle" />
            <div className="liquid-wave wave-front" />
          </div>

          <div className="coffee-splash splash-left" />
          <div className="coffee-splash splash-right" />

          <div className="coffee-bean bean-one" />
          <div className="coffee-bean bean-two" />
          <div className="coffee-bean bean-three" />
          <div className="coffee-bean bean-four" />

          <div className="coffee-drop drop-one" />
          <div className="coffee-drop drop-two" />
          <div className="coffee-drop drop-three" />
          <div className="coffee-drop drop-four" />
          <div className="coffee-drop drop-five" />
          <div className="coffee-drop drop-six" />
        </div>
      </section>

      {/* ORIGIN STORY */}
      <section className="origin-section" id="origin">
        <div className="origin-visual">
          <video
            className="origin-video"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster=""
          >
            <source src="/coffee-story.mp4" type="video/mp4" />
          </video>

          <div className="origin-video-overlay" />

          <span className="origin-image-label">
            FROM THE FIRST BEAN TO THE LAST DROP
          </span>
        </div>

        <div className="origin-copy">
          <div className="origin-light-beam" />

          <p className="eyebrow">THE STORY BEHIND NEXORA</p>

          <h2>
            It starts
            <br />
            with <em>curiosity.</em>
          </h2>

          <p className="origin-description">
            We believe coffee is more than a daily ritual.
            It is a reason to pause, explore new flavours,
            share ideas, and enjoy the little things.
            NEXORA was created for people who are always
            curious about what comes next.
          </p>

          <div className="origin-details">
            <div>
              <p>QUALITY</p>
              <span>01</span>
            </div>

            <div>
              <span>02</span>
              <p>CRAFT</p>
            </div>

            <div>
              <span>03</span>
              <p>COMMUNITY</p>
            </div>
          </div>

          <a href="#contact" className="origin-link">
            LET'S CONNECT <ArrowUpRight size={16} />
          </a>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="final-section" id="contact">
   <div className="final-image" />
<div className="final-overlay" />

<div className="final-atmosphere" aria-hidden="true">
  <span className="final-light final-light-one" />
  <span className="final-light final-light-two" />
  <span className="final-light final-light-three" />

  <span className="final-orbit final-orbit-one" />
  <span className="final-orbit final-orbit-two" />

  <span className="final-beam" />

  {Array.from({ length: 28 }).map((_, i) => (
    <span
      className="final-particle"
      key={i}
      style={{
        left: `${(i * 37) % 100}%`,
        top: `${(i * 19) % 100}%`,
        animationDelay: `${(i % 8) * -1.7}s`,
        animationDuration: `${7 + (i % 6) * 2}s`
      }}
    />
  ))}
</div>

        <div className="final-content">
          <h2>
            Stay for the
            <br />
            <em>unexpected.</em>
          </h2>

          <p className="final-description">
            More than coffee. More than you imagined.
          </p>

          <a
            href="mailto:hello@nexora.cafe?subject=Hello%20NEXORA"
            className="primary-button"
          >
            Discover NEXORA <ArrowUpRight size={17} />
          </a>
        </div>
        <div className="final-coffee-art" aria-hidden="true">
  <div className="crema-ring" />
  <div className="crema-core" />
  <span className="art-bean art-bean-one" />
  <span className="art-bean art-bean-two" />
  <span className="art-bean art-bean-three" />
  <span className="art-bean art-bean-four" />
  <span className="art-caption">@erikaarn</span> 
</div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <a href="#home" className="brand" onClick={scrollToTop}>
          NEXORA<span>.</span>
        </a>

        <span className="footer-copy">
          © 2026 NEXORA CAFFE
        </span>
      </footer>

      {/* FLOATING ORDER */}
      <a
        href="mailto:hello@nexora.cafe?subject=Order%20Enquiry"
        className="floating-order"
      >
        LET'S TALK COFFEE <ArrowUpRight size={16} />
      </a>
    </main>
  )
}

export default App
