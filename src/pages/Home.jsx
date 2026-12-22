
import "../App.css"
import { Link } from "react-router-dom"

// ZIGGY HUB contact details
const WHATSAPP_NUMBER = "2347010106610"

const WHATSAPP_CHANNEL =
  "https://whatsapp.com/channel/0029VbCqy644yltRZlaozY07"

const LINKEDIN =
  "https://www.linkedin.com/company/ziggy-hub/"

function whatsappLink(
  message = "Hello ZIGGY HUB! I would like to make an enquiry."
) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

function Home() {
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
          <Link to="/academy">Academy</Link>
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
        <span className="hero-label">WELCOME TO ZIGGY HUB</span>
        <h1>
        <span>BUILDING BUSINESSES.</span>
        <span>CREATING OPPORTUNITIES.</span>
        </h1>
        <a href="#businesses" className="primary-button">EXPLORE OUR BUSINESSES</a>
        </section>

        {/* BRAND STORY */}

        <section className="brand-story">
          <span className="hero-label">WHO WE ARE</span>

          <h2>MORE THAN A BUSINESS. A GROWING VISION.</h2>

          <p>
            ZIGGY HUB is focused on building ventures,
            developing ideas and creating opportunities.
            We believe in the power of entrepreneurship,
            creativity and practical skills to create value
            and make a difference.
          </p>

          <div className="brand-values">
            <div>
              <h3>01 — ENTREPRENEURSHIP</h3>
              <p>Building businesses with purpose and vision.</p>
            </div>

            <div>
              <h3>02 — OPPORTUNITY</h3>
              <p>Creating opportunities for growth and development.</p>
            </div>

            <div>
              <h3>03 — CREATIVITY</h3>
              <p>Turning ideas into meaningful ventures.</p>
            </div>
          </div>
        </section>

        {/* ABOUT ZIGGY HUB */}

        <section className="about-section" id="about">
          <span className="hero-label">GET TO KNOW US</span>

          <h2>ABOUT ZIGGY HUB</h2>

          <h3>BUILDING TODAY. GROWING FOR TOMORROW.</h3>

          <p>
            ZIGGY HUB is a growing business group with a
            vision to build businesses and create opportunities
            across different industries.
          </p>

          <p>
            Our current ventures bring together streetwear
            fashion and practical sewing education. Through
            our businesses, we aim to encourage creativity,
            develop useful skills and provide products and
            services that create value.
          </p>

          <p className="about-signature">
            Building businesses. Creating opportunities. Growing together.
          </p>
        </section>

        {/* OUR BUSINESSES */}

        <section className="home-academy-promo" id="businesses">
          <span className="hero-label">OUR CURRENT BUSINESSES</span>

          <h2>CHOOSE YOUR ZIGGY EXPERIENCE.</h2>

          <p>
            Explore our current businesses and discover
            what each one has to offer.
          </p>

          <div className="brand-values">

            <div>
              <h3>ZIGGY CLOSET</h3>

              <p>
                Streetwear fashion, clothing and style.
              </p>

              <Link to="/closet" className="primary-button">
                EXPLORE ZIGGY CLOSET
              </Link>
            </div>

            <div>
              <h3>ZIGGY ACADEMY</h3>

              <p>
                Practical sewing education and streetwear creation.
              </p>

              <Link to="/academy" className="primary-button">
                EXPLORE ZIGGY ACADEMY
              </Link>
            </div>

          </div>
        </section>

      </main>

      {/* CONTACT AND FOOTER */}

      <footer className="site-footer" id="contact">

        <div className="footer-brand">
          ZIGGY HUB.
        </div>

        <p>
          Building Businesses. Creating Opportunities.
        </p>

        <p>
          A growing business group developing ventures
          across different industries.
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
          ZIGGY HUB:{" "}
          <a
            href="https://x.com/ziggyhubng"
            target="_blank"
            rel="noreferrer"
          >
            X (Twitter)
          </a>
          {" | "}
          <a
            href={LINKEDIN}
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
        </p>

        <p>
          ZIGGY CLOSET:{" "}
          <a
            href="https://instagram.com/ziggyclosett"
            target="_blank"
            rel="noreferrer"
          >
            Instagram
          </a>
        </p>

        <p>
          ZIGGY ACADEMY:{" "}
          <a
            href="https://instagram.com/ziggyacademy"
            target="_blank"
            rel="noreferrer"
          >
            Instagram
          </a>
          {" | "}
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
