
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  Search,
  Menu,
  X,
  UserCircle,
  ChevronDown,
  LogOut,
  Package,
  CalendarDays,
} from "lucide-react";

function Navbar() {
  const [user, setUser] = useState(null);
  const [accountOpen, setAccountOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navigate = useNavigate();

  // Load saved user when Navbar mounts
  useEffect(() => {
    const savedUser = localStorage.getItem("renteaseUser");

    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch {
        localStorage.removeItem("renteaseUser");
      }
    }
  }, []);

  // Listen for login/logout events
  useEffect(() => {
    const handleStorageChange = () => {
      const savedUser = localStorage.getItem("renteaseUser");

      if (savedUser) {
        try {
          setUser(JSON.parse(savedUser));
        } catch {
          localStorage.removeItem("renteaseUser");
          setUser(null);
        }
      } else {
        setUser(null);
      }
    };

    window.addEventListener("rentease-auth", handleStorageChange);

    return () => {
      window.removeEventListener("rentease-auth", handleStorageChange);
    };
  }, []);

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("renteaseUser");

    setUser(null);
    setAccountOpen(false);

    navigate("/");
  };

  return (
    <header className="navbar">
      <div className="nav-container">

        {/* Brand */}
        <Link to="/" className="brand">
          <span className="brand-icon">
            <Search size={21} strokeWidth={2.5} />
          </span>

          <span>
            Rent<span className="brand-highlight">Ease</span>
          </span>
        </Link>

        {/* Navigation Links */}
        <nav className={`nav-links ${mobileOpen ? "mobile-active" : ""}`}>
          <Link
            to="/"
            className="nav-link active"
            onClick={() => setMobileOpen(false)}
          >
            Home
          </Link>

          <Link
            to="/explore"
            className="nav-link"
            onClick={() => setMobileOpen(false)}
          >
            Explore
          </Link>

          <a
            href="/#how-it-works"
            className="nav-link"
            onClick={() => setMobileOpen(false)}
          >
            How It Works
          </a>
        </nav>

        {/* Account Actions */}
        <div className="nav-actions">
          {user ? (
            <div className="account-wrapper">

              <button
                className="account-button"
                onClick={() => setAccountOpen(!accountOpen)}
              >
                <UserCircle size={21} />

                <span>My Account</span>

                <ChevronDown size={16} />
              </button>

              {accountOpen && (
                <div className="account-dropdown">

                  <div className="account-user">
                    <strong>{user.name || "User"}</strong>
                    <span>{user.email || ""}</span>
                  </div>

                  <Link
                    to="/profile"
                    onClick={() => setAccountOpen(false)}
                  >
                    <UserCircle size={17} />
                    My Profile
                  </Link>

                  <Link
                    to="/profile?tab=listings"
                    onClick={() => setAccountOpen(false)}
                  >
                    <Package size={17} />
                    My Listings
                  </Link>

                  <Link
                    to="/profile?tab=bookings"
                    onClick={() => setAccountOpen(false)}
                  >
                    <CalendarDays size={17} />
                    My Bookings
                  </Link>

                  <button
                    onClick={handleLogout}
                    className="logout-option"
                  >
                    <LogOut size={17} />
                    Logout
                  </button>

                </div>
              )}
            </div>
          ) : (
            <>
              <Link to="/login" className="login-link">
                Log In
              </Link>

              <Link to="/login" className="signup-button">
                Sign Up
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu */}
        <button
          className="mobile-menu"
          aria-label="Toggle menu"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={25} /> : <Menu size={25} />}
        </button>

      </div>
    </header>
  );
}

export default Navbar;
