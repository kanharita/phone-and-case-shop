import React from "react";
import { Link } from "react-router-dom";
import { useStore } from "../context/StoreContext";

export default function ProductCard({ product }) {
  const { addToCart } = useStore();
  return (
    <article className="product-card">
      <Link to={`/shop/${product.id}`} className="product-image-wrap">
        <img src={product.image} alt={product.name} onError={(e) => { e.currentTarget.style.display = "none"; }} />
        <span className="badge">{product.category}</span>
      </Link>
      <div className="product-info">
        <small>{product.brand}</small>
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <div className="product-bottom">
          <strong>${product.price.toFixed(2)}</strong>
          <button onClick={() => addToCart(product)}>Add to Cart</button>
        </div>
      </div>
    </article>
  );
}