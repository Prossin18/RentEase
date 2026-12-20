
import { Search, Menu } from "lucide-react";

function Navbar() {
  return (
    <header className="navbar">
      <div className="nav-container">
        <a href="/" className="brand">
          <span className="brand-icon">
            <Search size={21} strokeWidth={2.5} />
          </span>
          <span>
            Rent<span className="brand-highlight">Ease</span>
          </span>
        </a>

        <nav className="nav-links">
          <a href="/" className="nav-link active">Home</a>
          <a href="#categories" className="nav-link">Explore</a>
          <a href="#how-it-works" className="nav-link">How It Works</a>
        </nav>

        <div className="nav-actions">
          <a href="/login" className="login-link">Log In</a>
          <a href="/register" className="signup-button">Sign Up</a>
        </div>

        <button className="mobile-menu" aria-label="Open menu">
          <Menu size={25} />
        </button>
      </div>
    </header>
  );
}

export default Navbar;
