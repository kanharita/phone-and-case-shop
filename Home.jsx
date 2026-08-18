import React from "react";
import { Link } from "react-router-dom";
import { useStore } from "../context/StoreContext";
import ProductCard from "../components/ProductCard";

export default function Home() {
  const { products } = useStore();
  return (
    <main>
      <section className="hero">
        <div>
          <span className="eyebrow">NEW COLLECTION 2026</span>
          <h1>Find your phone.<br/><span>Protect your style.</span></h1>
          <p>Shop the latest smartphones and quality cases in one simple store.</p>
          <Link className="primary-btn" to="/shop">Shop Now →</Link>
        </div>
        <div className="hero-phone">
          <img src={products[0].image} alt="Featured phone" />
          <div className="hero-card">⭐ 4.9/5<br/><small>Customer rating</small></div>
        </div>
      </section>

      <section className="section">
        <div className="section-head"><div><span className="eyebrow">POPULAR PRODUCTS</span><h2>Best Sellers</h2></div><Link to="/shop">View all →</Link></div>
        <div className="product-grid">{products.slice(0, 4).map(p => <ProductCard key={p.id} product={p}/>)}</div>
      </section>

      <section className="features">
        <div><span>🚚</span><h3>Fast Delivery</h3><p>Quick delivery for local customers.</p></div>
        <div><span>🔒</span><h3>Secure Shopping</h3><p>Your demo account data is stored safely in your browser.</p></div>
        <div><span>💬</span><h3>Friendly Support</h3><p>Contact our shop whenever you need help.</p></div>
      </section>
    </main>
  );
}