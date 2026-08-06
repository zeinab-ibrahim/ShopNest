import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";

export default function Signup() {
  const { signup } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    const success = signup({
      id: Date.now(),
      name,
      email,
      password,
    });

    if (success) {
      alert("Account Created Successfully");
      navigate("/home");
    } else {
      alert("Email already exists");
    }
  }

  return (
    <div
      className="container-fluid d-flex justify-content-center align-items-center bg-light"
      style={{ minHeight: "100vh" }}
    >
      <div
        className="card shadow-lg border-0 p-4"
        style={{ width: "450px", borderRadius: "20px" }}
      >
        <div className="text-center mb-4">
          <h2 className="fw-bold">Create Account ✨</h2>
          <p className="text-muted">Sign up to get started</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label fw-semibold">Full Name</label>
            <input
              type="text"
              className="form-control"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoComplete="name"
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">Email</label>
            <input
              type="email"
              className="form-control"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              required
            />
          </div>

          <div className="mb-4">
            <label className="form-label fw-semibold">Password</label>
            <input
              type="password"
              className="form-control"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="new-password"
              required
            />
          </div>

          <button className="btn btn-warning w-100 fw-semibold py-2">
            Sign Up
          </button>
        </form>

        <p className="text-center mt-4 mb-0">
          Already have an account?
          <Link
            to="/login"
            className="text-warning fw-bold text-decoration-none ms-1"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
