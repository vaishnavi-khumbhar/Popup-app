import React, { useState } from "react";
import "./login.css";

function LoginPopup() {
  const [show, setShow] = useState(false);
  const [isLogin, setIsLogin] = useState(true);

  return (
    <>
      <button className="loginBtn" onClick={() => setShow(true)}>
        Login / Signup
      </button>

      {show && (
        <div className="loginOverlay">
          <div className="loginBox">

            {/* CLOSE */}
            <span className="closeBtn" onClick={() => setShow(false)}>
              &times;
            </span>

            <h2>{isLogin ? "Login" : "Signup"}</h2>

            <form>
              {!isLogin && (
                <input type="text" placeholder="Full Name" />
              )}

              <input type="email" placeholder="Email" />
              <input type="password" placeholder="Password" />

              <button type="submit" className="submitBtn">
                {isLogin ? "Login" : "Signup"}
              </button>
            </form>

            {/* SWITCH */}
            <p className="switchText">
              {isLogin ? "Don't have account?" : "Already have account?"}
              <span onClick={() => setIsLogin(!isLogin)}>
                {isLogin ? " Signup" : " Login"}
              </span>
            </p>

          </div>
        </div>
      )}
    </>
  );
}

export default LoginPopup;