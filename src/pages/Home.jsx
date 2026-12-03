
import "../App.css"
import { Link } from 'react-router-dom'
import { useState } from 'react'
import jacketTrouser from "../assets/products/jackettrouser2.jpeg"
import casualShorts from "../assets/products/casualshort.jpg"
import tankTop from "../assets/products/tanktop.jpg"
import pinkSpeed from "../assets/products/speedpink.png"
import greenJersey from "../assets/products/green-jersey.png"
import ziggyCap from "../assets/products/cap.jpeg"

// Shared ZIGGY HUB WhatsApp contact number.
// International format: country code + phone number without the leading zero.
const WHATSAPP_NUMBER = '2347010106610'

const WHATSAPP_CHANNEL =
  'https://whatsapp.com/channel/0029VbCqy644yltRZlaozY07'

function whatsappLink(message = 'Hello ZIGGY HUB! I would like to make an enquiry.') {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

function Home() {
  const [email, setEmail] = useState('')
  const [newsletterMessage, setNewsletterMessage] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleNewsletterSubmit(event) {
    event.preventDefault()
    setIsSubmitting(true)
    setNewsletterMessage('')

    try {
      const response = await fetch('/api/subscribe', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Signup failed. Please try again.')
      }

      setNewsletterMessage(data.message)
      setEmail('')
    } catch (error) {
      setNewsletterMessage(
        error.message || 'Something went wrong. Please try again.'
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="site-container">

      {/* HEADER */}

      <header className="site-header">

        <a href="#home" className="brand-logo">
          ZIGGY <span>HUB.</span>
        </a>

        <nav className="main-nav" aria-label="Main navigation">
          <a href="#home">Home</a>
          <Link to="/closet">Closet</Link>
          <a href="#academy">Academy</a>
          <a href="#contact">Contact</a>
        </nav>

        <a
          href={whatsappLink()}
          className="header-contact"
          target="_blank"
          rel="noreferrer"
        >
          CONTACT US
        </a>

      </header>

      <main id="home">

        {/* HERO SECTION */}

        <section className="home-hero">

          <span className="hero-label">
            WELCOME TO ZIGGY HUB
          </span>

          <h1>
            STYLE.
            <br />
            WITH PURPOSE.
          </h1>

          <p>
            Fashion, creativity and craftsmanship.
            Discover streetwear, bring your clothing ideas to life
            and learn the art of garment making.
          </p>

          <Link to="/closet" className="primary-button">
            EXPLORE THE CLOSET
          </Link>

        </section>

        {/* ZIGGY HUB BRAND STORY */}

        <section className="brand-story">
          <span className="hero-label">MORE THAN JUST CLOTHING</span>
          <h2>THIS IS THE ZIGGY WAY.</h2>
          <p>
            ZIGGY HUB is where personal style meets creativity and
            craftsmanship. We believe fashion is more than what you wear.
            It is a way to express who you are, embrace your individuality
            and bring your ideas to life.
          </p>

          <div className="brand-values">
            <div>
              <h3>01 — STYLE</h3>
              <p>Express yourself with confidence.</p>
            </div>
            <div>
              <h3>02 — CREATIVITY</h3>
              <p>Turn your ideas into wearable expression.</p>
            </div>
            <div>
              <h3>03 — CRAFT</h3>
              <p>Celebrate the art of making.</p>
            </div>
          </div>

        </section>

        {/* ABOUT ZIGGY HUB */}

        <section className="about-section" id="about">
          <span className="hero-label">GET TO KNOW US</span>
          <h2>ABOUT ZIGGY HUB</h2>
          <h3>CREATIVITY. IDENTITY. PURPOSE.</h3>

          <p>
            Founded in 2024, ZIGGY HUB was born from a passion
            for fashion, creativity and self-expression.
          </p>

          <p>
            We are more than a clothing brand. We are a creative
            space where personal style meets craftsmanship.
            Through distinctive streetwear and practical fashion
            education, we inspire people to express themselves,
            explore their creativity and turn ideas into something
            meaningful.
          </p>

          <p className="about-signature">
            Wear your identity. Create without limits.
            Be unapologetically you.
          </p>
        </section>

        {/* ZIGGY ACADEMY PROMOTION */}

        <section className="home-academy-promo" id="academy">
          <span className="hero-label">THE CREATIVE SIDE OF ZIGGY</span>

          <h2>TURN YOUR CREATIVITY INTO CRAFT.</h2>

          <p>
            Have a passion for fashion? Discover ZIGGY ACADEMY,
            learn practical sewing skills and bring your own clothing
            ideas to life.
          </p>

          <Link to="/academy" className="primary-button">
            EXPLORE ZIGGY ACADEMY
          </Link>
        </section>

      </main>

      {/* FOOTER */}

      <footer className="site-footer" id="contact">

        <div className="footer-brand">
          ZIGGY HUB.
        </div>

        <p>
          Fashion. Creativity. Craftsmanship.
        </p>

        <p>
          Streetwear, custom garment making and practical sewing
          education. All in one hub.
        </p>

        <a
          href={whatsappLink()}
          className="primary-button"
          target="_blank"
          rel="noreferrer"
        >
          CHAT WITH US ON WHATSAPP
        </a>

        <h3>CONNECT WITH US</h3>

        <p>
          ZIGGY HUB:{' '}
          <a
            href="https://x.com/ziggyhubng"
            target="_blank"
            rel="noreferrer"
          >
            X (Twitter)
          </a>
        </p>

        <p>
          ZIGGY CLOSET:{' '}
          <a
            href="https://instagram.com/ziggyclosett"
            target="_blank"
            rel="noreferrer"
          >
            Instagram
          </a>
        </p>

        <p>
          ZIGGY ACADEMY:{' '}
          <a
            href="https://instagram.com/ziggyacademy"
            target="_blank"
            rel="noreferrer"
          >
            Instagram
          </a>
          {' | '}
          <a
            href="https://tiktok.com/@ziggyacademy"
            target="_blank"
            rel="noreferrer"
          >
            TikTok
          </a>
        </p>

        <p>
          <a
            href={WHATSAPP_CHANNEL}
            target="_blank"
            rel="noreferrer"
          >
            ZIGGY HUB WhatsApp Channel
          </a>
        </p>

        <p>
          © {new Date().getFullYear()} ZIGGY HUB.
          All rights reserved.
        </p>

      </footer>

    </div>
  )
}

export default Home
