
import { Link, useParams } from "react-router-dom";
import {
  Search,
  MapPin,
  Star,
  ShieldCheck,
  CalendarDays,
  ArrowLeft,
  CheckCircle
} from "lucide-react";

const products = [
  {
    id: 1,
    name: "Professional Drill Machine",
    category: "Tools",
    price: 250,
    location: "Pune",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1504148455328-c376907d081c?w=1000",
    description: "A professional drill machine suitable for home improvement, DIY projects and general repair work.",
    owner: "Rahul Sharma"
  },
  {
    id: 2,
    name: "Canon DSLR Camera",
    category: "Electronics",
    price: 800,
    location: "Pimpri",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=1000",
    description: "Capture memorable moments with this DSLR camera. Suitable for photography, events and creative projects.",
    owner: "Amit Patil"
  },
  {
    id: 3,
    name: "Bluetooth Speaker",
    category: "Electronics",
    price: 150,
    location: "Pune",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=1000",
    description: "Portable Bluetooth speaker for music, small gatherings and everyday entertainment.",
    owner: "Sneha Joshi"
  },
  {
    id: 4,
    name: "Camping Tent",
    category: "Outdoor",
    price: 400,
    location: "Mumbai",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?w=1000",
    description: "A convenient camping tent for outdoor trips, weekend adventures and camping experiences.",
    owner: "Karan Shah"
  },
  {
    id: 5,
    name: "Laptop",
    category: "Electronics",
    price: 600,
    location: "Pune",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=1000",
    description: "A laptop available for temporary use, study, office work and personal projects.",
    owner: "Neha Kulkarni"
  },
  {
    id: 6,
    name: "Mountain Bicycle",
    category: "Sports",
    price: 300,
    location: "Pimpri",
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=1000",
    description: "A mountain bicycle for recreational rides, fitness and exploring nearby places.",
    owner: "Rohit More"
  }
];

function ProductDetails() {
  const { id } = useParams();

  const product = products.find(
    (item) => item.id === Number(id)
  );

  if (!product) {
    return (
      <div className="product-not-found">
        <h2>Product not found</h2>
        <Link to="/explore">Back to Explore</Link>
      </div>
    );
  }

  return (
    <div className="details-page">

      <header className="details-navbar">
        <Link to="/" className="brand">
          <span className="brand-icon">
            <Search size={20} />
          </span>
          <span>Rent<span className="brand-highlight">Ease</span></span>
        </Link>

        <nav>
          <Link to="/">Home</Link>
          <Link to="/explore">Explore</Link>
          <Link to="/login?intent=lend">Give on Rent</Link>
        </nav>

        <Link to="/login" className="explore-login">
          Login
        </Link>
      </header>

      <main className="details-main">

        <Link to="/explore" className="back-link">
          <ArrowLeft size={17} />
          Back to Explore
        </Link>

        <div className="details-container">

          <div className="details-image">
            <img src={product.image} alt={product.name} />
            <span>{product.category}</span>
          </div>

          <div className="details-info">

            <span className="details-category">
              {product.category}
            </span>

            <h1>{product.name}</h1>

            <div className="details-meta">
              <span><Star size={16} fill="currentColor" /> {product.rating}</span>
              <span><MapPin size={16} /> {product.location}</span>
            </div>

            <div className="details-price">
              <strong>₹{product.price}</strong>
              <span>/ day</span>
            </div>

            <div className="details-divider"></div>

            <h3>Product Description</h3>
            <p className="details-description">
              {product.description}
            </p>

            <div className="owner-card">
              <div className="owner-avatar">
                {product.owner.charAt(0)}
              </div>
              <div>
                <span>Listed by</span>
                <h4>{product.owner}</h4>
              </div>
            </div>

            <div className="details-features">
              <div>
                <ShieldCheck size={19} />
                Community-driven marketplace
              </div>
              <div>
                <CalendarDays size={19} />
                Flexible rental duration
              </div>
              <div>
                <CheckCircle size={19} />
                Booking request required
              </div>
            </div>

            <Link to="/login?intent=rent" className="rent-button">
              Request to Rent
            </Link>

            <p className="details-note">
              Login is required to request a rental.
            </p>

          </div>
        </div>
      </main>
    </div>
  );
}

export default ProductDetails;

