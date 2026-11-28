import { useState } from "react";
import "./Contact.css";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    alert("Thank you for reaching out to Tanura!");
    setForm({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <main className="contact-page">
      {/* Contact Main Section */}
      <section className="contact-main">
        <div className="contact-page-heading">
          <span>WE'D LOVE TO HEAR FROM YOU</span>
          <h1>Contact <i>Tanura.</i></h1>
        </div>

        <div className="contact-layout">
          {/* Left Illustration */}
          <div className="contact-illustration">
            <img
              src="https://images.unsplash.com/photo-1559620192-032c4bc4674e?auto=format&fit=crop&w=1000&q=85"
              alt="Beautiful bakery treats"
            />

            <div className="contact-illustration-caption">
              <span>A little sweetness</span>
              <span>goes a long way.</span>
            </div>

            <div className="contact-illustration-note">
              Baked with love ♡
            </div>
          </div>

          {/* Right Content */}
          <div className="contact-right">
            <div className="contact-form-heading">
              <h2>Let's talk <i>sweet.</i></h2>
              <p>
                Have a question, a custom order in mind or simply want to say
                hello? We're listening.
              </p>
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="contact-field">
                <label htmlFor="contact-name">YOUR NAME</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  placeholder="Enter your name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="contact-field">
                <label htmlFor="contact-email">EMAIL ADDRESS</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  placeholder="Enter your email"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="contact-field">
                <label htmlFor="contact-phone">PHONE NUMBER</label>
                <input
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  placeholder="Enter your phone number"
                  value={form.phone}
                  onChange={handleChange}
                />
              </div>

              <div className="contact-field contact-message-field">
                <label htmlFor="contact-message">YOUR MESSAGE</label>
                <textarea
                  id="contact-message"
                  name="message"
                  placeholder="Tell us what's on your mind..."
                  value={form.message}
                  onChange={handleChange}
                  rows={3}
                  required
                />
              </div>

              <button type="submit" className="contact-submit">
                SEND MESSAGE <span>↗</span>
              </button>
            </form>

            {/* Contact Details */}
            <div className="contact-details">
              <div className="contact-detail">
                <span className="contact-detail-label">CALL US</span>
                <a href="tel:+919876543210">+91 98765 43210</a>
              </div>

              <div className="contact-detail">
                <span className="contact-detail-label">WRITE TO US</span>
                <a href="mailto:hello@tanura.in">hello@tanura.in</a>
              </div>

              <div className="contact-detail">
                <span className="contact-detail-label">OPENING HOURS</span>
                <p>Mon – Sun · 9 AM – 9 PM</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Visit Bakery */}
      <section className="contact-visit">
        <div className="contact-visit-header">
          <div>
            <span className="contact-section-label">COME SAY HELLO</span>
            <h2>Visit our <i>bakery.</i></h2>
          </div>

          <p>
            Nothing beats the smell of freshly baked treats.
            Come by, take a little break and find your favourite.
          </p>
        </div>

        <div className="contact-map">
          <iframe
            title="Tanura Bakery Location"
            src="https://maps.google.com/maps?q=Dindigul%20Tamil%20Nadu&t=&z=13&ie=UTF8&iwloc=&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>

        <div className="contact-map-bottom">
          <span>OUR BAKERY · DINDIGUL, TAMIL NADU</span>

          <a
            href="https://maps.google.com/?q=Dindigul+Tamil+Nadu"
            target="_blank"
            rel="noopener noreferrer"
          >
            OPEN IN MAPS ↗
          </a>
        </div>
      </section>

      {/* Find Us */}
      <section className="contact-find">
        <div className="contact-find-content">
          <span className="contact-section-label">FOLLOW OUR LITTLE WORLD</span>

          <h2>Find us on <i>Instagram.</i></h2>

          <p>
            Behind the scenes, fresh bakes, little celebrations
            and everything sweet in between.
          </p>

          <a
            href="https://www.instagram.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-instagram-btn"
          >
            FOLLOW @TANURA <span>↗</span>
          </a>
        </div>

        <div className="contact-instagram-grid">
          <img
            src="https://images.unsplash.com/photo-1486427944299-d1955d23e34d?auto=format&fit=crop&w=500&q=85"
            alt="Bakery treats"
          />
          <img
            src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=500&q=85"
            alt="Chocolate cake"
          />
          <img
            src="https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=500&q=85"
            alt="Fresh bread"
          />
          <img
            src="https://images.unsplash.com/photo-1464349095431-e9a21285b5c3?auto=format&fit=crop&w=500&q=85"
            alt="Celebration cake"
          />
        </div>
      </section>
    </main>
  );
}

export default Contact;