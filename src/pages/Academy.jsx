import academyHero from '../assets/ziggy-academy-hero.png'
import { useState } from 'react'
import '../App.css'
import './Academy.css'
import { Link } from 'react-router-dom'

const WHATSAPP_NUMBER = '2347010106610'

function whatsappLink(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

const foundations = [
  'Introduction to streetwear making',
  'Fashion illustration',
  'Branding and customisation',
  'Fashion business',
  'Content creation and marketing',
  'The difference between streetwear design and bespoke tailoring',
]

const technicalSkills = [
  'Standard streetwear measurements and breakdown',
  'Essential sewing machines and their prices',
  'Five days of machine-operation training',
  'Streetwear fabric types and quality',
  'Physical fabric sourcing and prices',
  'Techniques for combining fabrics and colours',
]

const threeMonthGarments = [
  'Double-cap hoodie',
  'Single-cap hoodie',
  'Raglan hoodie',
  'Zipper hoodie',
  'Elastic-band joggers',
  'Fabric-band joggers',
  'Adidas-cut joggers',
  'Dream Chaser free pants',
  'Normal free pants',
  'Varsity jacket',
  'Collar-neck T-shirt',
  'T-shirt and jersey making',
  'Sleeveless T-shirt',
  'Vintage shirt',
  'Sweatshirt',
  'Cropped sweatshirt',
  'Elastic-waist cargo pants',
  'Belt-loop cargo pants',
  'Cargo skirt',
  'Denim jacket',
]

const sixMonthGarments = [
  'Double-cap hoodie',
  'Single-cap hoodie',
  'Raglan-sleeve hoodie',
  'Zipper hoodie',
  'Elastic-band joggers',
  'Fabric-band joggers',
  'Adidas-cut joggers',
  'Dream Chaser free pants',
  'Normal free pants',
  'Sweat top / sweatshirt',
  'T-shirt',
  'Sleeveless T-shirt',
  'Raglan-sleeve T-shirt',
  'Collar-neck T-shirt',
  'Double-collar shirt',
  'Single-collar shirt',
  'Vintage shirt',
  'Varsity jacket',
  'Elastic cargo pants',
  'Belt-loop cargo pants',
  'Shorts / knickers',
  'Cropped hoodie',
  'Cargo skirt',
  'Collar-neck jacket',
  'Denim jacket',
]

function WhatsAppButton({ programme }) {
  return (
    <a
      href={whatsappLink(`Hello ZIGGY ACADEMY! I am interested in the ${programme} sewing training programme. Please share the next resumption date and registration details.`)}
      className="primary-button"
      target="_blank"
      rel="noreferrer"
    >
      ENQUIRE ON WHATSAPP
    </a>
  )
}

function LearningAreas() {
  return (
    <div className="academy-learning-grid">
      <article className="academy-detail-card">
        <h3>FOUNDATIONS</h3>
        <ul>{foundations.map((item) => <li key={item}>{item}</li>)}</ul>
      </article>
      <article className="academy-detail-card">
        <h3>TECHNICAL SKILLS</h3>
        <ul>{technicalSkills.map((item) => <li key={item}>{item}</li>)}</ul>
      </article>
    </div>
  )
}

function GarmentList({ garments, title }) {
  return (
    <section className="academy-garments">
      <h3>{title} <span>({garments.length} garments)</span></h3>
      <ol>
        {garments.map((garment) => <li key={garment}>{garment}</li>)}
      </ol>
    </section>
  )
}

function ProgrammeCard({ duration, level, fee, deposit, garments, programme, noRefund = false }) {
  return (
    <article className="academy-programme-card">
      <div className="academy-programme-topline">
        <span>{duration} MONTHS</span>
        <span>{level}</span>
      </div>
      <h3>{duration}-MONTH PROGRAMME</h3>
      <p className="academy-programme-price">₦{fee.toLocaleString('en-NG')}</p>
      <p className="academy-muted">Total programme fee</p>
      <div className="academy-facts">
        <div><strong>Duration</strong><span>{duration} months</span></div>
        <div><strong>Class days</strong><span>Monday – Friday</span></div>
        <div><strong>Class time</strong><span>9:30 AM – 5:00 PM</span></div>
        <div><strong>Registration deposit</strong><span>₦{deposit.toLocaleString('en-NG')} (50%)</span></div>
      </div>
      <WhatsAppButton programme={programme} />
      <GarmentList garments={garments} title="GARMENTS COVERED" />
    </article>
  )
}

function Academy() {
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
    <div className="site-container academy-page">
      <header className="site-header">
        <Link to="/" className="brand-logo">ZIGGY <span>HUB.</span></Link>
        <nav className="main-nav" aria-label="Main navigation">
          <Link to="/">Home</Link>
          <Link to="/closet">Closet</Link>
          <Link to="/academy" aria-current="page">Academy</Link>
          <a href="#academy-contact">Contact</a>
        </nav>
        <a href={whatsappLink('Hello ZIGGY ACADEMY! I would like to make an enquiry.')} className="header-contact" target="_blank" rel="noreferrer">CONTACT US</a>
      </header>

      <main>
        <section
          className="academy-hero-image"
          style={{ backgroundImage: `url(${academyHero})` }}
          role="img"
          aria-label="ZIGGY ACADEMY instructor demonstrating sewing"
        >
          <a
            href="#programmes"
            className="academy-hero-click-area"
            aria-label="Explore our programmes"
          />
        </section>

        <section className="academy-intro-section">
          <span className="hero-label">ZIGGY ACADEMY</span>
          <h2 className="section-heading">YOUR STREETWEAR JOURNEY STARTS HERE.</h2>
          <p className="section-description">ZIGGY ACADEMY offers practical, in-person training for people who want to develop their garment-making skills and understand the creative and business sides of streetwear.</p>
          <div className="academy-training-note">
            <span>Practical sessions take place at the end of every training week.</span>
          </div>
        </section>

        <section className="academy-curriculum-section">
          <span className="hero-label">THE LEARNING EXPERIENCE</span>
          <h2 className="section-heading">WHAT YOU WILL LEARN</h2>
          <p className="section-description">Both programmes cover the foundations and technical skills of streetwear production, alongside practical garment construction.</p>
          <LearningAreas />
        </section>

        <section className="academy-programmes-section" id="programmes">
          <span className="hero-label">CHOOSE YOUR PROGRAMME</span>
          <h2 className="section-heading">TWO PATHS. ONE CRAFT.</h2>
          <div className="academy-programmes-grid">
            <ProgrammeCard duration={3} level="INTERMEDIATE LEVEL" fee={200000} deposit={100000} garments={threeMonthGarments} programme="3-month" />
            <ProgrammeCard duration={6} level="BEGINNER FRIENDLY" fee={350000} deposit={175000} garments={sixMonthGarments} programme="6-month" noRefund />
          </div>
        </section>
         <section className="academy-newsletter-section">
  <span className="hero-label">YOUR FREE GIFT FROM ZIGGY HUB</span>
  <h2>LEARN TO SEW. START CREATING.</h2>
  <p>
    Want to learn the basics of sewing? Join the ZIGGY HUB community
    and get our free Beginner's Sewing Guide delivered straight to your inbox.
  </p>

  <h3>YOUR FREE GUIDE COVERS:</h3>
  <ul>
    <li>Essential sewing tools</li>
    <li>Different types of fabric</li>
    <li>How to take body measurements</li>
    <li>The basics of making a T-shirt</li>
  </ul>

  <form className="academy-newsletter-form" onSubmit={handleNewsletterSubmit}>
    <input
      type="email"
      placeholder="Enter your email address"
      value={email}
      onChange={(event) => setEmail(event.target.value)}
      required
    />
    <button type="submit" disabled={isSubmitting}>
      {isSubmitting ? 'PLEASE WAIT...' : 'GET MY FREE GUIDE'}
    </button>
  </form>

  {newsletterMessage && <p role="status">{newsletterMessage}</p>}

  <p>No payment required. Just useful sewing knowledge from ZIGGY HUB.</p>

  <a
    href="https://whatsapp.com/channel/0029VbCqy644yltRZlaozY07"
    target="_blank"
    rel="noreferrer"
  >
    JOIN OUR WHATSAPP CHANNEL
  </a>
</section>
        <section className="academy-info-section">
          <div className="academy-info-card">
            <span className="hero-label">YOUR COMPLETION</span>
            <h2>CERTIFICATE</h2>
            <p>Students who successfully complete their training programme receive a ZIGGY ACADEMY certificate of completion.</p>
          </div>
          <div className="academy-info-card">
            <span className="hero-label">COME LEARN WITH US</span>
            <h2>TRAINING LOCATION</h2>
            <p>Atan, Ogun State, Nigeria.</p>
            <p>Enquire on WhatsApp for the next resumption date.</p>
          </div>
        </section>

        <section className="academy-registration-section">
          <span className="hero-label">TAKE THE NEXT STEP</span>
          <h2 className="section-heading">READY TO BEGIN?</h2>
          <p className="academy-registration-reminder">Contact ZIGGY ACADEMY on WhatsApp to confirm the next resumption date and complete your registration.</p>
          <a href={whatsappLink('Hello ZIGGY ACADEMY! I would like to register for a sewing training programme. Please send me the next resumption date and registration details.')} className="primary-button" target="_blank" rel="noreferrer">REGISTER / ENQUIRE ON WHATSAPP</a>
        </section>
      </main>

      <footer className="site-footer" id="academy-contact">
        <div className="footer-brand">ZIGGY ACADEMY.</div>
        <p>Learn the skill. Master the craft.</p>
        <a href={whatsappLink('Hello ZIGGY ACADEMY! I would like to make an enquiry.')} className="primary-button" target="_blank" rel="noreferrer">CHAT WITH US ON WHATSAPP</a>
        <p className="academy-footer-links"><Link to="/">ZIGGY HUB</Link> · <Link to="/closet">ZIGGY CLOSET</Link></p>
        <p>© {new Date().getFullYear()} ZIGGY HUB. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default Academy
