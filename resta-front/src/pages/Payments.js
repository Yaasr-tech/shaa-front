import React from "react";
import "./page.css";

function Payments() {
  const payments = [
    { id: 1, method: "Card", amount: 12000, date: "2025-09-08" },
    { id: 2, method: "Cash", amount: 4000, date: "2025-09-07" },
  ];

  return (
    <div className="page-container">
      <h2>💳 Payments</h2>
      <table>
        <thead>
          <tr>
            <th>Method</th>
            <th>Amount (Tsh)</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {payments.map((p) => (
            <tr key={p.id}>
              <td>{p.method}</td>
              <td>{p.amount}</td>
              <td>{p.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Payments;
