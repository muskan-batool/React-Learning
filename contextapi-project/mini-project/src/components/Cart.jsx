
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Cart() {
  const {
    cart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity
  } = useContext(CartContext);

  const grandTotal = cart.reduce(
    (total, item) => total + item.Price * item.quantity,
    0
  );

  return (
    <section className="cart-section">
      <h2 className="cart-title">Your Shopping Cart</h2>

      {cart.length === 0 ? (
        <p className="empty-cart">Your cart is empty</p>
      ) : (
        <>
          <div className="cart-items">
            {cart.map((item) => {
              const subtotal = item.Price * item.quantity;

              return (
                <div className="cart-item" key={item.id}>
                  <div className="item-info">
                    <h3>{item.Name}</h3>
                    <p>${item.Price}</p>
                    <p className="subtotal">
                      Subtotal: ${subtotal}
                    </p>
                  </div>

                  <div className="quantity-controls">
                    <button onClick={() => decreaseQuantity(item.id)}>
                      −
                    </button>

                    <span>{item.quantity}</span>

                    <button onClick={() => increaseQuantity(item.id)}>
                      +
                    </button>
                  </div>

                  <button
                    className="remove-btn"
                    onClick={() => removeFromCart(item.id)}
                  >
                    Remove
                  </button>
                </div>
              );
            })}
          </div>

          <div className="cart-summary">
            <h3>Grand Total: ${grandTotal}</h3>
          </div>
        </>
      )}
    </section>
  );
}

export default Cart;
