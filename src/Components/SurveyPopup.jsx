import React, { useState } from "react";
import "./survey.css";

function SurveyPopup() {
  const [show, setShow] = useState(false);
  const [rating, setRating] = useState(null);

  return (
    <>
      <button className="surveyBtn" onClick={() => setShow(true)}>
        Give Feedback
      </button>

      {show && (
        <div className="surveyOverlay">
          <div className="surveyBox">

            <span className="closeBtn" onClick={() => setShow(false)}>
              &times;
            </span>

            <h3>⭐ Rate Your Experience</h3>

            {/* RATING */}
            <div className="stars">
              {[1,2,3,4,5].map((num) => (
                <span
                  key={num}
                  className={rating >= num ? "active" : ""}
                  onClick={() => setRating(num)}
                >
                  ★
                </span>
              ))}
            </div>

            <textarea placeholder="Write your feedback..." />

            <button className="submitBtn">
              Submit
            </button>

          </div>
        </div>
      )}
    </>
  );
}

export default SurveyPopup;