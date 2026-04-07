import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import ProductCard from '../components/ProductCard'

function Home() {
  const featuredProducts = []
  const [cartFeedback, setCartFeedback] = useState(null)

  useEffect(() => {
    if (!cartFeedback) return
    const id = window.setTimeout(() => setCartFeedback(null), 3200)
    return () => window.clearTimeout(id)
  }, [cartFeedback])

  return (
    <>
      <section className="hero">
        <div className="hero__content">
          <h1 className="hero__title">Patagonia Store</h1>
          <p className="hero__subtitle">
            Equipamiento outdoor pensado para moverte liviano, abrigado y listo
            para la próxima salida.
          </p>

          <div className="hero__actions">
            <Link to="/products" className="button button--primary">
              Explorar productos
            </Link>
          </div>
        </div>
      </section>

      <section className="landing-section landing-about">
        <div className="landing-about__grid">
          <div>
            <h2 className="landing-section__title">Hecho para la aventura</h2>
            <p className="landing-section__text">
              En Patagonia Store elegimos prendas y accesorios que acompañan el
              clima cambiante: confort, protección y materiales confiables.
            </p>
          </div>

          <div className="landing-about__cta">
            <Link to="/about" className="button button--secondary">
              Conocer nuestra historia
            </Link>
          </div>
        </div>
      </section>

      <section className="landing-section landing-featured">
        <div className="landing-featured__header">
          <h2 className="landing-section__title">Productos destacados</h2>
          <p className="landing-section__text">
            Una selección de lo mejor para tu próxima expedición.
          </p>
        </div>

        {cartFeedback && (
          <p className="home-cart-feedback" role="status" aria-live="polite">
            {cartFeedback}
          </p>
        )}

        <div className="products-grid landing-featured__grid">
          {featuredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddedToCart={(p) =>
                setCartFeedback(`«${p.name}» se agregó al carrito.`)
              }
            />
          ))}
        </div>
      </section>
    </>
  )
}

export default Home
