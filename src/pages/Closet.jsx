import { useState } from 'react'
import { Link } from 'react-router-dom'
import { products, categories } from '../data/products'

const WHATSAPP_NUMBER = '2347010106610'

function formatPrice(price) {
  return `₦${price.toLocaleString('en-NG')}`
}

function whatsappLink(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

function Closet() {
  const [selectedSizes, setSelectedSizes] = useState({})
  const [selectedCategory, setSelectedCategory] = useState('All')

  const filteredProducts = products
  .filter(
    (product) =>
      selectedCategory === 'All' ||
      product.category === selectedCategory
  )
  .sort((a, b) => b.id - a.id)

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
      <header className="site-header">
        <Link to="/" className="brand-logo">
          ZIGGY <span>HUB.</span>
        </Link>

        <nav className="main-nav" aria-label="Main navigation">
          <Link to="/">Home</Link>
          <a href="#closet-products">Shop</a>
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

      <main>
        <section className="divisions-section" id="closet-products">
          <span className="hero-label">
            THE STREETWEAR DIVISION
          </span>

          <h1 className="section-heading">
            ZIGGY CLOSET
          </h1>

          <p className="section-description">
            Streetwear made to express your style. Explore our
            collection, choose your favourite pieces and place
            your order directly through WhatsApp.
          </p>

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
                    Colour: {product.colour || 'Contact us for details'}
                  </p>

                  {(product.sizes || []).length > 0 && (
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
                        <option value="">Choose a size</option>

                        {(product.sizes || []).map((size) => (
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
                      (product.sizes || []).length > 0 &&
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
      </main>

      <footer className="site-footer">
        <div className="footer-brand">ZIGGY CLOSET.</div>

        <p>Fashion. Creativity. Craftsmanship.</p>

        <Link to="/" className="primary-button">
          BACK TO ZIGGY HUB
        </Link>
      </footer>
    </div>
  )
}

export default Closet
