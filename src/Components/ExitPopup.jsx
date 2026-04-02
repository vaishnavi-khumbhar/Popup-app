// User cursor वर (tab close / back / दुसरीकडे जाणार)
//  तेव्हा popup येतो → last chance offer 
//  E-commerce मध्ये खूप powerful आहे


import React, { useEffect, useState } from "react";
import "./exit.css";

function ExitPopup() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const handleMouseLeave = (e) => {
      // mouse top ला गेला (browser bar जवळ)
      if (e.clientY <= 0) {
        setShow(true);
      }
    };

    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <>
      {show && (
        <div className="exitOverlay">
          <div className="exitBox">
            
            <span className="closeBtn" onClick={() => setShow(false)}>
              &times;
            </span>
              
              <h6>Exit popup</h6>
            <h2>😲 Wait! Don’t Leave</h2>

            <p>Get extra 20% discount before you go!</p>

            <button className="grabBtn">Grab Offer</button>
          </div>
        </div>
      )}
    </>
  );
}

export default ExitPopup;