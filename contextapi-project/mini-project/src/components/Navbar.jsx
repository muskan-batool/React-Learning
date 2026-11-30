import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function NavBar() {
  const payload = useContext(CartContext);

  const totalItems = payload.cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
  <nav className="navbar">
    <h1>The Gadget Spot 📱🎧</h1>
    <p>Cart: {totalItems}</p>
  </nav>
);
}

export default NavBar;