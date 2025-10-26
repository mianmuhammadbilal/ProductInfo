import React from "react";

const LabeledProducts = ({ products, avg }) => {
  return (
    <div style={{ marginTop: "30px" }}>
      <h2>📊 Products with Label (Avg: {avg.toFixed(0)})</h2>
      {products.map((p, i) => (
        <p
          key={i}
          style={{
            color: p.label === "Above Average" ? "green" : "red",
          }}
        >
          {p.name}: {p.price} — <strong>{p.label}</strong>
        </p>
      ))}
    </div>
  );
};

export default LabeledProducts;
