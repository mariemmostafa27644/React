import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import loginIllustration from "./assets/login-illustration.jpeg";

export default function RegisterPage({ goToLogin, goToHome }) {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "citizen",
    phone: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.fullName || !form.email || !form.password) {
      setError("All required fields must be filled");
      return;
    }
    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    const existing = JSON.parse(localStorage.getItem("user"));
    if (existing && existing.email === form.email) {
      setError("Email already exists");
      return;
    }

    localStorage.setItem("user", JSON.stringify(form));
    setSuccess("Account created successfully!");
    setTimeout(() => {
      goToLogin();
    }, 1000);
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
        h2.register-title { color: #283593; }
        p { color: #55aa55; }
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
              alt="Register Illustration"
              className="img-fluid w-100 h-100"
              style={{ objectFit: "cover", height: "100%" }}
            />
          </div>

          <div className="col-md-6 p-5 d-flex flex-column justify-content-center">
            <h2 className="mb-4 fw-bold text-center register-title">Register</h2>

            {error && <div className="alert alert-danger">{error}</div>}
            {success && <div className="alert alert-success">{success}</div>}

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Full Name</label>
                <input
                  name="fullName"
                  className="form-control"
                  placeholder="Enter your name"
                  value={form.fullName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  name="email"
                  className="form-control"
                  placeholder="Enter your email"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Password</label>
                <input
                  type="password"
                  name="password"
                  className="form-control"
                  placeholder="Enter password"
                  value={form.password}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Confirm Password</label>
                <input
                  type="password"
                  name="confirmPassword"
                  className="form-control"
                  placeholder="Repeat password"
                  value={form.confirmPassword}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Role</label>
                <select
                  name="role"
                  className="form-select"
                  value={form.role}
                  onChange={handleChange}
                >
                  <option value="citizen">Citizen</option>
                  <option value="authority">Authority</option>
                  <option value="company">Company</option>
                  <option value="admin">Admin</option>
                </select>
              </div>

              <div className="d-grid mb-3">
                <button type="submit" className="btn btn-custom">
                  Register
                </button>
              </div>
            </form>

           <p className="mt-3 text-center small">
  Already have an account?{" "}
  <button
    type="button"
    className="btn btn-link text-success p-0"
    onClick={(e) => {
      e.preventDefault();
      goToLogin();
    }}
  >
    Login
  </button>
</p>

          </div>
        </div>
      </div>
    </div>
  );
}

