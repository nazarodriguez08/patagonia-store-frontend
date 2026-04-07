import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Products from './pages/Products'
import CartPage from './pages/CartPage'
import Contact from './pages/Contact'
import { useCart } from './context/CartContext'
import './App.css'

function App() {
  const { totalItems } = useCart()

  return (
    <Router>
      <div className="app">
        <header className="app-header">
          <nav className="nav">
            <h1 className="logo">Patagonia Store</h1>
            <ul className="nav-links">
              <li>
                <Link to="/">Inicio</Link>
              </li>
              <li>
                <Link to="/about">Sobre Nosotros</Link>
              </li>
              <li>
                <Link to="/products">Productos</Link>
              </li>
              <li>
                <Link to="/cart">Carrito ({totalItems})</Link>
              </li>
              <li>
                <Link to="/contact">Contacto</Link>
              </li>
            </ul>
          </nav>
        </header>

        <main className="app-main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/products" element={<Products />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>

        <footer className="app-footer">
          <p>
            &copy; {new Date().getFullYear()} Patagonia Store. Todos los derechos
            reservados.
          </p>
        </footer>
      </div>
    </Router>
  )
}

export default App
