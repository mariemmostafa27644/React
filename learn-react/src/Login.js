import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import loginIllustration from "./assets/login-illustration.jpeg";

export default function Login({ goToRegister, goToHome, goToForgotPassword }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (
      storedUser &&
      storedUser.email === email &&
      storedUser.password === password
    ) {
      localStorage.setItem("currentUser", JSON.stringify(storedUser));
      goToHome(); 
    } else {
      setError("Invalid email or password");
    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center vh-100 position-relative overflow-hidden"
      style={{
        background: "linear-gradient(-45deg, #a8e6cf, #c8e6c9, #8d6e63, #d7ccc8)",
        backgroundSize: "400% 400%",
      }}
    >
      <style>{`
        .btn-custom {
          background: linear-gradient(135deg,#16423c, #6a9c89, #b2fab4);
          color: white;
          font-weight: bold;
          border: none;
          transition: all 0.3s ease, transform 0.3s ease;
        }
        .btn-custom:hover {
          transform: scale(1.05);
          box-shadow: 0 0 15px rgba(0,0,0,0.2);
        }
        .card-custom {
          border-left: 5px solid #98ff98;
          border-bottom: 5px solid #a8dadc;
        }
        h2.login-title { color: #283593; }
      `}</style>

      <div
        className="container shadow-lg rounded-4 overflow-hidden bg-white card-custom"
        style={{ maxWidth: "900px", zIndex: 1 }}
      >
        <div className="row g-0">
          <div
            className="col-md-6 d-none d-md-block p-0"
            style={{
              position: "relative",
              overflow: "hidden",
              borderTopRightRadius: "50% 100px",
              borderBottomRightRadius: "50% 100px",
            }}
          >
            <img
              src={loginIllustration}
              alt="Login Illustration"
              className="img-fluid w-100 h-100"
              style={{ objectFit: "cover", height: "100%" }}
            />
          </div>

          <div className="col-md-6 p-5 d-flex flex-column justify-content-center">
            <h2 className="mb-4 fw-bold text-center login-title">Login</h2>

            {error && <div className="alert alert-danger">{error}</div>}

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <input
                  type="email"
                  className="form-control"
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="mb-3">
                <input
                  type="password"
                  className="form-control"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              <div className="d-grid mb-3">
                <button type="submit" className="btn btn-custom">
                  Login
                </button>
              </div>
            </form>

           <div className="d-flex justify-content-between align-items-center">
  <button
    type="button"
    className="btn btn-link text-success small p-0"
    onClick={(e) => {
      e.preventDefault();
      goToForgotPassword(); 
    }}
  >
    Forgot Password?
  </button>

  <button
    type="button"
    className="btn btn-link text-success small p-0"
    onClick={(e) => {
      e.preventDefault();
      goToRegister();
    }}
  >
    New user? Register
  </button>
</div>

          </div>
        </div>
      </div>
    </div>
  );
}
