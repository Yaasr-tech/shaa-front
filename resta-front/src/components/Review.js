import React from "react";

function Review({ item }) {
  return (
    <div className="review-card">
      <h4>{item}</h4>
      <p>⭐ ⭐ ⭐ ⭐ ☆</p>
      <button>Order</button>
    </div>
  );
}

export default Review;
