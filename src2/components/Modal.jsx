import React from "react";

function Modal({ confirmDelete, closeModal }) {
  return (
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
  );
}

export default Modal;
