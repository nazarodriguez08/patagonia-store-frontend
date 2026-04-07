import { useEffect, useMemo, useState } from 'react'
import ProductCard from '../components/ProductCard'

function Products() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false

    setLoading(true)
    fetch(`${import.meta.env.VITE_API_URL}/api/products`)
      .then((res) => {
        if (!res.ok) throw new Error(`Error ${res.status}`)
        return res.json()
      })
      .then((data) => {
        if (cancelled) return
        const list = Array.isArray(data) ? data : []
        setProducts(
          list.map((p) => ({
            id: p.id,
            name: p.name,
            price: Number(p.price),
            category: p.category ?? 'General',
            image: p.image || '/images/placeholder.jpg',
            description: p.description ?? '',
            featured: Boolean(p.featured),
          })),
        )
      })
      .catch((err) => {
        console.error(err)
        if (!cancelled) setProducts([])
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [])

  const categories = useMemo(() => {
    const unique = Array.from(new Set(products.map((p) => p.category)))
    unique.sort()
    return unique
  }, [products])

  const getCategoryLabel = (category) => {
    const map = {
      General: 'General',
      Jackets: 'Chaquetas',
      Fleece: 'Forro Polar',
      Tops: 'Prendas superiores',
      Midlayers: 'Capas intermedias',
      Bottoms: 'Parte inferior',
      Packs: 'Mochilas',
      Bags: 'Bolsos',
      Accessories: 'Accesorios',
    }

    return map[category] ?? category
  }

  const [activeCategory, setActiveCategory] = useState('All')

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'All') return products
    return products.filter((p) => p.category === activeCategory)
  }, [activeCategory, products])

  return (
    <section>
      <h2>Productos</h2>
      <p>Explora nuestra colección de ropa técnica y accesorios para tus aventuras.</p>

      {loading && <p>Cargando productos...</p>}

      <div className="products-filters">
        <button
          type="button"
          className="products-filter-button"
          onClick={() => setActiveCategory('All')}
          aria-pressed={activeCategory === 'All'}
        >
          Todos
        </button>

        {categories.map((category) => (
          <button
            key={category}
            type="button"
            className="products-filter-button"
            onClick={() => setActiveCategory(category)}
            aria-pressed={activeCategory === category}
          >
            {getCategoryLabel(category)}
          </button>
        ))}
      </div>

      <div className="products-grid">
        {!loading &&
          filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
      </div>
    </section>
  )
}

export default Products
