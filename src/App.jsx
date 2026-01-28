import logo from "./assets/logo.avif";

function App() {
  return (
    <div className="hero">
      <div className="overlay"></div>

      {/* Main Content */}
      <div className="content">
        {/* Logo */}
        <div className="logo">
          <img src={logo} alt="Royal Chai Logo" />
        </div>
        <h1>Brew the Royal Tradition</h1>

        <p className="description">
          Premium instant chai tea premix inspired by royal Indian households.
          Crafted with warmth, elegance, and timeless taste.
        </p>

        <div className="launching">✨ Launching Soon ✨</div>

        {/* Email Signup */}
        <div className="signup">
          <input type="email" placeholder="Enter your email" />
          <button>Notify Me</button>
        </div>

        {/* Social Icons */}
        <div className="socials">
          <i className="fab fa-instagram"></i>
          <i className="fab fa-facebook-f"></i>
          <i className="fab fa-x-twitter"></i>
        </div>
      </div>

      {/* Steam Animation */}
      <span className="steam steam1"></span>
      <span className="steam steam2"></span>
      <span className="steam steam3"></span>
    </div>
  );
}

export default App;
