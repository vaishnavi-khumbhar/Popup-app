import React, { useState } from "react";
import "./whatsapp.css";

function WhatsappPopup() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* FLOATING BUTTON */}
      <div className="waBtn" onClick={() => setOpen(!open)}>
        💬
      </div>

      {/* CHAT BOX */}
      {open && (
        <div className="chatBox">

          <div className="chatHeader">
            <h4>Chat with us</h4>
            <span onClick={() => setOpen(false)}>×</span>
          </div>

          <div className="chatBody">
            <p>👋 Hello! How can we help you?</p>
          </div>

          <div className="chatFooter">
            <a
              href="https://wa.me/919999999999"
              target="_blank"
              rel="noreferrer"
              className="waLink"
            >
              Open WhatsApp
            </a>
          </div>

        </div>
      )}
    </>
  );
}

export default WhatsappPopup;