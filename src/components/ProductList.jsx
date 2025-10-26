import React from "react";

const ProductList = ({ title, products }) => {
  return (
    <div style={{ marginTop: "30px" }}>
      <h2>{title}</h2>
      <ul>
        {products.map((p, i) => (
          <li key={i}>
            {p.name} — <strong>{p.price}</strong>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ProductList;
