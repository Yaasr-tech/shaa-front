import React, { useState } from "react";

function ManagerDashboard() {
  // Mfano wa data ya customers
  const [customers] = useState([
    {
      id: 1,
      name: "Peter",
      orders: [
        { name: "Pizza", price: 12000 },
        { name: "Juice", price: 6000 },
      ],
      time: "12:30 PM",
    },
    {
      id: 2,
      name: "Mary",
      orders: [{ name: "Coffee", price: 4000 }],
      time: "1:15 PM",
    },
  ]);

  return (
    <div>
      <h2>Manager Dashboard</h2>
      <h3>Today's Customers & Orders</h3>
      <ul>
        {customers.map((cust) => {
          const total = cust.orders.reduce(
            (sum, item) => sum + item.price,
            0
          );
          return (
            <li key={cust.id}>
              <strong>{cust.name}</strong> ({cust.time})
              <ul>
                {cust.orders.map((o, idx) => (
                  <li key={idx}>
                    {o.name} - {o.price} Tsh
                  </li>
                ))}
              </ul>
              <p>Total Payment: {total} Tsh</p>
            </li>
          );
        })}
      </ul>

      <h3>Control Menu</h3>
      <p>Manager can add or remove items for today's menu (future feature)</p>
    </div>
  );
}

export default ManagerDashboard;
