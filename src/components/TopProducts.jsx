import React from "react";

const TopProducts = ({ products }) => {
  return (
    <div style={{ marginTop: "30px" }}>
      <h2>🔥 Top 3 Expensive Products</h2>
      {products.map((p, i) => (
        <p key={i}>
          {i + 1}. {p.name} — <strong>{p.price}</strong>
        </p>
      ))}
    </div>
  );
};

export default TopProducts;
