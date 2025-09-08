import React from "react";
import "./page.css";

function Settings() {
  return (
    <div className="page-container">
      <h2>⚙️ Settings</h2>
      <p>Update your profile, change password, and manage preferences here.</p>
      <form className="settings-form">
        <label>Name:</label>
        <input type="text" placeholder="Your Name" />
        <label>Email:</label>
        <input type="email" placeholder="Your Email" />
        <label>Password:</label>
        <input type="password" placeholder="New Password" />
        <button type="submit">Save Changes</button>
      </form>
    </div>
  );
}

export default Settings;
