 import {useState} from 'react';
import { CartContext } from './context/CartContext';
import Navbar from './components/Navbar.jsx';
import Products from './components/Products.jsx';
import Cart from './components/Cart.jsx';
import "./App.css";
 function App(){
  const [cart , setCart] = useState([]);
function AddToCart(product) {
  setCart((prevCart) => {
    const existingProduct = prevCart.find(
      (item) => item.id === product.id
    );

    if (existingProduct) {
      return prevCart.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    }

    return [...prevCart, { ...product, quantity: 1 }];
  });
}

function increaseQuantity(id) {
  setCart((prevCart) =>
    prevCart.map((item) =>
      item.id === id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    )
  );
}

function decreaseQuantity(id) {
  setCart((prevCart) =>
    prevCart
      .map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
      .filter((item) => item.quantity > 0)
  );
}
function removeFromCart(id) {
  setCart((prevCart) => prevCart.filter((item) => item.id !== id));
}
  

return(
<>
<CartContext.Provider value={{ cart, AddToCart, removeFromCart, increaseQuantity, decreaseQuantity }}>
  <div className="app-container">
    <Navbar />

    <main>
      <h1 className="page-title">Discover Products</h1>
      <Products />
      <Cart />
    </main>
  </div>
</CartContext.Provider>
</>

  )
 }
 export default App;