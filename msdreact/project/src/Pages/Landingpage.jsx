import React from "react";

export default function LandingPage({ goTo }) {
  return (
    <div>
      {/* Navbar */}
      <header className="navbar">
        <h1 className="logo">LearnHub</h1>
        <nav>
          <a href="#features">Features</a>
          <a href="#courses">Courses</a>
          <a href="#contact">Contact</a>
        </nav>
        {/* 👇 Wire up the button */}
        <button className="btn login-btn" onClick={() => goTo("login")}>
          Login
        </button>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-text">
          <h2>Learn Anytime, Anywhere 🚀</h2>
          <p>
            Join thousands of learners and unlock your potential with
            top-notch online courses designed for your growth.
          </p>
          <div className="hero-buttons">
            <button className="btn primary" onClick={() => goTo("register")}>
              Get Started
            </button>
            <button className="btn secondary">Browse Courses</button>
          </div>
        </div>
        <div className="hero-img">
          <img
            src="https://cdn-icons-png.flaticon.com/512/3135/3135755.png"
            alt="Learning illustration"
          />
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="features">
        <h3>Why Choose LearnHub?</h3>
        <div className="feature-grid">
          <div className="feature-card">
            <h4>📚 Wide Range of Courses</h4>
            <p>From coding to design, explore courses tailored to your career goals.</p>
          </div>
          <div className="feature-card">
            <h4>🎓 Expert Instructors</h4>
            <p>Learn from industry experts with real-world experience.</p>
          </div>
          <div className="feature-card">
            <h4>🌍 Learn Anywhere</h4>
            <p>Access content anytime on mobile, tablet, or desktop.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact">
        <p>© 2025 LearnHub. All rights reserved.</p>
        <p>Contact: support@learnhub.com</p>
      </footer>
    </div>
  );
}
