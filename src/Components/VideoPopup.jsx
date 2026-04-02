import React, { useState } from "react";
import "./common.css";

function VideoPopup() {
  const [showVideo, setShowVideo] = useState(false);

  return (
    <>
      <button className="btn videoBtn" onClick={() => setShowVideo(true)}>
        ▶️ Watch Promo Video
      </button>

      {showVideo && (
        <div className="overlay"> {/* ❌ NO onClick here */}

          <div className="popupCard">
            
            {/* CLOSE ONLY */}
            <span className="close" onClick={() => setShowVideo(false)}>
              &times;
            </span>

            <h2 className="title">🎬 Promo Video</h2>

            <video className="video" controls autoPlay muted>
              <source
                src="https://www.w3schools.com/html/mov_bbb.mp4"
                type="video/mp4"
              />
            </video>

            <p className="desc">Watch our latest promo!</p>
          </div>
        </div>
      )}
    </>
  );
}

export default VideoPopup;