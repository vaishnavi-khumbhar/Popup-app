import React, { useState } from "react";
import "./confirm.css";

function ConfirmPopup() {
  const [show, setShow] = useState(false);

  const handleDelete = () => {
    alert("Item Deleted ✅"); // backend logic इथे टाक
    setShow(false);
  };

  return (
    <>
      <button className="deleteBtn" onClick={() => setShow(true)}>
        🗑 Delete Item
      </button>

      {show && (
        <div className="confirmOverlay">
          <div className="confirmBox">

            <h3>⚠️ Are you sure?</h3>
            <p>This action cannot be undone!</p>

            <div className="actions">
              <button className="cancel" onClick={() => setShow(false)}>
                Cancel
              </button>

              <button className="confirm" onClick={handleDelete}>
                Yes, Delete
              </button>
            </div>

          </div>
        </div>
      )}
    </>
  );
}

export default ConfirmPopup;