import React, { useState } from "react";
import "./common.css";

function ImagePopup() {
  const [showImage, setShowImage] = useState(false);

  return (
    <>
      <button className="btn imgBtn" onClick={() => setShowImage(true)}>
        🎁 Show Image Offer
      </button>

      {showImage && (
        <div className="overlay"> {/* ❌ NO onClick here */}

          <div className="popupCard">
            
            {/* CLOSE ONLY */}
            <span className="close" onClick={() => setShowImage(false)}>
              &times;
            </span>

            <h2 className="title">🔥 Special Offer 🔥</h2>

            <img
              src="https://images.unsplash.com/photo-1607083206968-13611e3d76db"
              alt="offer"
              className="img"
            />

            <p className="desc">Flat 30% OFF on all products!</p>

            <button className="shop">Shop Now</button>
          </div>
        </div>
      )}
    </>
  );
}

export default ImagePopup;