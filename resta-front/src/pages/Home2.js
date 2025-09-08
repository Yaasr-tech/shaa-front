import React from "react";
import "./page.css";

function Home() {
  return (
    <div className="page-container">
      <h2>🏠 Home</h2>
      <p>Welcome to your dashboard! Explore your orders, payments, and settings.</p>

      <div className="home-cards">
        <div className="home-card">
          <h3>🍽️ Today's Menu</h3>
          <p>Check out what’s available today and place your order.</p>
        </div>
        <div className="home-card">
          <h3>📊 Order Stats</h3>
          <p>Track your order history and payment summaries.</p>
        </div>
        <div className="home-card">
          <h3>💬 Support</h3>
          <p>Need help? Contact our support team or use the chatbot.</p>
        </div>
      </div>
    </div>
  );
}

export default Home;
