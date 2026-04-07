import { Link } from 'react-router-dom'

function About() {
  return (
    <>
      <section className="hero hero--about">
        <div className="hero__content">
          <h1 className="hero__title">Patagonia Store</h1>
          <p className="hero__subtitle">
            Una tienda online dedicada a acompañar tu vida outdoor con
            equipamiento confiable: ropa técnica, accesorios y todo lo que
            necesitas para moverte con comodidad y seguridad.
          </p>

          <div className="hero__actions">
            <Link to="/products" className="button button--primary">
              Ver productos
            </Link>
          </div>
        </div>
      </section>

      <section className="about-section">
        <div className="about-section__content">
          <h2 className="about-section__title">Nuestra historia</h2>
          <p className="about-section__lead">
            Nacimos con una idea simple: acercar la experiencia de la montaña a
            cada día. Creemos en la calidad, en la durabilidad y en la
            practicidad de lo bien diseñado. Por eso seleccionamos productos
            que funcionan de verdad, desde el abrigo para el frío hasta las
            capas ligeras para el movimiento.
          </p>
        </div>
      </section>

      <section className="about-section">
        <div className="about-grid">
          <article className="about-card">
            <h2 className="about-card__title">Misión</h2>
            <p className="about-card__text">
              Inspirar y equipar a más personas para explorar la naturaleza,
              ofreciendo productos outdoor de calidad y una experiencia de compra
              clara, rápida y confiable.
            </p>
          </article>

          <article className="about-card">
            <h2 className="about-card__title">Visión</h2>
            <p className="about-card__text">
              Ser la referencia en equipamiento outdoor online, destacando por
              nuestro catálogo curado, el cuidado en la recomendación y el
              compromiso con el desempeño real en cada clima y terreno.
            </p>
          </article>
        </div>
      </section>

      <section className="about-section">
        <div className="about-section__content">
          <h2 className="about-section__title">Propuesta de valor</h2>
          <p className="about-section__lead">
            Elegimos cada producto pensando en lo que importa en una salida: la
            comodidad que acompaña, la protección que se siente y la confianza
            de usarlo temporada tras temporada.
          </p>

          <ul className="about-values">
            <li>
              <strong>Selección para el movimiento:</strong> prendas y
              accesorios pensados para acompañarte cuando vas.
            </li>
            <li>
              <strong>Protección y versatilidad:</strong> capas que responden
              al cambio de clima y terrenos diversos.
            </li>
            <li>
              <strong>Calidad que dura:</strong> materiales confiables y
              diseño pensado para el uso real.
            </li>
            <li>
              <strong>Experiencia simple:</strong> navegación clara, compra
              ágil y un carrito sin complicaciones.
            </li>
          </ul>
        </div>
      </section>
    </>
  )
}

export default About
