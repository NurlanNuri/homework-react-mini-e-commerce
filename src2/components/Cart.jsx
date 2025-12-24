import React from "react";

function Cart({ tableItems, increaseQuantity, decreaseQuantity, openDeleteModal, handleBuy }) {
  const totalPrice = tableItems
    .reduce((sum, item) => sum + item.price * item.quantity, 0)
    .toFixed(2);

  return (
    <div className="cart-section">
      <h1>Product Table</h1>
      {tableItems.length === 0 ? (
        <p></p>
      ) : (
        <>
          <table className="table-container">
            <thead>
              <tr>
                <th>Image</th>
                <th>Name</th>
                <th>Brand</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Rating</th>
                <th>Sum</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {tableItems.map(item => (
                <tr key={item.id}>
                  <td><img src={item.thumbnail} alt={item.title} /></td>
                  <td>{item.title}</td>
                  <td>{item.brand}</td>
                  <td>${item.price.toFixed(2)}</td>
                  <td>
                    <button onClick={() => decreaseQuantity(item.id)}>−</button>
                    <span className="quantity-value">{item.quantity}</span>
                    <button onClick={() => increaseQuantity(item.id)}>+</button>
                  </td>
                  <td>{item.rating}</td>
                  <td>${(item.price * item.quantity).toFixed(2)}</td>
                  <td>
                    <button onClick={() => openDeleteModal(item.id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="cart-summary">
            <h3>Total: ${totalPrice}</h3>
            <button className="buy-btn" onClick={handleBuy}>Buy</button>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;
