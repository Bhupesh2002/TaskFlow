import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", {
        email,
        password,
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("userId", res.data.userId);

      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center" 
    style={{ height: "100vh", backgroundColor: "#f8f9fa" }}>
      <div className="card shadow-lg p-4 border-0 rounded-4" style={{ width: "40%" }}>
      <h2 className="mb-4 fw-bold text-black-50 text-center">Login to TaskFlow</h2>
        {error && <div className="alert alert-danger">{error}</div>}
        <form onSubmit={handleLogin}>
          <div className="mb-3">
            <label>Email address</label>
            <input
              type="email"
              className="form-control mt-2 rounded-3"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="mb-3">
            <label>Password</label>
            <input
              type="password"
              className="form-control mt-2 rounded-3"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="btn btn-primary w-100 py-2 rounded-3 fw-semibold">
            Login
          </button>
        </form>
        <p className="mt-3 text-center mb-0">
          Don't have an account? <Link to="/register" 
          className="text-decoration-none fw-semibold text-primary">Register here</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
