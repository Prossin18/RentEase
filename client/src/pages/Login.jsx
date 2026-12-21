
import { useState } from "react";
import { Link, useSearchParams, useNavigate } from "react-router-dom";
import {
  Search,
  Mail,
  Lock,
  User,
  ArrowRight,
  ShieldCheck,
  Package,
  Handshake,
} from "lucide-react";

function Login() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const intent = searchParams.get("intent");

  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

const handleSubmit = (e) => {
  e.preventDefault();

  const user = {
    name: isLogin
      ? formData.email.split("@")[0]
      : formData.name,
    email: formData.email,
  };

  localStorage.setItem("renteaseUser", JSON.stringify(user));

  navigate("/");
};

  return (
    <div className="auth-layout">

      <Link to="/" className="auth-brand">
        <span className="brand-icon"><Search size={21} /></span>
        <span>Rent<span className="brand-highlight">Ease</span></span>
      </Link>

      <div className="auth-container">

        <section className="auth-visual">
          <div className="auth-visual-content">
            <span className="auth-tag">SHARE MORE. OWN LESS.</span>

            <h1>
              Everything you need,
              <span> just a rental away.</span>
            </h1>

            <p>
              Discover useful products around you.
              Rent what you need or earn by sharing
              what you own.
            </p>

            <div className="auth-benefits">
              <div>
                <Package size={21} />
                <span>Thousands of useful products</span>
              </div>
              <div>
                <Handshake size={21} />
                <span>Simple renting and lending</span>
              </div>
              <div>
                <ShieldCheck size={21} />
                <span>Community-driven marketplace</span>
              </div>
            </div>
          </div>

          <div className="auth-decoration">
            <div className="auth-circle circle-one"></div>
            <div className="auth-circle circle-two"></div>
            <Package size={100} strokeWidth={1} />
          </div>
        </section>

        <section className="auth-form-section">
          <div className="auth-card">

            <div className="auth-heading">
              <span className="auth-welcome">
                {intent === "lend" ? "WELCOME, FUTURE LENDER" :
                 intent === "rent" ? "WELCOME, FUTURE RENTER" :
                 "WELCOME TO RENTEASE"}
              </span>

              <h2>{isLogin ? "Welcome back!" : "Create account"}</h2>

              <p>
                {isLogin
                  ? "Enter your details to access your account."
                  : "Join RentEase and start sharing today."}
              </p>
            </div>

            <div className="auth-tabs">
              <button
                className={isLogin ? "auth-tab active" : "auth-tab"}
                onClick={() => setIsLogin(true)}
                type="button"
              >
                Login
              </button>

              <button
                className={!isLogin ? "auth-tab active" : "auth-tab"}
                onClick={() => setIsLogin(false)}
                type="button"
              >
                Register
              </button>
            </div>

            <form onSubmit={handleSubmit}>

              {!isLogin && (
                <div className="auth-field">
                  <label>Full Name</label>
                  <div className="auth-input">
                    <User size={18} />
                    <input
                      type="text"
                      name="name"
                      placeholder="Your full name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
              )}

              <div className="auth-field">
                <label>Email Address</label>
                <div className="auth-input">
                  <Mail size={18} />
                  <input
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="auth-field">
                <label>Password</label>
                <div className="auth-input">
                  <Lock size={18} />
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                    minLength={6}
                    required
                  />

                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              <button type="submit" className="auth-submit">
                {isLogin ? "Login to Account" : "Create Account"}
                <ArrowRight size={18} />
              </button>

            </form>

            <div className="auth-divider">
              <span>OR</span>
            </div>

            <p className="auth-switch">
              {isLogin
                ? "New to RentEase?"
                : "Already have an account?"}

              <button
                type="button"
                onClick={() => setIsLogin(!isLogin)}
              >
                {isLogin ? "Create an account" : "Login"}
              </button>
            </p>

          </div>
        </section>

      </div>

      <footer className="auth-footer">
        © 2026 RentEase. Borrow more. Own less.
      </footer>

    </div>
  );
}

export default Login;
