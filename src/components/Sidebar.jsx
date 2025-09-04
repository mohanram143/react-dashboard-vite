import React from "react";

const Sidebar = () => {
  return (
    <div className="sidebar">
      <h2 className="logo">My Dashboard</h2>
      <ul>
        <li>🏠 Home</li>
        <li>📊 Analytics</li>
        <li>🛒 Orders</li>
        <li>👤 Profile</li>
        <li>⚙️ Settings</li>
      </ul>
    </div>
  );
};

export default Sidebar;
