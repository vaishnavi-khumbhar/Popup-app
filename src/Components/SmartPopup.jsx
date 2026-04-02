import React, { useEffect, useState } from "react";
import "./smart.css";

function SmartPopup() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const height =
        document.documentElement.scrollHeight - window.innerHeight;

      const scrollPercent = (scrollTop / height) * 100;

      // 50% scroll झाल्यावर popup
      if (scrollPercent > 50) {
        setShow(true);
        window.removeEventListener("scroll", handleScroll);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {show && (
        <div className="smartOverlay">
          <div className="smartBox">

            <span className="closeBtn" onClick={() => setShow(false)}>
              &times;
            </span>

            <h2>🎯 Wait! Special Offer</h2>

            <p>You’ve reached halfway! Get 20% OFF now 🔥</p>

            <button className="grabBtn">Claim Offer</button>

          </div>
        </div>
      )}
    </>
  );
}

export default SmartPopup;