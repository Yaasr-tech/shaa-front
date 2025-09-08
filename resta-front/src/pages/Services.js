import React from "react";
import "./Services.css";

function Services() {
  return (
    <div className="services-container">
      <h2>Our Services</h2>
      <p>
        At <strong>ReserveMyTable</strong>, we provide a variety of services 
        to make your dining experience smooth and enjoyable.
      </p>

      <div className="service-card">
        <h3>🍽️ Online Ordering</h3>
        <p>
          Browse our daily menu, choose your favorite meals, and place your 
          order directly from your device.
        </p>
      </div>

      <div className="service-card">
        <h3>📌 Table Reservations</h3>
        <p>
          Reserve indoor or outdoor tables in real-time with availability 
          status for up to 12 tables in the restaurant.
        </p>
      </div>

      <div className="service-card">
        <h3>📊 Manager Dashboard</h3>
        <p>
          Restaurant managers can monitor customer orders, payments, and 
          control the daily menu with ease.
        </p>
      </div>
    </div>
  );
}

export default Services;
