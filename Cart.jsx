import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useStore } from "../context/StoreContext";

export default function Cart() {
  const { cart, cartTotal, updateQty, removeFromCart, user } = useStore();
  const navigate = useNavigate();
  if (!cart.length) return <main className="page"><div className="empty cart-empty"><div>🛒</div><h2>Your cart is empty</h2><p>Add a phone or case from the Shop.</p><Link className="primary-btn" to="/shop">Go to Shop</Link></div></main>;
  return <main className="page">
    <div className="page-title"><span className="eyebrow">YOUR CART</span><h1>Shopping Cart</h1></div>
    <div className="cart-layout">
      <div className="cart-list">{cart.map(item => <div className="cart-item" key={item.id}><img src={item.image} alt={item.name}/><div className="cart-name"><h3>{item.name}</h3><small>{item.brand}</small></div><div className="qty"><button onClick={()=>updateQty(item.id,item.qty-1)}>−</button><span>{item.qty}</span><button onClick={()=>updateQty(item.id,item.qty+1)}>+</button></div><strong>${(item.price*item.qty).toFixed(2)}</strong><button className="remove" onClick={()=>removeFromCart(item.id)}>×</button></div>)}</div>
      <aside className="summary"><h2>Order Summary</h2><div><span>Subtotal</span><b>${cartTotal.toFixed(2)}</b></div><div><span>Delivery</span><b>Free</b></div><hr/><div className="total"><span>Total</span><b>${cartTotal.toFixed(2)}</b></div><button className="primary-btn full" onClick={()=> user ? alert("Order placed successfully! (Demo)") : navigate("/login",{state:{from:"/cart"}})}>Checkout</button></aside>
    </div>
  </main>;
}