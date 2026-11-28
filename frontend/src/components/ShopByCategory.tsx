import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./ShopByCategory.css";

interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
  tag?: string;
}

const products: Product[] = [
  {
    id: 1,
    name: "Strawberry Dream Cake",
    category: "Cakes",
    price: 650,
    image:
      "https://images.unsplash.com/photo- strawberry-placeholder?auto=format&fit=crop&w=600&q=85",
    tag: "Bestseller",
  },
  {
    id: 2,
    name: "Butter Croissant",
    category: "Pastries",
    price: 120,
    image:
      "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=600&q=85",
  },
  {
    id: 3,
    name: "Chocolate Chip Cookies",
    category: "Cookies",
    price: 180,
    image:
      "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=600&q=85",
    tag: "Popular",
  },
  {
    id: 4,
    name: "Classic Sourdough",
    category: "Breads",
    price: 250,
    image:
      "https://images.unsplash.com/photo-1585478259715-876acc5be8eb?auto=format&fit=crop&w=600&q=85",
  },
  {
    id: 5,
    name: "Chocolate Brownie",
    category: "Desserts",
    price: 160,
    image:
      "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=85",
  },
  {
    id: 6,
    name: "Vanilla Cupcake",
    category: "Cakes",
    price: 100,
    image:
      "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=600&q=85",
  },
];

const categories = [
  "All",
  "Cookies",
  "Cakes",
  "Pastries",
  "Breads",
  "Desserts",
];

const ShopByCategory: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      activeCategory === "All" || product.category === activeCategory;

    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <section className="shop-category-section" id="categories">
      <div className="shop-category-container">
        {/* HEADER */}
        <div className="category-header">
          <div className="category-heading">
            <span className="category-eyebrow">
              A LITTLE SOMETHING FOR EVERYONE
            </span>

            <h2>
              Shop by <span>Category</span>
            </h2>

            <p>
              From buttery bites to dreamy desserts, find your
              favourite little treat made fresh at Tanura.
            </p>
          </div>

          {/* SEARCH */}
          <div className="category-search">
            <span className="search-icon">⌕</span>

            <input
              type="text"
              placeholder="Search your favourite treat..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />

            {searchQuery && (
              <button
                className="clear-search"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
              >
                ×
              </button>
            )}
          </div>
        </div>

        {/* CATEGORY FILTERS */}
        <div className="category-filter-list">
          {categories.map((category) => (
            <button
              key={category}
              className={`category-filter ${
                activeCategory === category ? "active" : ""
              }`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* PRODUCTS */}
        <div className="category-product-grid">
          {filteredProducts.map((product) => (
            <Link
              to={`/product/${product.id}`}
              key={product.id}
              className="category-product-card"
            >
              <div className="category-product-image">
                <img src={product.image} alt={product.name} />

                {product.tag && (
                  <span className="product-badge">{product.tag}</span>
                )}

                <span className="product-image-arrow">↗</span>
              </div>

              <div className="category-product-info">
                <div>
                  <span className="product-category-name">
                    {product.category}
                  </span>

                  <h3>{product.name}</h3>
                </div>

                <span className="category-product-price">
                  ₹{product.price}
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* EMPTY STATE */}
        {filteredProducts.length === 0 && (
          <div className="category-empty">
            <span>♡</span>
            <h3>No treats found</h3>
            <p>Try another search or category.</p>

            <button
              onClick={() => {
                setSearchQuery("");
                setActiveCategory("All");
              }}
            >
              Show all treats
            </button>
          </div>
        )}

        {/* VIEW ALL */}
        <div className="category-view-all">
          <Link to="/shop" className="category-view-all-btn">
            Explore All Products <span>↗</span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ShopByCategory;