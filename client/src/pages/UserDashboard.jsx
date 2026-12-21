
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  CalendarDays,
  Clock,
  CheckCircle,
  XCircle,
  Plus,
  MapPin,
  Search,
  User,
  LogOut
} from "lucide-react";

const bookings = [
  {
    id: 1,
    name: "Professional Drill Machine",
    category: "Tools",
    price: 250,
    days: 2,
    status: "Confirmed",
    image: "https://images.unsplash.com/photo-1504148455328-c376907d081c?w=500"
  },
  {
    id: 2,
    name: "Canon DSLR Camera",
    category: "Electronics",
    price: 800,
    days: 3,
    status: "Pending",
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500"
  },
  {
    id: 3,
    name: "Camping Tent",
    category: "Outdoor",
    price: 400,
    days: 2,
    status: "Completed",
    image: "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?w=500"
  }
];

const myListings = [
  {
    id: 1,
    name: "Portable Bluetooth Speaker",
    category: "Electronics",
    price: 150,
    status: "Active",
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500"
  },
  {
    id: 2,
    name: "Mountain Bicycle",
    category: "Sports",
    price: 300,
    status: "Active",
    image: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=500"
  }
];

function UserDashboard() {
  const [activeTab, setActiveTab] = useState("bookings");

  return (
    <div className="dashboard-page">
      <header className="dashboard-navbar">
        <Link to="/" className="brand">
          <span className="brand-icon"><Search size={20} /></span>
          <span>Rent<span className="brand-highlight">Ease</span></span>
        </Link>

        <nav>
          <Link to="/">Home</Link>
          <Link to="/explore">Explore</Link>
          <Link to="/login?intent=lend">Give on Rent</Link>
        </nav>

        <Link to="/login" className="dashboard-profile">
          <User size={17} />
          My Account
        </Link>
      </header>

      <main className="dashboard-main">
        <div className="dashboard-heading">
          <div>
            <span className="dashboard-eyebrow">YOUR SPACE</span>
            <h1>My Dashboard</h1>
            <p>Manage your rentals and listed products in one place.</p>
          </div>

          <Link to="/add-product" className="dashboard-add-button">
            <Plus size={18} /> Add New Listing
          </Link>
        </div>

        <section className="dashboard-stats">
          <div className="dashboard-stat-card">
            <span className="stat-icon blue"><Package size={20} /></span>
            <div><p>Total Bookings</p><h2>03</h2></div>
          </div>

          <div className="dashboard-stat-card">
            <span className="stat-icon orange"><Clock size={20} /></span>
            <div><p>Pending Requests</p><h2>01</h2></div>
          </div>

          <div className="dashboard-stat-card">
            <span className="stat-icon green"><CheckCircle size={20} /></span>
            <div><p>Active Listings</p><h2>02</h2></div>
          </div>

          <div className="dashboard-stat-card">
            <span className="stat-icon purple"><CalendarDays size={20} /></span>
            <div><p>Completed Rentals</p><h2>01</h2></div>
          </div>
        </section>

        <section className="dashboard-content">
          <div className="dashboard-tabs">
            <button
              className={activeTab === "bookings" ? "active" : ""}
              onClick={() => setActiveTab("bookings")}
            >
              <CalendarDays size={17} /> My Bookings
            </button>

            <button
              className={activeTab === "listings" ? "active" : ""}
              onClick={() => setActiveTab("listings")}
            >
              <Package size={17} /> My Listings
            </button>
          </div>

          {activeTab === "bookings" ? (
            <div className="dashboard-section">
              <div className="dashboard-section-heading">
                <div>
                  <h2>Rental Bookings</h2>
                  <p>Track the status of items you have requested.</p>
                </div>
                <Link to="/explore">Explore More Items</Link>
              </div>

              <div className="dashboard-list">
                {bookings.map((booking) => (
                  <div className="dashboard-item" key={booking.id}>
                    <img src={booking.image} alt={booking.name} />

                    <div className="dashboard-item-info">
                      <span>{booking.category}</span>
                      <h3>{booking.name}</h3>
                      <p>{booking.days} rental days</p>
                    </div>

                    <div className="dashboard-item-price">
                      <strong>₹{booking.price}</strong>
                      <span>/ day</span>
                    </div>

                    <span className={`booking-status ${booking.status.toLowerCase()}`}>
                      {booking.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="dashboard-section">
              <div className="dashboard-section-heading">
                <div>
                  <h2>My Listed Products</h2>
                  <p>Manage the items you are offering for rent.</p>
                </div>
                <Link to="/add-product">Add a Product</Link>
              </div>

              <div className="dashboard-list">
                {myListings.map((item) => (
                  <div className="dashboard-item" key={item.id}>
                    <img src={item.image} alt={item.name} />

                    <div className="dashboard-item-info">
                      <span>{item.category}</span>
                      <h3>{item.name}</h3>
                      <p>Available for rent</p>
                    </div>

                    <div className="dashboard-item-price">
                      <strong>₹{item.price}</strong>
                      <span>/ day</span>
                    </div>

                    <span className="booking-status confirmed">
                      {item.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default UserDashboard;
