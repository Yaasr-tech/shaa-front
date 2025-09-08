import React from "react";
import "./Home.css";

function Home() {
  return (
    <div className="home">
      <header className="hero">
        <h1>Welcome to Smart Community Engagement Platform</h1>
        <p>Connecting people, sharing resources, and building a stronger community together.</p>
        <button className="cta-btn">Get Started</button>
      </header>

      <section className="features">
        <div className="feature-card">
          <h2>📢 Announcements</h2>
          <p>Stay updated with the latest news and events in your community.</p>
        </div>
        <div className="feature-card">
          <h2>🤝 Collaboration</h2>
          <p>Work together on projects and initiatives that make a difference.</p>
        </div>
        <div className="feature-card">
          <h2>📊 Insights</h2>
          <p>Track community growth and participation with real-time insights.</p>
        </div>
      </section>
    </div>
  );
}

export default Home;
