import React from "react";
import "./Hero.css";

const Hero: React.FC = () => {
  return (
    <section className="tanura-hero">
      <div className="hero-bg-overlay"></div>

      <div className="hero-container">
        {/* LEFT CONTENT */}
        <div className="hero-content">
          <span className="hero-label">
            <span className="label-dot"></span>
            Freshly baked, made with love
          </span>

          <h1>
            A little sweetness,
            <br />
            <span>a lot of love.</span>
          </h1>

          <p>
            From freshly baked treats to beautifully crafted cakes,
            discover the little moments of happiness made fresh
            every day at Tanura.
          </p>

          <div className="hero-buttons">
            <a href="/shop" className="hero-btn-primary">
              Explore Our Treats
              <span>↗</span>
            </a>

            <a href="/custom-cakes" className="hero-btn-secondary">
              Order a Custom Cake
            </a>
          </div>

          <div className="hero-note">
            <span className="hero-note-line"></span>
            Baked fresh. Served with love.
          </div>
        </div>

        {/* RIGHT FLOATING IMAGES */}
        <div className="hero-visuals">
          <div className="hero-image hero-image-one">
            <img
              src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=85"
              alt="Beautifully decorated celebration cake"
            />
            <span className="image-tag tag-one">
              Made with love ♡
            </span>
          </div>

          <div className="hero-image hero-image-two">
            <img
              src="https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=85"
              alt="Freshly baked croissants"
            />
          </div>

          <div className="hero-image hero-image-three">
            <img
              src="https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=800&q=85"
              alt="Delicious pastry dessert"
            />
            <span className="image-tag tag-three">
              Fresh every day
            </span>
          </div>

          <div className="hero-decor decor-star">✳</div>
          <div className="hero-decor decor-heart">♡</div>
          <div className="hero-decor decor-circle"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;