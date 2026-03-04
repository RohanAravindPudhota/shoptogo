import { useState } from "react";
import products from "../data/products";
import ProductCard from "../components/ProductCard";

function Home({ addToCart }) {
  const [search, setSearch] = useState("");

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="home-page">

      {/* Hero Section */}
      <div className="hero">
        <h1>Welcome to ShopToGo</h1>
        <p>Your one-stop shop for best deals in India 🇮🇳</p>
      </div>

      {/* Search Section */}
      <div className="search-wrapper">
        <input
          type="text"
          placeholder="Search for products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />
      </div>

      {/* Products Section */}
      <div className="products-section">
        <h2 className="section-title">Featured Products</h2>

        <div className="products-grid">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                addToCart={addToCart}
              />
            ))
          ) : (
            <p className="no-product">No products found 😔</p>
          )}
        </div>
      </div>

    </div>
  );
}

export default Home;