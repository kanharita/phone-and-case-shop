import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <div>
        <h3>📱 Phone & Case Shop</h3>
        <p>Your simple online store for smartphones and protective cases.</p>
      </div>
      <div>
        <h4>Quick Links</h4>
        <Link to="/">Home</Link>
        <Link to="/shop">Shop</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </div>
      <div>
        <h4>Contact</h4>
        <p>📞 +855 12 345 678</p>
        <p>✉️ info@phonecase.shop</p>
        <p>📍 Phnom Penh, Cambodia</p>
      </div>
      <div className="footer-bottom">© 2026 Phone & Case Shop · WTC 1 Assignment</div>
    </footer>
  );
}