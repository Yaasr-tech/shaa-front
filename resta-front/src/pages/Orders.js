import React from "react";
import "./page.css";

function Orders() {
  const orders = [
    { id: 1, item: "Pizza", price: 12000, status: "Delivered" },
    { id: 2, item: "Coffee", price: 4000, status: "Preparing" },
    { id: 3, item: "Juice", price: 6000, status: "Delivered" },
  ];

  return (
    <div className="page-container">
      <h2>📦 My Orders</h2>
      <table>
        <thead>
          <tr>
            <th>Item</th>
            <th>Price (Tsh)</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((o) => (
            <tr key={o.id}>
              <td>{o.item}</td>
              <td>{o.price}</td>
              <td>{o.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Orders;
