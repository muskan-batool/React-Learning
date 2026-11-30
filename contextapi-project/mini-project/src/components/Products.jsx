import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Products() {
  const { AddToCart } = useContext(CartContext);

  const payload = [
    { id: 1, Name: "laptop", Price: 100 },
    { id: 2, Name: "headphones", Price: 800 },
    { id: 3, Name: "IPhone", Price: 1200 }
  ];

  return (
    <>
      
  <section className="products-section">
    {payload.map((item) => (
      <div className="product-card" key={item.id}>
        <h3>{item.Name}</h3>
        <p className="product-price">${item.Price}</p>

        <button
          className="add-btn"
          onClick={() => AddToCart(item)}
        >
          Add to Cart
        </button>
      </div>
    ))}
  </section>

    </>
  );
}

export default Products;