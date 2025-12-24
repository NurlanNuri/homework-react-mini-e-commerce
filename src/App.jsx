import { useState, useEffect } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./App.css";

function App() {
  const [datas, setDatas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [showModal, setShowModal] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);

  const [tableItems, setTableItems] = useState(() => {
    const stored = localStorage.getItem("tableItems");
    return stored ? JSON.parse(stored) : [];
  });

  /* LOCAL STORAGE */
  useEffect(() => {
    localStorage.setItem("tableItems", JSON.stringify(tableItems));
  }, [tableItems]);

  /* FETCH PRODUCTS */
  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch("https://dummyjson.com/products");
        if (!res.ok) throw new Error("Failed to fetch products");
        const data = await res.json();
        setDatas(data.products);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  /* ADD */
  function addToTable(product) {
    if (tableItems.some((item) => item.id === product.id)) {
      toast.warn("Item already added");
      return;
    }
    setTableItems((prev) => [...prev, { ...product, quantity: 1 }]);
    toast.success("Item added");
  }

  /* QUANTITY */
  function increaseQuantity(id) {
    setTableItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  }

  function decreaseQuantity(id) {
    setTableItems((prev) =>
      prev
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  /* DELETE MODAL */
  function openDeleteModal(id) {
    setItemToDelete(id);
    setShowModal(true);
  }

  function closeModal() {
    setItemToDelete(null);
    setShowModal(false);
  }

  function confirmDelete() {
    setTableItems((prev) =>
      prev.filter((item) => item.id !== itemToDelete)
    );
    toast.info("Item removed");
    closeModal();
  }

  /* KEYBOARD */
  useEffect(() => {
    function handleKey(e) {
      if (!showModal) return;
      if (e.key === "Enter") confirmDelete();
      if (e.key === "Escape") closeModal();
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [showModal, itemToDelete]);

  /* TOTAL */
  const totalPrice = tableItems
    .reduce((sum, item) => sum + item.price * item.quantity, 0)
    .toFixed(2);

  /* BUY */
  function handleBuy() {
    if (tableItems.length === 0) {
      toast.warn("Table is empty");
      return;
    }
    setTableItems([]);
    localStorage.removeItem("tableItems");
    toast.success("Purchase completed 🎉");
  }

  if (loading) return <h2>Loading...</h2>;
  if (error) return <h2>{error}</h2>;

  return (
    <>
      <ToastContainer />

      <div className="page-wrapper">
        {/* CART */}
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
                  {tableItems.map((item) => (
                    <tr key={item.id}>
                      <td>
                        <img
                          src={item.thumbnail}
                          alt={item.title}
                        />
                      </td>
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
                        <button onClick={() => openDeleteModal(item.id)}>
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div className="cart-summary">
                <h3>Total: ${totalPrice}</h3>
                <button className="buy-btn" onClick={handleBuy}>
                  Buy
                </button>
              </div>
            </>
          )}
        </div>

        {/* MENU */}
        <div className="menu-container">
          <h1>Menu</h1>
          <div className="products-grid">
            {datas.map((product) => {
              const isAdded = tableItems.some(
                (item) => item.id === product.id
              );

              return (
                <div className="product-card" key={product.id}>
                  <img src={product.thumbnail} alt={product.title} />
                  <h3>{product.title}</h3>
                  <p>Price: ${product.price.toFixed(2)}</p>
                  <p>Rating: {product.rating}</p>
                  <p>Brand: {product.brand}</p>
                  <button
                    onClick={() => addToTable(product)}
                    disabled={isAdded}
                  >
                    {isAdded ? "Added" : "Add to table"}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* MODAL */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>Confirm deletion</h3>
            <p>Are you sure you want to delete this item?</p>
            <div className="modal-actions">
              <button onClick={confirmDelete}>Yes (Enter)</button>
              <button onClick={closeModal}>Cancel (Esc)</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default App;
