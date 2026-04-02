import React, { useState } from "react";
import "./drag.css";

function DraggablePopup() {
  const [show, setShow] = useState(false);
  const [position, setPosition] = useState({ x: 200, y: 150 });
  const [dragging, setDragging] = useState(false);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const startDrag = (e) => {
    setDragging(true);
    setOffset({
      x: e.clientX - position.x,
      y: e.clientY - position.y,
    });
  };

  const onDrag = (e) => {
    if (!dragging) return;
    setPosition({
      x: e.clientX - offset.x,
      y: e.clientY - offset.y,
    });
  };

  const stopDrag = () => {
    setDragging(false);
  };

  return (
    <>
      <button className="dragBtn" onClick={() => setShow(true)}>
        Open Draggable Popup
      </button>

      {show && (
        <div
          className="dragPopup"
          style={{ top: position.y, left: position.x }}
          onMouseMove={onDrag}
          onMouseUp={stopDrag}
        >
          {/* HEADER (Drag handle) */}
          <div className="dragHeader" onMouseDown={startDrag}>
            Drag Me 😎
            <span className="close" onClick={() => setShow(false)}>×</span>
          </div>

          <div className="dragBody">
            <p>This popup can be moved anywhere!</p>
          </div>
        </div>
      )}
    </>
  );
}

export default DraggablePopup;