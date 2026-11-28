
import { useState } from "react";
import "./HomePage.css";

type Product = {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
  tag?: string;
};

const products: Product[] = [
  {
    id: 1,
    name: "Chocolate Truffle Cake",
    category: "Cakes",
    price: 650,
    image:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=85",
    tag: "BESTSELLER",
  },
  {
    id: 2,
    name: "Butter Croissant",
    category: "Pastries",
    price: 120,
    image:
      "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=900&q=85",
    tag: "FRESH DAILY",
  },
  {
    id: 3,
    name: "Strawberry Cream Cake",
    category: "Cakes",
    price: 780,
    image:
      "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=900&q=85",
    tag: "CUSTOMER FAVOURITE",
  },
  {
    id: 4,
    name: "Chocolate Chip Cookies",
    category: "Cookies",
    price: 180,
    image:
      "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=900&q=85",
    tag: "FRESHLY BAKED",
  },
  {
    id: 5,
    name: "Red Velvet Cupcake",
    category: "Cupcakes",
    price: 110,
    image:
      "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 6,
    name: "Chocolate Brownie",
    category: "Desserts",
    price: 150,
    image:
      "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=900&q=85",
    tag: "TANURA SPECIAL",
  },
  {
    id: 7,
    name: "Fresh Cream Pastry",
    category: "Pastries",
    price: 160,
    image:
      "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: 8,
    name: "Almond Cookies",
    category: "Cookies",
    price: 220,
    image:
      "https://images.unsplash.com/photo-1606101273941-9e4b7e7f7e5e?auto=format&fit=crop&w=900&q=85",
  },
];

const categories = [
  {
    name: "Celebration Cakes",
    category: "Cakes",
    image:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1000&q=85",
    number: "01",
  },
  {
    name: "Pastries",
    category: "Pastries",
    image:
      "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=1000&q=85",
    number: "02",
  },
  {
    name: "Cookies & Biscuits",
    category: "Cookies",
    image:
      "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=1000&q=85",
    number: "03",
  },
  {
    name: "Cupcakes & Desserts",
    category: "Desserts",
    image:
      "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?auto=format&fit=crop&w=1000&q=85",
    number: "04",
  },
];

const reviews = [
  {
    text: "The cake was absolutely beautiful and tasted even better than it looked. Everyone at our celebration loved it!",
    name: "Customer Review",
    occasion: "Birthday celebration",
  },
  {
    text: "Fresh, delicious and beautifully presented. A lovely place to get something special for the family.",
    name: "Customer Review",
    occasion: "Bakery favourite",
  },
  {
    text: "Their pastries are amazing. We loved the taste and freshness. Definitely coming back!",
    name: "Customer Review",
    occasion: "Pastry lover",
  },
  {
    text: "Ordered a custom cake and it turned out lovely. The cake made our special day even more memorable.",
    name: "Customer Review",
    occasion: "Custom cake order",
  },
  {
    text: "So many delicious options. The quality and presentation are really impressive.",
    name: "Customer Review",
    occasion: "Sweet treats",
  },
];

const instagramImages = [
  {
    image:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=85",
    label: "Celebration cakes",
  },
  {
    image:
      "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=85",
    label: "Fresh pastries",
  },
  {
    image:
      "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=800&q=85",
    label: "Cookies",
  },
  {
    image:
      "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?auto=format&fit=crop&w=800&q=85",
    label: "Cupcakes",
  },
  {
    image:
      "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=85",
    label: "Brownies",
  },
  {
    image:
      "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=800&q=85",
    label: "Sweet moments",
  },
];

function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [cart, setCart] = useState<{ id: number; quantity: number }[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [sortOrder, setSortOrder] = useState("featured");

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const cartItems = cart.map((item) => ({
    ...item,
    product: products.find((product) => product.id === item.id)!,
  }));

  const cartTotal = cartItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  let filteredProducts = products.filter((product) => {
    const matchesFilter =
      activeFilter === "All" || product.category === activeFilter;

    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  if (sortOrder === "low") {
    filteredProducts = [...filteredProducts].sort(
      (a, b) => a.price - b.price
    );
  } else if (sortOrder === "high") {
    filteredProducts = [...filteredProducts].sort(
      (a, b) => b.price - a.price
    );
  }

  const addToCart = (productId: number) => {
    setCart((previous) => {
      const existing = previous.find((item) => item.id === productId);

      if (existing) {
        return previous.map((item) =>
          item.id === productId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...previous, { id: productId, quantity: 1 }];
    });

    setCartOpen(true);
  };

  const updateQuantity = (productId: number, change: number) => {
    setCart((previous) =>
      previous
        .map((item) =>
          item.id === productId
            ? { ...item, quantity: item.quantity + change }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const goToShop = (filter = "All") => {
    setActiveFilter(filter);
    setSearchTerm("");
    setMenuOpen(false);
    document.getElementById("shop")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="tanura-page">

      {/* NAVBAR */}

      <nav className="tanura-navbar">

        <a href="#home" className="tanura-logo" onClick={closeMenu}>
          <span className="logo-main">Tanura</span>
        </a>

        <div className={`nav-menu ${menuOpen ? "nav-menu-open" : ""}`}>
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#collections" onClick={closeMenu}>Collections</a>
          <a href="#shop" onClick={closeMenu}>Shop</a>
          <a href="#custom-cake" onClick={closeMenu}>Custom Cakes</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </div>

        <div className="nav-actions">

          <button
            className="search-icon-button"
            onClick={() => {
              setSearchOpen(!searchOpen);
              document.getElementById("shop")?.scrollIntoView({
                behavior: "smooth",
              });
            }}
            aria-label="Search products"
          >
            <svg viewBox="0 0 24 24" fill="none">
              <circle cx="10.5" cy="10.5" r="6.5" />
              <path d="M15.5 15.5L21 21" />
            </svg>
          </button>

          <button
            className="nav-cart"
            onClick={() => setCartOpen(true)}
          >
            <svg viewBox="0 0 24 24" fill="none">
              <path d="M5 8H19L20 21H4L5 8Z" />
              <path d="M9 8V6A3 3 0 0 1 15 6V8" />
            </svg>
            <span>Bag</span>
            <span className="cart-count">{cartCount}</span>
          </button>

        </div>

        <button
          className="mobile-menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          <span />
          <span />
        </button>

      </nav>

      {/* HERO */}

      <section className="hero" id="home">

  {/* Blurred Background */}
  <div className="hero-background">
    <img
      src="https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=2200&q=90"
      alt=""
    />
  </div>

  <div className="hero-dark-overlay" />

  {/* Hero Layout */}
  <div className="hero-layout">

    {/* LEFT - Floating Bakery Image Collage */}
    <div className="hero-visual">

      <div className="hero-image image-one">
        <img
          src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=85"
          alt="Chocolate cake"
        />
      </div>

      <div className="hero-image image-two">
        <img
          src="https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=85"
          alt="Fresh bakery bread"
        />
      </div>

      <div className="hero-image image-three">
        <img
          src="https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=900&q=85"
          alt="Fresh pastry"
        />
      </div>

      <div className="hero-image-caption">
        <span>MADE FRESH, EVERY DAY</span>
      </div>

      <div className="hero-visual-decoration">
        T
      </div>

    </div>

    {/* RIGHT - Hero Content */}
    <div className="hero-content">

      <div className="hero-eyebrow">
        <span className="eyebrow-line" />
        THE ART OF BAKING
        <span className="eyebrow-line" />
      </div>

      <h1>
        A little sweetness
        <br />
        goes a long way.
        <br />
        <span className="hero-highlight">
          <em>Make it Tanura.</em>
      </span>
      </h1>

      <p className="hero-description">
        Crafted with care, baked with love and made to turn
        ordinary days into something worth remembering.
        Discover your next favourite treat.
      </p>

      <div className="hero-actions">

        <button
          className="hero-primary-btn"
          onClick={() => goToShop()}
        >
          <span>Discover our treats</span>
          <span className="hero-btn-arrow">↗</span>
        </button>

        <a href="#collections" className="hero-secondary-link">
          <span className="hero-secondary-circle">↓</span>
          Explore the bakery
        </a>

      </div>

      <div className="hero-trust-line">
        <span className="trust-dot" />
        BAKED WITH LOVE · SERVED WITH JOY
      </div>

    </div>

  </div>

  {/* Bottom */}
  <div className="hero-bottom-note">
    <span className="hero-note-line" />
    FRESH FROM OUR BAKERY
  </div>

  <div className="hero-scroll">
    <span>SCROLL TO EXPLORE</span>
    <div className="scroll-indicator" />
  </div>

</section>

      {/* MARQUEE */}

      <div className="announcement">
        <div className="announcement-track">
          {Array.from({ length: 4 }).map((_, index) => (
            <span key={index}>
              MADE WITH LOVE ✳ FRESHLY BAKED ✳ SWEET MOMENTS ✳ QUALITY INGREDIENTS ✳
            </span>
          ))}
        </div>
      </div>

      {/* CATEGORIES */}

      <section className="categories-section" id="collections">

        <div className="section-intro">

          <p className="section-label">FIND YOUR FAVOURITE</p>

          <h2>
            Sweet things,
            <br />
            <em>in every form.</em>
          </h2>

          <p className="section-description">
            From celebration cakes to everyday little indulgences,
            there's something waiting to make your day.
          </p>

        </div>

        <div className="category-grid">

          {categories.map((category) => (
            <button
              className="category-card"
              key={category.number}
              onClick={() => goToShop(category.category)}
            >

              <img src={category.image} alt={category.name} />

              <div className="category-shade" />

              <div className="category-content">

                <span className="category-number">
                  {category.number}
                </span>

                <h3>{category.name}</h3>

                <span className="category-link">
                  EXPLORE COLLECTION <span>↗</span>
                </span>

              </div>

            </button>
          ))}

        </div>

      </section>

      {/* BESTSELLERS */}

      <section className="products-section" id="shop">

        <div className="products-top">

          <div>

            <p className="section-label">THE GOOD STUFF</p>

            <h2>
              Made to be
              <br />
              <em>loved.</em>
            </h2>

          </div>

          <p className="products-description">
            Discover the little delights that make our bakery special.
            Freshly made and ready to find their way to you.
          </p>

        </div>

        {searchOpen && (
          <div className="shop-search">
            <svg viewBox="0 0 24 24" fill="none">
              <circle cx="10.5" cy="10.5" r="6.5" />
              <path d="M15.5 15.5L21 21" />
            </svg>

            <input
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Find your favourite treat..."
              autoFocus
            />

            <button
              onClick={() => {
                setSearchTerm("");
                setSearchOpen(false);
              }}
            >
              ×
            </button>
          </div>
        )}

        <div className="shop-toolbar">

          <div className="product-filter">

            {["All", "Cakes", "Pastries", "Cookies", "Cupcakes", "Desserts"].map(
              (filter) => (
                <button
                  key={filter}
                  className={
                    activeFilter === filter ? "filter-active" : ""
                  }
                  onClick={() => setActiveFilter(filter)}
                >
                  {filter}
                </button>
              )
            )}

          </div>

          <select
            className="product-sort"
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
          >
            <option value="featured">Featured</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
          </select>

        </div>

        <div className="product-grid">

          {filteredProducts.map((product) => (
            <article className="product-card" key={product.id}>

              <button
                className="product-image-wrap"
                onClick={() => addToCart(product.id)}
                aria-label={`Add ${product.name} to bag`}
              >

                <img src={product.image} alt={product.name} />

                {product.tag && (
                  <span className="product-badge">
                    {product.tag}
                  </span>
                )}

                <div className="product-image-overlay">

                  <div className="product-overlay-content">

                    <h3>{product.name}</h3>

                    <div className="product-overlay-bottom">
                      <span>₹{product.price}</span>
                      <span className="overlay-add">+ ADD TO BAG</span>
                    </div>

                  </div>

                </div>

              </button>

              <div className="product-details">

                <div>
                  <p className="product-category">
                    {product.category}
                  </p>

                  <h3>{product.name}</h3>
                </div>

                <span className="product-price">
                  ₹{product.price}
                </span>

              </div>

              <button
                className="product-add-mobile"
                onClick={() => addToCart(product.id)}
              >
                ADD TO BAG <span>+</span>
              </button>

            </article>
          ))}

        </div>

        {filteredProducts.length === 0 && (
          <div className="no-products">
            <h3>No treats found</h3>
            <p>Try a different search or category.</p>
            <button onClick={() => {
              setActiveFilter("All");
              setSearchTerm("");
            }}>
              View all products
            </button>
          </div>
        )}

        <button
          className="all-products-link"
          onClick={() => {
            setActiveFilter("All");
            setSearchTerm("");
          }}
        >
          VIEW ALL TREATS <span>↗</span>
        </button>

      </section>

      {/* SPECIAL OFFER */}

      <section className="offer-section">

        <div className="offer-image">
          <img
            src="https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=1200&q=85"
            alt="Delicious cake"
          />
        </div>

        <div className="offer-content">

          <span className="offer-small-label">
            A LITTLE SOMETHING EXTRA
          </span>

          <h2>
            Sweeten the
            <br />
            moment.
          </h2>

          <p>
            Make your celebrations, gatherings and little moments
            extra special with a treat made to share.
          </p>

          <button
            className="offer-button"
            onClick={() => goToShop("Cakes")}
          >
            EXPLORE CAKES <span>↗</span>
          </button>

          <div className="offer-decor">T</div>

        </div>

      </section>

      {/* CUSTOM CAKES */}

      <section className="custom-cake-section" id="custom-cake">

        <div className="custom-cake-image">
          <img
            src="https://images.unsplash.com/photo-1535254973040-607b95d2d2e3?auto=format&fit=crop&w=2000&q=85"
            alt="Beautiful celebration cake"
          />
        </div>

        <div className="custom-cake-overlay" />

        <div className="custom-cake-content">

          <p className="section-label">
            MADE FOR YOUR MOMENT
          </p>

          <h2>
            Your story.
            <br />
            Your cake.
            <br />
            <em>Your celebration.</em>
          </h2>

          <p>
            Birthdays, anniversaries or simply a reason to celebrate.
            Tell us what you're dreaming of, and let's make it sweeter.
          </p>

          <a
            href="https://wa.me/917843877877?text=Hi%20Tanura%2C%20I%20would%20like%20to%20order%20a%20custom%20cake."
            target="_blank"
            rel="noreferrer"
            className="custom-cake-btn"
          >
            DESIGN YOUR CAKE <span>↗</span>
          </a>

          <div className="cake-note">
            MADE WITH CARE · MADE FOR YOU
          </div>

        </div>

        <div className="custom-cake-side-text">
          CELEBRATE DIFFERENTLY
        </div>

      </section>

      {/* TANURA DIFFERENCE */}

      <section className="values-section">

        <div className="values-inner">

          <p className="section-label">
            THE TANURA WAY
          </p>

          <h2>
            Little things.
            <br />
            <em>Big difference.</em>
          </h2>

          <p className="values-intro">
            It's never just about a bake. It's about the care,
            the flavour and the moments it becomes part of.
          </p>

        </div>

        <div className="values-editorial">

          <div className="value-feature value-feature-one">
            <span className="value-number">01</span>
            <div>
              <h3>Freshness<br />first.</h3>
              <p>
                Treats made to bring freshness and flavour
                into every bite.
              </p>
            </div>
          </div>

          <div className="value-feature value-feature-two">
            <span className="value-number">02</span>
            <div>
              <h3>Made with<br />heart.</h3>
              <p>
                The little details and the love behind
                every creation.
              </p>
            </div>
          </div>

          <div className="value-feature value-feature-three">
            <span className="value-number">03</span>
            <div>
              <h3>Moments<br />matter.</h3>
              <p>
                Every treat deserves a moment
                worth remembering.
              </p>
            </div>
          </div>

        </div>

        <div className="values-bottom">
          MADE FOR THE MOMENTS THAT MATTER.
        </div>

      </section>

      {/* REVIEWS */}

      <section className="review-section">

        <div className="review-heading">

          <p className="section-label">
            WORDS FROM OUR CUSTOMERS
          </p>

          <h2>
            Made sweeter
            <br />
            <em>by you.</em>
          </h2>

          <p className="review-subtitle">
            A little love from the people who make Tanura special.
          </p>

        </div>

        <div className="review-track">

          {reviews.map((review, index) => (
            <article className="review-card" key={index}>

              <div className="review-stars">
                ★★★★★
              </div>

              <div className="review-quote">
                “
              </div>

              <p className="review-text">
                {review.text}
              </p>

              <div className="review-author">

                <div className="review-avatar">
                  T
                </div>

                <div>
                  <h4>{review.name}</h4>
                  <span>{review.occasion}</span>
                </div>

              </div>

            </article>
          ))}

        </div>

        <div className="review-scroll-note">
          <span>SWIPE TO READ MORE</span>
          <span>→</span>
        </div>

      </section>

      {/* INSTAGRAM */}

      <section className="instagram-section">

        <div className="instagram-header">

          <div>
            <p className="section-label">
              A LITTLE LOOK INTO OUR WORLD
            </p>

            <h2>
              Sweet moments,
              <br />
              <em>on repeat.</em>
            </h2>
          </div>

          <a
            href="https://www.instagram.com/"
            target="_blank"
            rel="noreferrer"
            className="instagram-header-link"
          >
            FOLLOW OUR JOURNEY ↗
          </a>

        </div>

        <div className="instagram-grid">

          {instagramImages.map((item, index) => (
            <a
              className={`instagram-item instagram-item-${index + 1}`}
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
              key={index}
            >

              <img src={item.image} alt={item.label} />

              <div className="instagram-hover">
                <span>↗</span>
                <p>{item.label}</p>
              </div>

            </a>
          ))}

        </div>

        <div className="instagram-bottom">
          <span>BAKED WITH LOVE.</span>
          <span>SHARED WITH JOY.</span>
        </div>

      </section>

      {/* NEWSLETTER */}

      <section className="newsletter-section">

        <div className="newsletter-content">

          <p className="section-label">
            A LITTLE SWEETNESS IN YOUR INBOX
          </p>

          <h2>
            Stay in the
            <br />
            <em>sweet loop.</em>
          </h2>

          <p>
            Discover new treats, little surprises and bakery updates.
          </p>

          <form
            className="newsletter-form"
            onSubmit={(e) => {
              e.preventDefault();
              alert("Newsletter subscription requires backend integration.");
            }}
          >

            <input
              type="email"
              placeholder="Your email address"
              required
            />

            <button type="submit">
              JOIN US <span>↗</span>
            </button>

          </form>

        </div>

        <div className="newsletter-decoration">
          T
        </div>

      </section>

      {/* CONTACT */}

      <section className="contact-section" id="contact">

        <div className="contact-content">

          <p className="section-label">
            YOUR NEXT SWEET MOMENT
          </p>

          <h2>
            Let's make
            <br />
            <em>something sweet.</em>
          </h2>

          <p>
            Whether it's a quick treat or a cake for a special occasion,
            we're here to make it delicious.
          </p>

          <a
            href="https://wa.me/917843877877"
            target="_blank"
            rel="noreferrer"
            className="contact-btn"
          >
            TALK TO TANURA <span>↗</span>
          </a>

        </div>

      </section>

      {/* FOOTER */}

      <footer className="tanura-footer">

        <div className="footer-main">

          <div className="footer-brand">

            <a href="#home" className="footer-logo">
              Tanura
            </a>

            <p>
              A little sweetness, a lot of love.
              Made to bring joy to your everyday
              and your extraordinary.
            </p>

            <div className="footer-socials">

              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noreferrer"
              >
                Instagram ↗
              </a>

              <a
                href="https://wa.me/917843877877"
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp ↗
              </a>

            </div>

          </div>

          <div className="footer-column">

            <h4>Explore</h4>

            <a href="#home">Home</a>
            <a href="#collections">Collections</a>
            <a href="#shop">Shop All</a>
            <a href="#custom-cake">Custom Cakes</a>

          </div>

          <div className="footer-column">

            <h4>Help</h4>

            <a href="#contact">Contact Us</a>
            <a href="#contact">Delivery Information</a>
            <a href="#contact">Order Information</a>
            <a href="#contact">FAQs</a>

          </div>

          <div className="footer-column">

            <h4>Visit Us</h4>

            <p>
              RM Colony Main Road,
              <br />
              Nehruji Nagar,
              <br />
              Dindigul, Tamil Nadu
            </p>

            <a href="tel:+917843877877">
              +91 78438 77877
            </a>

          </div>

        </div>

        <div className="footer-bottom">

          <span>© TANURA BAKERS & CAFE</span>

          <span>MADE WITH LOVE, ALWAYS.</span>

          <a href="#home">
            BACK TO TOP ↑
          </a>

        </div>

      </footer>

      {/* CART DRAWER */}

      {cartOpen && (
        <div className="cart-backdrop" onClick={() => setCartOpen(false)}>

          <aside
            className="cart-drawer"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="cart-header">

              <div>
                <p className="section-label">YOUR SWEET PICKS</p>
                <h2>Your Bag <span>({cartCount})</span></h2>
              </div>

              <button
                className="cart-close"
                onClick={() => setCartOpen(false)}
              >
                ×
              </button>

            </div>

            {cartItems.length === 0 ? (

              <div className="cart-empty">

                <div className="cart-empty-icon">♡</div>

                <h3>Your bag is empty.</h3>

                <p>Looks like you haven't picked any treats yet.</p>

                <button
                  onClick={() => {
                    setCartOpen(false);
                    goToShop();
                  }}
                >
                  EXPLORE TREATS ↗
                </button>

              </div>

            ) : (

              <div className="cart-body">

                <div className="cart-items">

                  {cartItems.map((item) => (

                    <div className="cart-item" key={item.id}>

                      <img
                        src={item.product.image}
                        alt={item.product.name}
                      />

                      <div className="cart-item-info">

                        <h3>{item.product.name}</h3>

                        <p>₹{item.product.price}</p>

                        <div className="cart-quantity">

                          <button
                            onClick={() => updateQuantity(item.id, -1)}
                          >
                            −
                          </button>

                          <span>{item.quantity}</span>

                          <button
                            onClick={() => updateQuantity(item.id, 1)}
                          >
                            +
                          </button>

                        </div>

                      </div>

                      <button
                        className="cart-remove"
                        onClick={() => updateQuantity(item.id, -item.quantity)}
                      >
                        ×
                      </button>

                    </div>

                  ))}

                </div>

                <div className="cart-summary">

                  <div className="cart-total">
                    <span>Subtotal</span>
                    <strong>₹{cartTotal}</strong>
                  </div>

                  <p>
                    Delivery charges will be calculated at checkout.
                  </p>

                  <button
                    className="checkout-btn"
                    onClick={() => {
                      alert("Checkout requires backend and order integration.");
                    }}
                  >
                    PROCEED TO CHECKOUT <span>↗</span>
                  </button>

                  <button
                    className="continue-shopping"
                    onClick={() => setCartOpen(false)}
                  >
                    CONTINUE SHOPPING
                  </button>

                </div>

              </div>

            )}

          </aside>

        </div>
      )}

    </div>
  );
}

export default HomePage;
