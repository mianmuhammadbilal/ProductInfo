import React from "react";
import ProductList from "./components/ProductList";
import TopProducts from "./components/TopProducts";
import LabeledProducts from "./components/LabeledProducts";
import PriceIncreaseList from "./components/PriceIncreaseList";

const App = () => {
  const products = [
    { name: "Laptop", price: 80000 },
    { name: "Mobile", price: 50000 },
    { name: "AirPods", price: 15000 },
    { name: "TV", price: 65000 },
    { name: "AC", price: 45000 },
    { name: "Apple Watch", price: 75000 },
  ];

  // 1) Low → High
  const sortedLowHigh = [...products].sort((a, b) => a.price - b.price);

  // 2) Price > 45000, High → Low
  const filteredHigh = [...products]
    .filter(p => p.price > 45000)
    .sort((a, b) => b.price - a.price);

  // 3) 10% Increase
  const increasedPrices = products.map(p => ({
    ...p,
    price: p.price * 1.1,
  }));

  // 4) Name starts with 'A'
  const startsWithA = products.filter(p =>
    p.name.toLowerCase().startsWith("a")
  );

  // 5) Top 3 expensive
  const top3Expensive = [...products]
    .sort((a, b) => b.price - a.price)
    .slice(0, 3);

  // 6) Label Above/Below Average
  const avg =
    products.reduce((sum, p) => sum + p.price, 0) / products.length;

  const labeledProducts = products.map(p => ({
    ...p,
    label: p.price >= avg ? "Above Average" : "Below Average",
  }));

  return (
    <div style={{ fontFamily: "sans-serif", padding: "30px" }}>
      <h1 style={{ textAlign: "center" }}>🛒 Product Dashboard</h1>

      <ProductList
        title="All Products (Low → High)"
        products={sortedLowHigh}
      />

      <ProductList
        title="Products > 45000 (High → Low)"
        products={filteredHigh}
      />

      <PriceIncreaseList products={increasedPrices} />

      <ProductList
        title="Names starting with 'A'"
        products={startsWithA}
      />

      <TopProducts products={top3Expensive} />

      <LabeledProducts products={labeledProducts} avg={avg} />
    </div>
  );
};

export default App;

