import React, { useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { useStore } from "../context/StoreContext";
import ProductCard from "../components/ProductCard";
import { Link } from "react-router-dom";

export function Shop() {
  const { products } = useStore();
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const filtered = useMemo(() => products.filter(p =>
    (category === "All" || p.category === category) &&
    `${p.name} ${p.brand}`.toLowerCase().includes(search.toLowerCase())
  ), [products, category, search]);

  return (
    <main className="page">
      <div className="page-title"><span className="eyebrow">OUR PRODUCTS</span><h1>Shop</h1><p>Choose a phone or case from our ready-made product collection.</p></div>
      <div className="shop-toolbar">
        <div className="filters">
          {["All", "Phones", "Cases"].map(c => <button key={c} className={category === c ? "filter active" : "filter"} onClick={() => setCategory(c)}>{c}</button>)}
        </div>
        <input className="search" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search products..." />
      </div>
      <div className="product-grid">{filtered.map(p => <ProductCard key={p.id} product={p}/>)}</div>
      {!filtered.length && <div className="empty">No products found.</div>}
    </main>
  );
}

export function ProductDetails() {
  const { id } = useParams();
  const { products, addToCart } = useStore();
  const product = products.find(p => p.id === Number(id));
  if (!product) return <main className="page"><div className="empty">Product not found. <Link to="/shop">Back to Shop</Link></div></main>;
  return (
    <main className="page">
      <div className="details">
        <div className="details-image"><img src={product.image} alt={product.name}/></div>
        <div className="details-info">
          <span className="eyebrow">{product.category} · {product.brand}</span>
          <h1>{product.name}</h1>
          <div className="price">${product.price.toFixed(2)}</div>
          <p>{product.description}</p>
          <p className="stock">✓ In stock: {product.stock} units</p>
          <button className="primary-btn" onClick={() => addToCart(product)}>Add to Cart</button>
          <Link className="secondary-btn" to="/shop">← Back to Shop</Link>
        </div>
      </div>
    </main>
  );
}