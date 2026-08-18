import React from "react";

export default function About() {
  return <main className="page">
    <div className="page-title"><span className="eyebrow">ABOUT US</span><h1>About Phone & Case Shop</h1><p>A student-friendly e-commerce demo designed for the WTC 1 assignment.</p></div>
    <section className="about-layout">
      <img src="https://images.unsplash.com/photo-1523206489230-c012c64b2b48?auto=format&fit=crop&w=1000&q=85" alt="Phones and technology"/>
      <div>
        <h2>Simple shopping, clear information.</h2>
        <p>Phone & Case Shop is a demo website for selling smartphones and protective cases. The website is organized into separate Home, Shop, About and Contact pages.</p>
        <p>It includes product images and pre-filled product data so the pages are ready to demonstrate without entering products manually.</p>
        <div className="stats"><div><b>6+</b><span>Products</span></div><div><b>2</b><span>Categories</span></div><div><b>100%</b><span>Responsive</span></div></div>
      </div>
    </section>
  </main>;
}