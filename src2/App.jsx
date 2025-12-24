import { useState, useEffect } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Cart from "./components/Cart";
import ProductCard from "./components/ProductCard";
import Modal from "./components/Modal";

import { fetchProducts } from "./utils/cartHelpers";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);
  const [tableItems, setTableItems] = useState(() => {
    const stored = localStorage.getItem("tableItems");
    return stored ? JSON.parse(stored) : [];
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [showModal, setShowModal] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);

  // FETCH PRODUCTS
  useEffect(() => {
    fetchProducts(setProducts, setError, setLoading);
  }, []);

  // LOCAL STORAGE
  useEffect(() => {
    localStorage.setItem("tableItems", JSON.stringify(tableItems));
  }, [tableItems]);

  // QUANTITY HANDLERS
  const increaseQuantity = (id) => {
    setTableItems(prev =>
      prev.map(item => (item.id === id ? { ...item, quantity: item.quantity + 1 } : item))
    );
  };

  const decreaseQuantity = (id) => {
    setTableItems(prev =>
      prev
        .map(item => (item.id === id ? { ...item, quantity: item.quantity - 1 } : item))
        .filter(item => item.quantity > 0)
    );
  };

  // ADD ITEM
  const addToTable = (product) => {
    if (tableItems.some(item => item.id === product.id)) {
      toast.warn("Item already added");
      return;
    }
    setTableItems(prev => [...prev, { ...product, quantity: 1 }]);
    toast.success("Item added");
  };

  // DELETE MODAL
  const openDeleteModal = (id) => {
    setItemToDelete(id);
    setShowModal(true);
  };
  const closeModal = () => setShowModal(false);
  const confirmDelete = () => {
    setTableItems(prev => prev.filter(item => item.id !== itemToDelete));
    toast.info("Item removed");
    closeModal();
  };

  // KEYBOARD SUPPORT
  useEffect(() => {
    const handleKey = (e) => {
      if (!showModal) return;
      if (e.key === "Enter") confirmDelete();
      if (e.key === "Escape") closeModal();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [showModal, itemToDelete]);

  // BUY
  const handleBuy = () => {
    if (tableItems.length === 0) {
      toast.warn("Table is empty");
      return;
    }
    setTableItems([]);
    localStorage.removeItem("tableItems");
    toast.success("Purchase completed 🎉");
  };

  if (loading) return <h2>Loading...</h2>;
  if (error) return <h2>{error}</h2>;

  return (
    <>
      <ToastContainer />
      <div className="page-wrapper">
        <Cart
          tableItems={tableItems}
          increaseQuantity={increaseQuantity}
          decreaseQuantity={decreaseQuantity}
          openDeleteModal={openDeleteModal}
          handleBuy={handleBuy}
        />

        <div className="menu-container">
          <h1>Menu</h1>
          <div className="products-grid">
            {products.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                addToTable={addToTable}
                isAdded={tableItems.some(item => item.id === product.id)}
              />
            ))}
          </div>
        </div>
      </div>

      {showModal && (
        <Modal
          confirmDelete={confirmDelete}
          closeModal={closeModal}
        />
      )}
    </>
  );
}

export default App;
