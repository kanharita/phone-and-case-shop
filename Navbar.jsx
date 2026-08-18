import React from "react";
import { NavLink, Link } from "react-router-dom";
import { useStore } from "../context/StoreContext";

export default function Navbar() {
  const { cartCount, user, logout } = useStore();
  const linkClass = ({ isActive }) => isActive ? "nav-link active" : "nav-link";

  return (
    <header className="navbar">
      <Link to="/" className="logo">
        <span className="logo-icon">📱</span>
        <span>Phone<span>&</span>Case Shop</span>
      </Link>
      <nav>
        <NavLink to="/" className={linkClass}>Home</NavLink>
        <NavLink to="/shop" className={linkClass}>Shop</NavLink>
        <NavLink to="/about" className={linkClass}>About</NavLink>
        <NavLink to="/contact" className={linkClass}>Contact</NavLink>
      </nav>
      <div className="nav-actions">
        <Link to="/cart" className="cart-btn">🛒 <span>Cart</span>{cartCount > 0 && <b>{cartCount}</b>}</Link>
        {user ? (
          <button className="user-btn" onClick={logout}>Hi, {user.name.split(" ")[0]} · Logout</button>
        ) : (
          <Link to="/login" className="login-btn">Login</Link>
        )}
      </div>
    </header>
  );
}