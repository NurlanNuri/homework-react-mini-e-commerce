import React from "react";

function ProductCard({ product, addToTable, isAdded }) {
  return (
    <div className="product-card">
      <img src={product.thumbnail} alt={product.title} />
      <h3>{product.title}</h3>
      <p>Price: ${product.price.toFixed(2)}</p>
      <p>Rating: {product.rating}</p>
      <p>Brand: {product.brand}</p>
      <button onClick={() => addToTable(product)} disabled={isAdded}>
        {isAdded ? "Added" : "Add to table"}
      </button>
    </div>
  );
}

export default ProductCard;
