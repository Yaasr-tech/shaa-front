import React from "react";
import "./Dashboard.css";

function CustomerDashboard() {
  return (
    <div className="dashboard">
      {/* Sidebar */}
      <aside className="sidebar">
        <h2>My Dashboard</h2>
        <ul>
          <li>🏠 Home</li>
          <li>📦 My Orders</li>
          <li>💳 Payments</li>
          <li>⚙️ Settings</li>
          <li>🚪 Logout</li>
        </ul>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <header className="dashboard-header">
          <h1>Welcome, Customer!</h1>
          <p>Here’s a quick overview of your activities.</p>
        </header>

        {/* Cards Section */}
        <section className="cards">
          <div className="card">
            <h3>📦 Orders</h3>
            <p>You have <strong>5 active orders</strong>.</p>
          </div>
          <div className="card">
            <h3>💳 Payments</h3>
            <p>Your last payment was <strong>$120</strong>.</p>
          </div>
          <div className="card">
            <h3>📩 Messages</h3>
            <p>You have <strong>3 new messages</strong>.</p>
          </div>
        </section>
      </main>
    </div>
  );
}

export default CustomerDashboard;
