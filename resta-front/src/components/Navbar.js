import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="logo">ReserveMyTable</h2>
      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About us</Link></li>
        <li><Link to="/services">Services</Link></li>
        <li><Link to="/contact">Contacts</Link></li>
      </ul>
      <input type="text" placeholder="Search menu..." className="search-bar"/>
    </nav>
  );
}

export default Navbar;
