import { useCart } from '../context/CartContext'

function ProductCard({ product, onAddedToCart }) {
  const { addToCart } = useCart()
  const { name, category, price, image, description, featured } = product

  const categoryLabelMap = {
    Jackets: 'Chaquetas',
    Fleece: 'Forro Polar',
    Tops: 'Prendas superiores',
    Midlayers: 'Capas intermedias',
    Bottoms: 'Parte inferior',
    Packs: 'Mochilas',
    Bags: 'Bolsos',
    Accessories: 'Accesorios',
  }

  const categoryLabel = categoryLabelMap[category] ?? category

  return (
    <article className={`product-card ${featured ? 'product-card--featured' : ''}`}>
      <div className="product-card__image-wrapper">
        <img
          src={image || '/images/placeholder.jpg'}
          alt={name}
          className="product-card__image"
        />
        {featured && <span className="product-card__badge">Destacado</span>}
      </div>

      <div className="product-card__body">
        <h3 className="product-card__name">{name}</h3>
        <p className="product-card__category">{categoryLabel}</p>
        <p className="product-card__description">{description}</p>
      </div>

      <div className="product-card__footer">
        <span className="product-card__price">${price.toFixed(2)}</span>
        <button
          className="product-card__button"
          type="button"
          onClick={() => {
            addToCart(product)
            onAddedToCart?.(product)
          }}
        >
          Agregar al carrito
        </button>
      </div>
    </article>
  )
}

export default ProductCard

