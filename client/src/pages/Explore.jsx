
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Search, MapPin, SlidersHorizontal, Star,
  Drill, Camera, Speaker, Tent, Laptop, Bike,
  ArrowRight
} from "lucide-react";

const products = [
  {
    id: 1,
    name: "Professional Drill Machine",
    category: "Tools",
    price: 250,
    location: "Pune",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1504148455328-c376907d081c?w=600"
  },
  {
    id: 2,
    name: "Canon DSLR Camera",
    category: "Electronics",
    price: 800,
    location: "Pimpri",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600"
  },
  {
    id: 3,
    name: "Bluetooth Speaker",
    category: "Electronics",
    price: 150,
    location: "Pune",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600"
  },
  {
    id: 4,
    name: "Camping Tent",
    category: "Outdoor",
    price: 400,
    location: "Mumbai",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?w=600"
  },
  {
    id: 5,
    name: "Laptop",
    category: "Electronics",
    price: 600,
    location: "Pune",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600"
  },
  {
    id: 6,
    name: "Mountain Bicycle",
    category: "Sports",
    price: 300,
    location: "Pimpri",
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=600"
  }
];

const categories = ["All", "Tools", "Electronics", "Outdoor", "Sports"];

function Explore() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [maxPrice, setMaxPrice] = useState(1000);

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === "All" || product.category === category;
    const matchesPrice = product.price <= maxPrice;

    return matchesSearch && matchesCategory && matchesPrice;
  });

  return (
    <div className="explore-page">

      <header className="explore-navbar">
        <Link to="/" className="brand">
          <span className="brand-icon"><Search size={20} /></span>
          <span>Rent<span className="brand-highlight">Ease</span></span>
        </Link>

        <nav>
          <Link to="/">Home</Link>
          <Link to="/explore" className="active">Explore</Link>
          <Link to="/login?intent=lend">Give on Rent</Link>
        </nav>

        <Link to="/login" className="explore-login">Login</Link>
      </header>

      <main className="explore-main">

        <section className="explore-heading">
          <span>DISCOVER RENTAL PRODUCTS</span>
          <h1>Find what you need.</h1>
          <p>Explore useful products available for rent around you.</p>

          <div className="explore-search">
            <Search size={20} />
            <input
              type="text"
              placeholder="Search cameras, tools, electronics..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <button>Search</button>
          </div>
        </section>

        <section className="explore-content">

          <aside className="explore-filters">
            <h3><SlidersHorizontal size={18} /> Filters</h3>

            <h4>Categories</h4>
            {categories.map((item) => (
              <button
                key={item}
                className={category === item ? "filter-category active" : "filter-category"}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}

            <h4>Maximum price per day</h4>
            <input
              type="range"
              min="100"
              max="1000"
              step="50"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
            />
            <p>Up to ₹{maxPrice}/day</p>
          </aside>

          <div className="explore-results">

            <div className="results-heading">
              <div>
                <h2>Available Products</h2>
                <p>{filteredProducts.length} products found</p>
              </div>
            </div>

            <div className="explore-grid">
              {filteredProducts.map((product) => (
                <article className="explore-product" key={product.id}>
                  <div className="explore-product-image">
                    <img src={product.image} alt={product.name} />
                    <span>{product.category}</span>
                  </div>

                  <div className="explore-product-info">
                    <div className="product-rating">
                      <Star size={14} fill="currentColor" />
                      {product.rating}
                    </div>

                    <h3>{product.name}</h3>

                    <p className="product-location">
                      <MapPin size={14} />
                      {product.location}
                    </p>

                    <div className="explore-product-bottom">
                      <p><strong>₹{product.price}</strong> / day</p>
                      <Link to={`/product/${product.id}`}>
                        View Details <ArrowRight size={15} />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {filteredProducts.length === 0 && (
              <div className="no-products">
                <h3>No products found</h3>
                <p>Try changing your search or filters.</p>
              </div>
            )}

          </div>
        </section>
      </main>
    </div>
  );
}

export default Explore;
