import React from "react";
import { useSearchParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";

const allProducts = [
  { id: 1, title: "Solar Lantern", price: 12000, category: "electronics" },
  { id: 2, title: "Rwandan Coffee Pack", price: 8000, category: "grocery" },
  { id: 3, title: "Handmade Basket", price: 4500, category: "crafts" },
  { id: 4, title: "Smartphone Charger", price: 15000, category: "electronics" },
];

export default function Products() {
  const [searchParams] = useSearchParams();
  const category = searchParams.get("category");

 
  const filteredProducts = category
    ? allProducts.filter(
        (product) => product.category.toLowerCase() === category.toLowerCase()
      )
    : allProducts;

  function handleAddToCart(product) {
    console.log("Added to cart:", product);
  }

  return (
    <div>
      <h2>Products {category && ` - ${category}`}</h2>
      

      <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
        {filteredProducts.length > 0 ? (
          filteredProducts.map((p) => (
            <ProductCard key={p.id} {...p} onAddToCart={handleAddToCart} />
          ))
        ) : (
          <p>No products found for category: {category}</p>
        )}
      </div>
    </div>
  );
}