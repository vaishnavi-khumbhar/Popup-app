import React, { useState, useEffect } from 'react';
import './offer.css';

function OfferPopup() {

  const [show, setShow] = useState(false);
  const [time, setTime] = useState(30);

  // Timer
  useEffect(() => {
    if (show && time > 0) {
      let timer = setTimeout(() => {
        setTime(time - 1);
      }, 1000);

      return () => clearTimeout(timer);
    }
  }, [show, time]);

  return (
    <>
      {/* BUTTON INSIDE COMPONENT */}
      <button className='button' onClick={() => setShow(true)}>
        Show Offer
      </button>

      {show && (
        <div className="offerOverlay">

          <div className="offerBox">

            {/* CLOSE BUTTON */}
            <span className="closeBtn" onClick={() => setShow(false)}>
              &times;
            </span>

            <h2>🎉 Special Offer 🎉</h2>

            <p>Get <b>30% OFF</b> on all products!</p>

            <div className="couponBox">SAVE30</div>

            <p className="timer">
              Hurry! Offer ends in: {time}s
            </p>

            <button className="shopBtn">Shop Now</button>

          </div>

        </div>
      )}
    </>
  );
}

export default OfferPopup;