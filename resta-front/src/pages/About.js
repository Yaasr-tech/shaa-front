import React from "react";
import "./About.css";

function About() {
  return (
    <div className="about-container">
      <h2>About Us</h2>
      <p>
        Welcome to <strong>ReserveMyTable</strong>, your smart solution for 
        reserving tables and ordering meals with ease. 
        We are dedicated to making dining experiences more enjoyable and 
        stress-free for both our customers and restaurant managers.
      </p>

      <div className="about-section">
        <h3>Our Mission</h3>
        <p>
          To connect food lovers with their favorite restaurants through a 
          seamless online reservation and ordering platform. We aim to bring 
          convenience, comfort, and efficiency to every dining experience.
        </p>
      </div>

      <div className="about-section">
        <h3>What We Offer</h3>
        <ul>
          <li>📌 Easy table reservations (indoor & outdoor)</li>
          <li>🍽️ Daily menu updates with customer reviews</li>
          <li>📊 Manager dashboard for monitoring orders & payments</li>
          <li>💬 Interactive chatbot for customer support</li>
        </ul>
      </div>

      <div className="about-section">
        <h3>Why Choose Us?</h3>
        <p>
          With our modern system, you can explore menus, reserve tables in 
          real-time, and enjoy a personalized dining experience. 
          Managers can efficiently control menus, track customer payments, 
          and analyze daily orders.
        </p>
      </div>
    </div>
  );
}

export default About;
