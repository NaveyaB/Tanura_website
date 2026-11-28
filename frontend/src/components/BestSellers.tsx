
import { useState } from "react";
import "./BestSellers.css";

const products = [
  {
    id: 1,
    name: "Chocolate Truffle",
    price: 450,
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 2,
    name: "Strawberry Delight",
    price: 520,
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 3,
    name: "Classic Croissant",
    price: 180,
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 4,
    name: "Red Velvet",
    price: 480,
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1586788680434-30d324b2d46f?auto=format&fit=crop&w=700&q=85",
  },
];

function BestSellers() {
  const [favorites, setFavorites] = useState<number[]>([]);
  const [cart, setCart] = useState<number[]>([]);

  const toggleFavorite = (id: number) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const addToCart = (id: number) => {
    setCart((prev) => [...prev, id]);
  };

  return (
    <section className="best-sellers">
      <div className="bs-brand-text" aria-hidden="true">
        TANURA
      </div>

      <div className="bs-heading">
        <span className="bs-subtitle">MADE WITH LOVE & BUTTER</span>
        <h2>
          Best <em>Sellers</em>
        </h2>
        <p>
          The little indulgences everyone keeps coming back for.
        </p>
      </div>

      <div className="bs-products">
        {products.map((product) => (
          <article className="bs-product-card" key={product.id}>
            <div className="bs-image-wrapper">
              <img src={product.image} alt={product.name} />

              <div className="bs-hover-content">
                <span className="bs-hover-name">{product.name}</span>
                <span className="bs-hover-price">
                  ₹{product.price}
                </span>
              </div>

              <span className="bs-product-tag">BEST SELLER</span>
            </div>

            <div className="bs-product-info">
              <div className="bs-rating" aria-label="5 out of 5 stars">
                ★★★★★
              </div>

              <div className="bs-product-actions">
                <button
                  className={`bs-icon-btn ${
                    favorites.includes(product.id) ? "is-favorite" : ""
                  }`}
                  onClick={() => toggleFavorite(product.id)}
                  aria-label="Add to favourites"
                  title="Wishlist"
                >
                  <svg
                    viewBox="0 0 24 24"
                    width="19"
                    height="19"
                    fill={favorites.includes(product.id) ? "currentColor" : "none"}
                    stroke="currentColor"
                    strokeWidth="1.7"
                  >
                    <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8z" />
                  </svg>
                </button>

                <button
                  className="bs-cart-btn"
                  onClick={() => addToCart(product.id)}
                  aria-label="Add to cart"
                  title="Add to cart"
                >
                  <svg
                    viewBox="0 0 24 24"
                    width="19"
                    height="19"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M3 3h2l2.4 12.2a2 2 0 0 0 2 1.6h8.8a2 2 0 0 0 1.9-1.5L22 8H6" />
                    <circle cx="10" cy="20" r="1.5" />
                    <circle cx="18" cy="20" r="1.5" />
                  </svg>
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="bs-bottom">
        <a href="/shop" className="bs-explore-link">
          Explore All Treats <span>↗</span>
        </a>

        {cart.length > 0 && (
          <div className="bs-cart-count">
            {cart.length} {cart.length === 1 ? "item" : "items"} added
          </div>
        )}
      </div>
    </section>
  );
}

export default BestSellers;
