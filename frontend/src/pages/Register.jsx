import React, { useState, useContext } from "react";
import { register } from "../services/auth";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const { setUser } = useContext(AuthContext);
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const data = await register(form);
      setUser(data);
      navigate("/");
    } catch (err) {
      setError(err?.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="container" style={{ maxWidth: "480px", margin: "4rem auto" }}>
      <div className="card">
        <div className="card-header text-center">
          <h2 className="text-2xl font-bold mb-2">Create Account</h2>
          <p className="text-gray-600">Join us and start booking amazing hotels</p>
        </div>
        
        <div className="card-body">
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input 
                className="form-input"
                name="name" 
                value={form.name} 
                onChange={handleChange} 
                placeholder="Enter your full name" 
                required 
              />
            </div>
            
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input 
                className="form-input"
                name="email" 
                value={form.email} 
                onChange={handleChange} 
                placeholder="Enter your email" 
                type="email" 
                required 
              />
            </div>
            
            <div className="form-group">
              <label className="form-label">Password</label>
              <input 
                className="form-input"
                name="password" 
                value={form.password} 
                onChange={handleChange} 
                placeholder="Create a password" 
                type="password" 
                required 
              />
            </div>
            
            {error && (
              <div className="alert alert-error">
                {error}
              </div>
            )}
            
            <button 
              type="submit" 
              className="btn btn-primary btn-lg"
              style={{ width: "100%" }}
            >
              Create Account
            </button>
          </form>
          
          <div className="text-center mt-6">
            <p className="text-gray-600">
              Already have an account?{" "}
              <a href="/login" className="text-primary-color font-medium">
                Sign in here
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
