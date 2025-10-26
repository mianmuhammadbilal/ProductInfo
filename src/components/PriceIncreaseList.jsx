import React from "react";

const PriceIncreaseList = ({ products }) => {
  return (
    <div style={{ marginTop: "30px" }}>
      <h2>💰 Prices After 10% Increase</h2>
      {products.map((p, i) => (
        <p key={i}>
          {p.name}: {p.price.toFixed(0)}
        </p>
      ))}
    </div>
  );
};

export default PriceIncreaseList;
