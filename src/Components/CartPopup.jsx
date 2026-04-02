import React, { useState } from "react";
import "./cart.css";

function CartPopup() {
  const [show, setShow] = useState(false);

  const handleAddToCart = () => {
    setShow(true);

    // auto close after 3 sec
    setTimeout(() => {
      setShow(false);
    }, 3000);
  };

  return (
    <>
      {/* PRODUCT BUTTON */}
      <button className="addBtn" onClick={handleAddToCart}>
        🛒 Add to Cart
      </button>

      {/* POPUP */}
      {show && (
        <div className="cartPopup">
          
          <div className="cartContent">
            <span className="check">✔</span>

            <div>
              <h4>Item added to cart</h4>
              <p>Your product is ready!</p>
            </div>
          </div>

          <div className="cartActions">
            <button className="viewCart">View Cart</button>
            <button className="checkout">Checkout</button>
          </div>

        </div>
      )}
    </>
  );
}

export default CartPopup;