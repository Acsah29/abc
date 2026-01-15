import React from "react";
import PropTypes from "prop-types";
import { Link } from "react-router-dom";

/**
 * Simple product card used in product listings.
 * Props:
 *  - id: product id (used for product link)
 *  - title: product title/name
 *  - price: product price (number or string)
 *  - image: optional image URL
 *  - onAddToCart: optional callback when "Add to Cart" clicked
 */

export default function ProductCard({ id, title, price, image, onAddToCart }) {
  return (
    <div style={cardStyle}>
      <Link to={`/products/${id}`} style={{ textDecoration: "none", color: "inherit" }}>
        <div style={{ height: 140, display: "flex", alignItems: "center", justifyContent: "center" }}>
          {image ? (
            <img src={image} alt={title} style={{ maxHeight: "100%", maxWidth: "100%", objectFit: "contain" }} />
          ) : (
            <div style={placeholderStyle}>{title.charAt(0).toUpperCase()}</div>
          )}
        </div>

        <div style={{ padding: "0.5rem 0" }}>
          <h3 style={{ margin: "0 0 0.25rem 0", fontSize: "1rem" }}>{title}</h3>
          <div style={{ fontWeight: "600" }}>{typeof price === "number" ? `RWF ${price.toLocaleString()}` : price}</div>
        </div>
      </Link>

      <div style={{ display: "flex", gap: "0.5rem", marginTop: "0.5rem" }}>
        <Link to={`/products/${id}`} style={detailsButtonStyle}>
          Details
        </Link>

        <button
          onClick={() => onAddToCart && onAddToCart({ id, title, price })}
          style={addButtonStyle}
          aria-label={`Add ${title} to cart`}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}

ProductCard.propTypes = {
  id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  title: PropTypes.string.isRequired,
  price: PropTypes.oneOfType([PropTypes.number, PropTypes.string]).isRequired,
  image: PropTypes.string,
  onAddToCart: PropTypes.func,
};

ProductCard.defaultProps = {
  image: null,
  onAddToCart: null,
};

/* --- Simple inline styles (replace with CSS or Tailwind in real app) --- */
const cardStyle = {
  width: 220,
  border: "1px solid #e0e0e0",
  borderRadius: 8,
  padding: 12,
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",
  background: "#fff",
  boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
};

const placeholderStyle = {
  width: 100,
  height: 100,
  borderRadius: 8,
  background: "#f5f5f5",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  color: "#777",
  fontSize: 28,
  fontWeight: 700,
};

const detailsButtonStyle = {
  padding: "6px 10px",
  borderRadius: 6,
  border: "1px solid #ccc",
  textDecoration: "none",
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: 14,
};

const addButtonStyle = {
  padding: "6px 10px",
  borderRadius: 6,
  background: "#1976d2",
  color: "#fff",
  border: "none",
  cursor: "pointer",
  fontSize: 14,
};