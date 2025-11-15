import CartContext from '../../context/CartContext'
import './index.css'

const CartSummary = () => (
  <CartContext.Consumer>
    {value => {
      const {cartList} = value

      const totalItems = cartList.reduce((sum, item) => sum + item.quantity, 0)
      const totalAmount = cartList.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0,
      )

      return (
        <div className="cart-summary">
          <h1 className="order">
            Order Total: <span className="total">Rs {totalAmount}/-</span>
          </h1>

          <p className="order">{totalItems} items in cart</p>
          <button type="button" className="btn">
            Checkout
          </button>
        </div>
      )
    }}
  </CartContext.Consumer>
)

export default CartSummary
