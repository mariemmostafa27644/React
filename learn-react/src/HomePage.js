import React from "react";

export default function HomePage({ goToLogin }) {
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  return (
    <div
      className="d-flex justify-content-center align-items-center vh-100"
      style={{
        background: "linear-gradient(-45deg, #a8e6cf, #c8e6c9, #8d6e63, #d7ccc8)",
        backgroundSize: "400% 400%",
      }}
    >
      <div className="container text-center bg-white p-5 rounded-4 shadow-lg">
        <h2 className="fw-bold mb-3">
          Welcome, {currentUser?.fullName || "Guest"}!
        </h2>
        <p className="mb-4">Your role: {currentUser?.role || "N/A"}</p>

        <div className="d-flex gap-3 justify-content-center">
          <button
            className="btn btn-danger"
            onClick={() => {
              localStorage.removeItem("currentUser"); 
              goToLogin();
            }}
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}
