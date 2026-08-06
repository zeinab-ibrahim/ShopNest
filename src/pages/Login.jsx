import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    const success = login(email, password);

    if (success) {
      alert("Login Successfully");
      navigate("/home");;
    } else {
      alert("Invalid Email or Password");
    }
  }

  return (
    <div
      className="container-fluid d-flex justify-content-center align-items-center bg-light"
      style={{ minHeight: "100vh" }}
    >
      <div
        className="card shadow-lg border-0 p-4"
        style={{ width: "420px", borderRadius: "20px" }}
      >
        <div className="text-center mb-4">
          <h2 className="fw-bold">Welcome Back 👋</h2>
          <p className="text-muted mb-0">Login to your account</p>
        </div>

        <form onSubmit={handleSubmit}>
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

          <div className="mb-3">
            <label className="form-label fw-semibold">Password</label>

            <input
              type="password"
              className="form-control"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
            />
          </div>

          <div className="d-flex justify-content-between align-items-center mb-4">
            <div className="form-check">
              <input
                className="form-check-input"
                type="checkbox"
                id="remember"
              />
              <label className="form-check-label" htmlFor="remember">
                Remember me
              </label>
            </div>

            <a href="#" className="text-decoration-none small">
              Forgot Password?
            </a>
          </div>

          <button
            type="submit"
            className="btn btn-warning w-100 fw-semibold py-2"
          >
            Login
          </button>
        </form>

        <div className="text-center my-3 text-muted">Or continue with</div>

        <div className="d-flex gap-2">
          <button
            type="button"
            className="btn btn-outline-secondary w-50 d-flex align-items-center justify-content-center"
          >
            <i className="bi bi-google me-2"></i>
            Google
          </button>

          <button
            type="button"
            className="btn btn-outline-secondary w-50 d-flex align-items-center justify-content-center"
          >
            <i className="bi bi-facebook me-2"></i>
            Facebook
          </button>
        </div>

        <p className="text-center mt-4 mb-0">
          Don't have an account?
          <Link
            to="/signup"
            className="text-warning fw-bold text-decoration-none ms-1"
          >
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
}
