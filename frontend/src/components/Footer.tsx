import "./Footer.css";

function Footer() {
  const handleSubscribe = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    alert("Thank you for subscribing to Tanura! 🤎");
  };

  return (
    <footer className="tanura-footer">
      <div className="footer-container">

        {/* Brand */}
        <div className="footer-brand">
          <h2 className="footer-logo">TANURA<span>.</span></h2>
          <p className="footer-tagline">Baked with love, served with warmth.</p>

          <p className="footer-description">
            From freshly baked breads to delicate pastries and celebration cakes,
            Tanura brings a little sweetness to every moment.
          </p>

          <a
            href="https://www.instagram.com/"
            target="_blank"
            rel="noreferrer"
            className="footer-social"
          >
            Instagram ↗
          </a>
        </div>

        {/* Quick Links */}
        <div className="footer-links">
          <h3>Quick Links</h3>

          <ul>
            <li><a href="/shop">Shop Categories</a></li>
            <li><a href="/support">Customer Support</a></li>
            <li><a href="/faq">FAQ</a></li>
            <li><a href="/contact">Contact</a></li>
            <li><a href="/delivery-policy">Delivery Policy</a></li>
            <li><a href="/privacy-policy">Privacy Policy</a></li>
            <li><a href="/terms">Terms & Conditions</a></li>
            <li><a href="/refund-policy">Refund Policy</a></li>
          </ul>
        </div>

        {/* Newsletter */}
        <div className="footer-newsletter">
          <h3>Stay a little sweeter.</h3>

          <p>
            Subscribe to our newsletter for fresh updates, exclusive offers,
            seasonal treats and little surprises from Tanura.
          </p>

          <form onSubmit={handleSubscribe} className="footer-form">
            <input
              type="email"
              placeholder="Enter your email address"
              required
            />

            <button type="submit">Subscribe ↗</button>
          </form>

          <span className="footer-newsletter-note">
            Freshly baked news, straight to your inbox.
          </span>
        </div>
      </div>

      {/* Bottom */}
      <div className="footer-bottom">
        <p>© 2026 TANURA. All rights reserved.</p>
        <p>Made with love & a little flour. ♡</p>
      </div>
    </footer>
  );
}

export default Footer;