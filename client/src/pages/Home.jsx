
import {
  Search,
  ArrowRight,
  Drill,
  Camera,
  Speaker,
  Tent,
  Laptop,
  Bike,
  ShieldCheck,
  CalendarDays,
  Handshake,
  MapPin,
  Star,
} from "lucide-react";

import Navbar from "../components/Navbar";

const categories = [
  { name: "Tools & DIY", icon: Drill },
  { name: "Electronics", icon: Laptop },
  { name: "Cameras", icon: Camera },
  { name: "Audio", icon: Speaker },
  { name: "Outdoor", icon: Tent },
  { name: "Sports", icon: Bike },
];

const products = [
  {
    name: "Professional Drill Machine",
    category: "Tools & DIY",
    price: 250,
    location: "Pune, Maharashtra",
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1504148455328-c376907d081c?w=700",
  },
  {
    name: "Canon DSLR Camera",
    category: "Photography",
    price: 800,
    location: "Pimpri, Pune",
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=700",
  },
  {
    name: "Portable Bluetooth Speaker",
    category: "Electronics",
    price: 150,
    location: "Pune, Maharashtra",
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=700",
  },
];

function Home() {
  return (
    <>
      <Navbar />

      <main>
        {/* HERO SECTION */}
        <section className="hero">
          <div className="hero-container">
            <div className="hero-content">
              <span className="hero-tag">
                <span className="tag-dot"></span>
                A smarter way to rent
              </span>

              <h1>
                Don't Buy It.
                <br />
                <span>Rent It.</span>
              </h1>

              <p>
                Get what you need, when you need it. Discover useful
                products around you or earn by renting out things
                you already own.
              </p>

              <div className="hero-search">
                <Search size={21} />
                <input
                  type="text"
                  placeholder="What are you looking for?"
                />
                <button>Search</button>
              </div>

              <div className="hero-actions">
                <a href="/login?intent=rent" className="primary-cta">
                  Take on Rent <ArrowRight size={18} />
                </a>

                <a href="/login?intent=lend" className="secondary-cta">
                  Give on Rent <ArrowRight size={18} />
                </a>
              </div>

              <div className="hero-trust">
                <ShieldCheck size={17} />
                <span>Simple, affordable and community-driven renting</span>
              </div>
            </div>

            <div className="hero-image">
              <img
                src="https://images.unsplash.com/photo-1581147036324-c1c89c2c8a7c?w=1000"
                alt="Tools available for rent"
              />

              <div className="floating-card">
                <div className="floating-icon">
                  <CalendarDays size={22} />
                </div>
                <div>
                  <strong>Rent when you need</strong>
                  <span>Return when you're done</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CATEGORIES */}
        <section className="categories section-container" id="categories">
          <div className="section-heading">
            <div>
              <span className="section-label">EXPLORE</span>
              <h2>Browse by category</h2>
              <p>Find the right things for your everyday needs.</p>
            </div>
            <a href="/explore" className="view-all">
              View all <ArrowRight size={17} />
            </a>
          </div>

          <div className="category-grid">
            {categories.map((category) => {
              const Icon = category.icon;

              return (
                <a href="/explore" className="category-card" key={category.name}>
                  <div className="category-icon">
                    <Icon size={27} />
                  </div>
                  <span>{category.name}</span>
                  <ArrowRight size={16} className="category-arrow" />
                </a>
              );
            })}
          </div>
        </section>

        {/* POPULAR PRODUCTS */}
        <section className="products-section">
          <div className="section-container">
            <div className="section-heading">
              <div>
                <span className="section-label">POPULAR PICKS</span>
                <h2>Things worth renting</h2>
                <p>Useful products, without the cost of owning them.</p>
              </div>
              <a href="/explore" className="view-all">
                Explore all <ArrowRight size={17} />
              </a>
            </div>

            <div className="product-grid">
              {products.map((product) => (
                <article className="product-card" key={product.name}>
                  <div className="product-image">
                    <img src={product.image} alt={product.name} />
                    <span className="product-badge">Available</span>
                  </div>

                  <div className="product-info">
                    <span className="product-category">
                      {product.category}
                    </span>
                    <h3>{product.name}</h3>

                    <div className="product-location">
                      <MapPin size={15} />
                      {product.location}
                    </div>

                    <div className="product-bottom">
                      <div className="product-price">
                        <strong>₹{product.price}</strong>
                        <span>/ day</span>
                      </div>

                      <div className="product-rating">
                        <Star size={15} fill="currentColor" />
                        {product.rating}
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="how-section section-container" id="how-it-works">
          <div className="section-heading centered-heading">
            <div>
              <span className="section-label">HOW IT WORKS</span>
              <h2>Renting made simple</h2>
              <p>Three easy steps to get started.</p>
            </div>
          </div>

          <div className="steps-grid">
            <div className="step-card">
              <div className="step-icon">
                <Search size={27} />
              </div>
              <span className="step-number">01</span>
              <h3>Find what you need</h3>
              <p>Explore nearby products and choose what works for you.</p>
            </div>

            <div className="step-card">
              <div className="step-icon">
                <CalendarDays size={27} />
              </div>
              <span className="step-number">02</span>
              <h3>Book your rental</h3>
              <p>Select your dates and send a booking request to the owner.</p>
            </div>

            <div className="step-card">
              <div className="step-icon">
                <Handshake size={27} />
              </div>
              <span className="step-number">03</span>
              <h3>Use and return</h3>
              <p>Enjoy what you rented and return it after you're done.</p>
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="final-cta section-container">
          <div className="final-cta-content">
            <span className="section-label">BE PART OF THE COMMUNITY</span>
            <h2>Have something you're not using?</h2>
            <p>
              Give your belongings a second life and earn by sharing
              them with people nearby.
            </p>
            <a href="/login?intent=lend" className="final-cta-button">
              Start earning <ArrowRight size={18} />
            </a>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <div className="section-container footer-content">
          <a href="/" className="brand">
            <span className="brand-icon">
              <Search size={21} />
            </span>
            <span>
              Rent<span className="brand-highlight">Ease</span>
            </span>
          </a>

          <p>Borrow more. Own less.</p>
          <span className="copyright">
            © 2026 RentEase. All rights reserved.
          </span>
        </div>
      </footer>
    </>
  );
}

export default Home;
