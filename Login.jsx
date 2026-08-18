import React, { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { useStore } from "../context/StoreContext";

export default function Login() {
  const { user, login } = useStore();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState("customer@shop.com");
  const [password, setPassword] = useState("123456");
  const [error, setError] = useState("");

  if (user) return <Navigate to="/" replace />;

  const submit = (e) => {
    e.preventDefault();
    const result = login(email, password);
    if (!result.ok) return setError(result.message);
    navigate(location.state?.from || "/shop", { replace: true });
  };

  return <main className="auth-page">
    <div className="auth-card">
      <div className="auth-icon">📱</div>
      <span className="eyebrow">WELCOME BACK</span>
      <h1>Login</h1>
      <p>Sign in to your Phone & Case Shop account.</p>
      {error && <div className="error">{error}</div>}
      <form onSubmit={submit}>
        <label>Email<input value={email} onChange={e=>setEmail(e.target.value)} type="email" required/></label>
        <label>Password<input value={password} onChange={e=>setPassword(e.target.value)} type="password" required/></label>
        <button className="primary-btn full">Login</button>
      </form>
      <div className="demo-box"><b>Demo accounts</b><br/>Customer: customer@shop.com / 123456<br/>Admin: admin@shop.com / admin123</div>
      <Link to="/shop" className="back-link">Continue shopping without login →</Link>
    </div>
  </main>;
}