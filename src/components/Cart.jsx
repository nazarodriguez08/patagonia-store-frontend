import { useCart } from '../context/CartContext'

function Cart() {
  const {
    cart,
    addToCart,
    removeFromCart,
    clearCart,
    increaseQuantity,
    decreaseQuantity,
    totalPrice,
  } = useCart()

  const hasItems = cart.length > 0

  return (
    <section className="cart">
      <h2>Carrito</h2>

      {!hasItems ? (
        <p>Tu carrito está vacío.</p>
      ) : (
        <>
          <div className="cart-items">
            {cart.map((item) => (
              <div key={item.id} className="cart-item">
                <div className="cart-item__info">
                  <h3 className="cart-item__name">{item.name}</h3>
                  <p className="cart-item__unit-price">
                    ${Number(item.price).toFixed(2)}
                  </p>
                  <p className="cart-item__line-total">
                    Total de la línea: $
                    {Number(item.price * item.quantity).toFixed(2)}
                  </p>
                </div>

                <div className="cart-item__controls">
                  <div className="cart-item__quantity-controls">
                    <button
                      type="button"
                      className="cart-item__qty-decrease"
                      onClick={() => decreaseQuantity(item.id)}
                      disabled={item.quantity <= 1}
                      aria-label={`Disminuir la cantidad de ${item.name}`}
                    >
                      -
                    </button>

                    <span className="cart-item__quantity">
                      {item.quantity}
                    </span>

                    <button
                      type="button"
                      className="cart-item__qty-increase"
                      onClick={() => increaseQuantity(item.id)}
                      aria-label={`Aumentar la cantidad de ${item.name}`}
                    >
                      +
                    </button>
                  </div>

                  <button
                    type="button"
                    className="cart-item__remove"
                    onClick={() => {
                      const ok = window.confirm(
                        `¿Eliminar "${item.name}" del carrito?`,
                      )
                      if (!ok) return
                      removeFromCart(item.id)
                      window.alert(`Se eliminó "${item.name}".`)
                    }}
                  >
                    Eliminar
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <p className="cart-total">
              Total: ${Number(totalPrice).toFixed(2)}
            </p>

            <button
              type="button"
              className="cart-clear"
              onClick={() => {
                const ok = window.confirm('¿Estás seguro de que deseas vaciar el carrito?')
                if (!ok) return
                clearCart()
                window.alert('El carrito fue vaciado.')
              }}
            >
              Vaciar carrito
            </button>

            <button
              type="button"
              className="cart-purchase"
              onClick={() => {
                const ok = window.confirm(
                  `¿Confirmar compra por $${Number(totalPrice).toFixed(2)}?`,
                )
                if (!ok) return
                clearCart()
                window.alert('Compra completada. ¡Gracias por tu compra!')
              }}
            >
              Finalizar compra
            </button>
          </div>
        </>
      )}
    </section>
  )
}

export default Cart

