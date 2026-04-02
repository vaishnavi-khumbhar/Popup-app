import React, { useState } from "react";
import "./toast.css";

function ToastPopup() {
  const [show, setShow] = useState(false);

  const showToast = () => {
    setShow(true);

    // auto close after 3 sec
    setTimeout(() => {
      setShow(false);
    }, 3000);
  };

  return (
    <>
      <button className="toastBtn" onClick={showToast}>
        Show Toast
      </button>

      {show && (
        <div className="toast">
          ✅ Item added successfully!
        </div>
      )}
    </>
  );
}

export default ToastPopup;