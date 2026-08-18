import React, { useState } from "react";

export default function Contact() {
  const [sent, setSent] = useState(false);
  return <main className="page">
    <div className="page-title"><span className="eyebrow">GET IN TOUCH</span><h1>Contact Us</h1><p>Have a question? Send us a message.</p></div>
    <section className="contact-grid">
      <div className="contact-info">
        <div><span>📍</span><h3>Address</h3><p>Phnom Penh, Cambodia</p></div>
        <div><span>📞</span><h3>Phone</h3><p>+855 12 345 678</p></div>
        <div><span>✉️</span><h3>Email</h3><p>info@phonecase.shop</p></div>
        <div><span>🕘</span><h3>Opening Hours</h3><p>Mon - Sat: 8:00 AM - 6:00 PM</p></div>
      </div>
      <form className="contact-form" onSubmit={e => {e.preventDefault(); setSent(true);}}>
        {sent && <div className="success">✓ Message sent successfully! (Demo)</div>}
        <label>Name<input required placeholder="Your name"/></label>
        <label>Email<input required type="email" placeholder="you@example.com"/></label>
        <label>Subject<input required placeholder="How can we help?"/></label>
        <label>Message<textarea required rows="5" placeholder="Write your message..."></textarea></label>
        <button className="primary-btn">Send Message</button>
      </form>
    </section>
  </main>;
}