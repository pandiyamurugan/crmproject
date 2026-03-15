import { useState } from "react";
import API from "../services/api";

function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post("/auth/login", { email, password });

      localStorage.setItem("token", res.data.token);
      window.location = "/dashboard";

    } catch (error) {
      console.log(error.response?.data);
      alert("Login failed");
    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center vh-100"
      style={{
        background: "linear-gradient(135deg,#4facfe,#00f2fe)"
      }}
    >
      <div className="card shadow-lg p-4" style={{ width: "500px", borderRadius: "15px" }}>
        
        <div className="text-center mb-4">
          <h3 className="fw-bold">Welcome Back</h3>
          <p className="text-muted">Login to your account</p>
        </div>

        <form onSubmit={handleSubmit}>
          
          <div className="mb-3">
            <label className="form-label fw-semibold">Email</label>
            <input
              type="email"
              className="form-control"
              placeholder="Enter your email"
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">Password</label>
            <input
              type="password"
              className="form-control"
              placeholder="Enter your password"
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button className="btn btn-primary w-100 py-2">
            Login
          </button>

          <div className="text-center mt-3">
            <small className="text-muted">
              Don't have an account? <a href="/register">Register</a>
            </small>
          </div>

        </form>
      </div>
    </div>
  );
}

export default Login;