// User site open करतो → 5 sec नंतर popup auto येतो
//  Best for: Offer, Newsletter, Announcement



import React, { useEffect, useState } from "react";
import "./auto.css";

function AutoPopup() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShow(true);
    }, 5000); // 5 seconds

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {show && (
        <div className="autoOverlay">
          <div className="autoBox">
            
            <span className="closeBtn" onClick={() => setShow(false)}>
              &times;
            </span>


              <h6>Auto popup</h6>
            <h2>🎉 Welcome Offer</h2>
             
            <p>Get 25% OFF on your first order!</p>

            <button className="claimBtn">Claim Now</button>
          </div>
        </div>
      )}
    </>
  );
}

export default AutoPopup;