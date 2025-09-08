import React from "react";
import { Link } from "react-router-dom";
 

function AsideMenu() {
  return (
    <aside className="aside-menu">
      <h3>Menu</h3>
      <ul>
        <li>Food</li>
        <li>Hot Drinks</li>
        <li>Refreshments</li>
      </ul>
      <Link to="/customer">Table Reservation</Link>
    </aside>
  );
}

export default AsideMenu;
