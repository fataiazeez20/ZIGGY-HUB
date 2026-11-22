import { useState } from 'react'
import './App.css'

import capAccessoriesImage from './assets/products/cap.jpeg'
import blackcroptopTopsImage from './assets/products/blackcroptop.jpeg'
import pinkcroptopTopsImage from './assets/products/pinkcroptop.jpeg'
import offwhitecroptopTopsImage from './assets/products/offwhitecroptop.jpeg'
import hoddieTopsImage from './assets/products/hoddie.png'
import jacketOuterwearImage from './assets/products/jacket.jpeg'
import whiteJerseyImage from './assets/products/white-jersey.png'
import greenJerseyImage from './assets/products/green-jersey.png'
import redJerseyImage from './assets/products/red-jersey.png'
import whiteredJerseyImage from './assets/products/whitered.png'
import blkjogBottomsImage from './assets/products/blkjog.png'
import BlkjoggersBottomsImage from './assets/products/Blkjoggers.png'
import SweatpantsBottomsImage from './assets/products/Sweatpants.png'
import pairjeanBottomsImage from './assets/products/pairjean.jpeg'
import casualshortBottomsImage from './assets/products/casualshort.jpg'
import pinksleevelessTopsImage from './assets/products/pinksleeveless.jpeg'
import sleveelessblueTopsImage from './assets/products/sleveelessblue.png'
import tanktopTopsImage from './assets/products/tanktop.jpg'
import whitesleevelessTopsImage from './assets/products/whitesleeveless.jpeg'
import tshirtTopsImage from './assets/products/tshirt.jpeg'
import speedblueTopsImage from './assets/products/speedblue.png'
import speedpinkTopsImage from './assets/products/speedpink.png'
import blacktshirtTopsImage from './assets/products/blacktshirt.png'
import croptracksuitTwoPieceSetsImage from './assets/products/croptracksuit.jpeg'
import crophoodieTwoPieceSetsImage from './assets/products/crophoodie.jpeg'
import jackettrouserTwoPieceSetsImage from './assets/products/jackettrouser.png'
import jackettrouser2TwoPieceSetsImage from './assets/products/jackettrouser2.jpeg'
import pinkstripeTwoPieceSetsImage from './assets/products/pinkstripe.jpg'
import tshirtjoggerTwoPieceSetsImage from './assets/products/tshirtjogger.png'




// Shared ZIGGY HUB WhatsApp contact number.
// International format: country code + phone number without the leading zero.
const WHATSAPP_NUMBER = '2347010106610'

const WHATSAPP_CHANNEL =
  'https://whatsapp.com/channel/0029vbcqy644yltrzlaozy07'

const products = [
  {
    id: 1,
    name: 'ZIGGY Cap',
    category: 'Accessories',
    price: 5000,
    image: capAccessoriesImage,
    colour: 'Check available colours',
    sizes: [],
    description: 'Complete your streetwear look with a ZIGGY cap.',
  },
  {
    id: 2,
    name: 'Black Crop Top',
    category: 'Tops',
    price: 5000,
    image: blackcroptopTopsImage,
    colour: '',
    sizes: [],
  },
  {
    id: 3,
    name: 'Pink Crop Top',
    category: 'Tops',
    price: 5000,
    image: pinkcroptopTopsImage,
    colour: '',
    sizes: [],
  },
  {
    id: 4,
    name: 'Off White Crop Top',
    category: 'Tops',
    price: 5000,
    image: offwhitecroptopTopsImage,
    colour: '',
    sizes: [],
  },
  {
   id: 5,
   name: 'White Hoodie',
   category: 'Tops',
   price: 5000,
   image: hoddieTopsImage,
   colour: 'Check available colours',
   sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    id: 6,
    name: 'ZIGGY Jacket',
    category: 'Outerwear',
    price: 23000,
    image: jacketOuterwearImage,
    colour: 'Check available colours',
    sizes: ['S', 'M', 'L', 'XL'],
    description: 'A statement streetwear jacket from ZIGGY CLOSET.',
  },
  {
   id: 7,
   name: 'ZIGGY Green jersey',
   category: 'Jersey',
   price: 5000,
   image: greenJerseyImage,
   colour: 'Check available colours',
   sizes: ['S', 'M', 'L', 'XL'],
  },
  {
   id: 8,
   name: 'ZIGGY white jersey',
   category: 'Jersey',
   price: 5000,
   image: whiteJerseyImage,
   colour: 'Check available colours',
   sizes: ['S', 'M', 'L', 'XL'],
  },
  {
   id: 9,
   name: 'ZIGGY jersey',
   category: 'Jersey',
   price: 50000,
   image: whiteredJerseyImage,
   colour: 'Check available colours',
   sizes: ['S', 'M', 'L', 'XL'],
  },
  {
   id: 10,
   name: 'ZIGGY Red jersey',
   category: 'Jersey',
   price: 50000,
   image: redJerseyImage,
   colour: 'Check available colours',
   sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    id: 11,
    name: 'Black & White Joggers',
    category: 'Bottoms',
    price: 5000,
    image: blkjogBottomsImage,
    colour: '',
    sizes: [],
  },
  {
    id: 12,
    name: 'Black Joggers with white curved panel',
    category: 'Bottoms',
    price: 5000,
    image: BlkjoggersBottomsImage,
    colour: '',
    sizes: [],
  },
  {
    id: 13,
    name: 'Black & White Sweatpants',
    category: 'Bottoms',
    price: 5000,
    image: SweatpantsBottomsImage,
    colour: '',
    sizes: [],
  },
  {
    id: 14,
    name: 'Pink Sleeveless',
    category: 'Tops',
    price: 5000,
    image: pinksleevelessTopsImage,
    colour: '',
    sizes: [],
  },
  {
    id: 15,
    name: 'White Sleeveless',
    category: 'Tops',
    price: 5000,
    image: whitesleevelessTopsImage,
    colour: '',
    sizes: [],
  },
  {
    id: 16,
    name: 'ZIGGY T-shirt',
    category: 'Tops',
    price: 23000,
    image: tshirtTopsImage,
    colour: 'Check available colours',
    sizes: ['S', 'M', 'L', 'XL'],
    description: 'A signature ZIGGY streetwear T-shirt.',
  },
  {
   id: 17,
   name: 'ZIGGY t-shirt',
   category: 'Tops',
   price: 5000,
   image: blacktshirtTopsImage,
   colour: 'Check available colours',
   sizes: ['S', 'M', 'L', 'XL'],
  },
  {
   id: 18,
   name: 'ZIGGY tshirt',
   category: 'Tops',
   price: 50000,
   image: speedblueTopsImage,
   colour: 'Check available colours',
   sizes: ['S', 'M', 'L', 'XL'],
  },
  {
   id: 19,
   name: 'ZIGGY tshirt',
   category: 'Tops',
   price: 50000,
   image: speedpinkTopsImage,
   colour: 'Check available colours',
   sizes: ['S', 'M', 'L', 'XL'],
  },
  {
  id: 20,
  name: 'White Geometric Print Elastic-Hem Cropped Jogger Set',
  category: 'Two-Piece Sets',
  price: 5000,
  image: croptracksuitTwoPieceSetsImage,
  colour: 'Check available colours',
  sizes: ['S', 'M', 'L', 'XL'],
  },
  {
  id: 21,
  name: 'Crop hoodie and joggers ',
  category: 'Two-Piece Sets',
  price: 5000,
  image: crophoodieTwoPieceSetsImage,
  colour: 'Check available colours',
  sizes: ['S', 'M', 'L', 'XL'],
  },
  {
  id: 22,
  name: 'Jacket and trouser',
  category: 'Two-Piece Sets',
  price: 50000,
  image: jackettrouserTwoPieceSetsImage,
  colour: 'Check available colours',
  sizes: [],
  },
  {
  id: 23,
  name: 'Jacket and trouser',
  category: 'Two-Piece Sets',
  price: 50000,
  image: jackettrouser2TwoPieceSetsImage,
  colour: 'Check available colours',
  sizes: ['S', 'M', 'L', 'XL'],
  },
  {
  id: 24,
  name: 'Pink Stripe Jogger Set',
  category: 'Two-Piece Sets',
  price: 50000,
  image: pinkstripeTwoPieceSetsImage,
  colour: 'Check available colours',
  sizes: ['S', 'M', 'L', 'XL'],
  },
  {
  id: 25,
  name: 'T-shirt and jogger',
  category: 'Two-Piece Sets',
  price: 50000,
  image: tshirtjoggerTwoPieceSetsImage,
  colour: 'Check available colours',
  sizes: ['S', 'M', 'L', 'XL'],
  },
  {
  id: 26,
  name: 'Blue sleveeless',
  category: 'Tops',
  price: 5000,
  image: sleveelessblueTopsImage,
  colour: '',
  sizes: [],
  },
  {
  id: 27,
  name: 'Tank top',
  category: 'Tops',
  price: 5000,
  image: tanktopTopsImage,
  colour: 'Check available colours',
  sizes: [],
  },
  {
  id: 28,
  name: 'Jean pair with jogger',
  category: 'Bottoms',
  price: 5000,
  image: pairjeanBottomsImage,
  colour: '',
  sizes: [],
  },
  {
  id: 29,
  name: 'Men grey Stripe Short',
  category: 'Bottoms',
  price: 5000,
  image: casualshortBottomsImage,
  colour: 'Check available colours',
  sizes: [],
  },
]

const categories = [
  'All',
  'Accessories',
  'Bottoms',
  'Jersey',
  'Outerwear',
  'Tops',
  'Two-Piece Sets',
]

function formatPrice(price) {
  return `₦${price.toLocaleString('en-NG')}`
}

function whatsappLink(message = 'Hello ZIGGY HUB! I would like to make an enquiry.') {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

function App() {
  const [selectedSizes, setSelectedSizes] = useState({})
  const [selectedCategory, setSelectedCategory] = useState('All')

  const filteredProducts =
    selectedCategory === 'All'
      ? products
      : products.filter(
          (product) => product.category === selectedCategory
        )

  function orderOnWhatsApp(product) {
    const size = selectedSizes[product.id] || ''

    const message = [
      'Hello ZIGGY CLOSET!',
      '',
      `I want to order: ${product.name}`,
      `Price: ${formatPrice(product.price)}`,
      `Colour: ${product.colour}`,
      size ? `Size: ${size}` : 'Size: No specific size selection',
      '',
      'Please provide the next steps for my order.',
    ].join('\n')

    window.open(
      whatsappLink(message),
      '_blank',
      'noopener,noreferrer'
    )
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
          <a href="#closet">Closet</a>
          <a href="#academy">Academy</a>
          <a href="#online-courses">Online Courses</a>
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
            FASHION.
            <br />
            CREATIVITY.
            <br />
            CRAFTSMANSHIP.
          </h1>

          <p>
            Discover streetwear, bring your clothing ideas to life
            and learn the art of garment making. One destination.
            Endless possibilities.
          </p>

          <a href="#closet" className="primary-button">
            EXPLORE THE COLLECTION
          </a>

        </section>

        {/* ZIGGY CLOSET */}

        <section className="divisions-section" id="closet">

          <span className="hero-label">
            THE STREETWEAR DIVISION
          </span>

          <h2 className="section-heading">
            ZIGGY CLOSET
          </h2>

          <p className="section-description">
            Streetwear made to express your style. Explore our
            collection, choose your favourite pieces and place
            your order directly through WhatsApp.
          </p>

          {/* CATEGORY FILTERS */}

          <div className="category-filters">

            {categories.map((category) => (
              <button
                key={category}
                type="button"
                className={
                  selectedCategory === category
                    ? 'category-button active'
                    : 'category-button'
                }
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}

          </div>

          {/* PRODUCT GRID */}

          <div className="products-grid">

            {filteredProducts.map((product) => (

              <article className="product-card" key={product.id}>

                <div className="product-image-wrapper">

                  <img
                    src={product.image}
                    alt={product.name}
                    className="product-image"
                    loading="lazy"
                  />

                </div>

                <div className="product-details">

                  <span className="product-category">
                    {product.category}
                  </span>

                  <h3>{product.name}</h3>

                  <p className="product-description">
                    {product.description}
                  </p>

                  <p className="product-price">
                    {formatPrice(product.price)}
                  </p>

                  <p className="product-colour">
                    Colour: {product.colour}
                  </p>

                  {product.sizes.length > 0 && (

                    <div className="product-size">

                      <label htmlFor={`size-${product.id}`}>
                        Select your size:
                      </label>

                      <select
                        id={`size-${product.id}`}
                        value={selectedSizes[product.id] || ''}
                        onChange={(event) =>
                          setSelectedSizes({
                            ...selectedSizes,
                            [product.id]: event.target.value,
                          })
                        }
                      >

                        <option value="">
                          Choose a size
                        </option>

                        {product.sizes.map((size) => (
                          <option key={size} value={size}>
                            {size}
                          </option>
                        ))}

                      </select>

                    </div>

                  )}

                  <button
                    type="button"
                    className="product-order-button"
                    onClick={() => orderOnWhatsApp(product)}
                    disabled={
                      product.sizes.length > 0 &&
                      !selectedSizes[product.id]
                    }
                  >
                    ORDER ON WHATSAPP
                  </button>

                </div>

              </article>

            ))}

          </div>

        </section>

        {/* CUSTOM CLOTHING ORDERS */}

        <section className="custom-order-section">

          <span className="hero-label">
            YOUR DESIGN. OUR CRAFT.
          </span>

          <h2 className="section-heading">
            HAVE A DESIGN IN MIND?
          </h2>

          <p className="section-description">
            Have a clothing design, sketch or inspiration you want
            us to bring to life? ZIGGY CLOSET offers custom garment
            sewing tailored to your ideas. Share your vision with
            us and let's create something special.
          </p>

          <a
            href={whatsappLink(
              'Hello ZIGGY CLOSET! I am interested in placing a custom clothing order. I have a design or inspiration I would like to discuss.'
            )}
            className="primary-button"
            target="_blank"
            rel="noreferrer"
          >
            DISCUSS YOUR CUSTOM ORDER
          </a>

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

        {/* ZIGGY ACADEMY — RECORDED VIDEO COURSES */}

        <section
          className="divisions-section"
          id="online-courses"
        >

          <span className="hero-label">
            LEARN AT YOUR OWN PACE
          </span>

          <h2 className="section-heading">
            ONLINE VIDEO COURSES
          </h2>

          <p className="section-description">
            Learn sewing and garment production with pre-recorded
            lessons from ZIGGY ACADEMY. Purchase individual courses
            and learn at your own pace.
          </p>

          <div className="academy-course">

            <span className="course-duration">
              PRE-RECORDED TRAINING
            </span>

            <h3>YOUR SKILL. YOUR PACE.</h3>

            <p>
              Interested in learning without attending physical
              classes? You can purchase individual video courses
              through WhatsApp.
            </p>

            <h4>HOW IT WORKS</h4>

            <ul>
              <li>Contact us on WhatsApp to ask about available courses.</li>
              <li>Choose the specific video course you want.</li>
              <li>Arrange payment directly with us on WhatsApp.</li>
              <li>Receive your purchased course video through WhatsApp.</li>
              <li>Ask questions about your purchased course through WhatsApp.</li>
            </ul>

            <a
              href={whatsappLink(
                'Hello ZIGGY ACADEMY! I am interested in your pre-recorded sewing video courses. Please share the available courses and their prices.'
              )}
              className="primary-button"
              target="_blank"
              rel="noreferrer"
            >
              EXPLORE VIDEO COURSES
            </a>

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
            href="https://x.com/ziggyhub"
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

export default App
