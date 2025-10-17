import React, { useState } from "react";
import "./App.css";

function App() {
  const products = [
    { name: "Pen", price: 10, category: "Stationery" },
    { name: "Notebook", price: 50, category: "Stationery" },
    { name: "Bag", price: 800, category: "Bags" },
    { name: "Laptop", price: 50000, category: "Electronics" },
  ];

  const [category, setCategory] = useState("All");

  function handleChange(event) {
    setCategory(event.target.value);
  }

  const filteredProducts =
    category === "All"
      ? products
      : products.filter((item) => item.category === category);

  return (
    <div className="app">
      <div className="container">
        <header className="header">
          <h1 className="title">Product List</h1>
          <p className="subtitle">Browse items by category</p>
        </header>

        <div className="controls">
          <label htmlFor="category" className="label">
            Category
          </label>
          <select
            id="category"
            value={category}
            onChange={handleChange}
            className="select"
          >
            <option value="All">All</option>
            <option value="Stationery">Stationery</option>
            <option value="Bags">Bags</option>
            <option value="Electronics">Electronics</option>
          </select>
        </div>

        <ul className="product-list">
          {filteredProducts.map((item, index) => (
            <li key={index} className="product-card">
              <div className="product-info">
                <h3 className="product-name">{item.name}</h3>
                <p className="product-category">{item.category}</p>
              </div>
              <div className="product-price">₹{item.price}</div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;