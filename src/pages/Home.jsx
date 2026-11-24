import "../App.css"
import { Link } from 'react-router-dom'





// Shared ZIGGY HUB WhatsApp contact number.
// International format: country code + phone number without the leading zero.
const WHATSAPP_NUMBER = '2347010106610'

const WHATSAPP_CHANNEL =
  'https://whatsapp.com/channel/0029vbcqy644yltrzlaozy07'





function whatsappLink(message = 'Hello ZIGGY HUB! I would like to make an enquiry.') {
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

        <section className="hero-section">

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
            EXPLORE THE COLLECTION
          </Link>

        </section>

        {/* ZIGGY ACADEMY — PHYSICAL TRAINING */}

        <section className="academy-section" id="academy">

          <span className="hero-label">
            THE LEARNING DIVISION
          </span>

          <h2 className="section-heading">
            ZIGGY ACADEMY
          </h2>

          <p className="section-description">
            Learn practical sewing and streetwear garment production.
            Develop your skills through hands-on training and turn
            your creativity into something you can make.
          </p>

          <div className="academy-courses">

            <article className="academy-course">

              <span className="course-duration">
                12 WEEKS
              </span>

              <h3>3-MONTH PROGRAMME</h3>

              <p>
                Build your sewing foundation and learn to produce
                four streetwear essentials.
              </p>

              <h4>WHAT YOU WILL LEARN</h4>

              <ul>
                <li>T-shirt construction</li>
                <li>Hoodie construction</li>
                <li>Cap construction</li>
                <li>Trouser construction</li>
              </ul>

              <a
                href={whatsappLink(
                  'Hello ZIGGY ACADEMY! I am interested in the 3-month physical sewing programme. Please share the training details and fees.'
                )}
                className="primary-button"
                target="_blank"
                rel="noreferrer"
              >
                ENQUIRE ON WHATSAPP
              </a>

            </article>

            <article className="academy-course featured-course">

              <span className="course-duration">
                24 WEEKS
              </span>

              <h3>6-MONTH PROGRAMME</h3>

              <p>
                Develop wider garment-making skills and learn
                to produce a complete streetwear collection.
              </p>

              <h4>WHAT YOU WILL LEARN</h4>

              <ul>
                <li>T-shirt construction</li>
                <li>Cap construction</li>
                <li>Hoodie construction</li>
                <li>Trouser construction</li>
                <li>Jacket construction</li>
                <li>Jersey construction</li>
              </ul>

              <a
                href={whatsappLink(
                  'Hello ZIGGY ACADEMY! I am interested in the 6-month physical sewing programme. Please share the training details and fees.'
                )}
                className="primary-button"
                target="_blank"
                rel="noreferrer"
              >
                ENQUIRE ON WHATSAPP
              </a>

            </article>

          </div>

          <div className="academy-location">

            <h3>PHYSICAL TRAINING LOCATION</h3>

            <p>
              Atan, Ogun State, Nigeria
            </p>

            <p>
              Contact us on WhatsApp for programme details,
              availability and registration.
            </p>

          </div>

        </section>

        {/* CUSTOMERS AND COMMUNITY */}

        <section className="newsletter-section" id="newsletter">

          <span className="hero-label">
            YOUR FREE GIFT FROM ZIGGY HUB
          </span>

          <h2 className="section-heading">
            LEARN TO SEW. START CREATING.
          </h2>

          <p className="section-description">
            Want to learn the basics of sewing? Join the ZIGGY HUB
            community and get our free Beginner's Sewing Guide
            delivered straight to your inbox.
          </p>

          <div className="guide-benefits">

            <p>
              YOUR FREE GUIDE COVERS:
            </p>

            <ul>
              <li>Essential sewing tools</li>
              <li>Different types of fabric</li>
              <li>How to take body measurements</li>
              <li>The basics of making a T-shirt</li>
            </ul>

          </div>
      
<div className="newsletter-form">
  <form
    method="POST"
    action="https://db9cda45.sibforms.com/serve/MUIFAI_VVctHe2LHdVhdNSB6WkyaSvF36aHyJYqeIZFDIGeLIk0dxnQfNCFgJhIua8tX1X6hujad2Px1j5sA6UFL7KdNy3C4Rf6q_BjmUp6lfIODm-XJio90l-WwOjilSCDYg8NSXTeTjXJd3hH2qF6KEr_4lSJkLJtyA77gLkaBzKGb6Kvmsn-85Ez3ARCAgWdXquer5nf4oDV3Xg=="
    className="ziggy-brevo-form"
  >
    <input
      type="email"
      name="EMAIL"
      placeholder="Enter your email address"
      autoComplete="email"
      required
    />

    <button type="submit">
      GET MY FREE GUIDE
    </button>

    <input
      type="text"
      name="email_address_check"
      defaultValue=""
      className="input--hidden"
      tabIndex="-1"
      autoComplete="off"
    />

    <input type="hidden" name="locale" value="en" />
    <input type="hidden" name="html_type" value="simple" />
  </form>
</div>

          <p className="newsletter-note">
            No payment required. Just useful sewing knowledge
            from ZIGGY HUB.
          </p>

          <a
            href={WHATSAPP_CHANNEL}
            className="primary-button"
            target="_blank"
            rel="noreferrer"
          >
            JOIN OUR WHATSAPP CHANNEL
          </a>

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
