import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

export default function Register({ setUser }) {
  //component to handle user registration
  const [form, setForm] = useState({
    //state to hold form data
    name: "",
    email: "",
    password: "",
    isAdmin: false,
  });
  const [error, setError] = useState(""); //state to hold error messages
  const navigate = useNavigate(); //hook to programmatically navigate to different routes

  const handleSubmit = async (e) => {
    //handle form submission
    e.preventDefault(); //form submission handler that prevents the default form submission behavior, sends a POST request to the backend API to register a new user, and handles the response or any errors that may occur.
    try {
      const { data } = await api.post("/auth/register", form); //send a POST request to the backend API to register a new user with the form data
      localStorage.setItem("user", JSON.stringify(data)); //store the user data in local storage//set the user state with the response data and navigate to the home page
      setUser(data); //navigate to the home page
      navigate("/"); //navigate to the home page
    } catch (err) {
      //catch any errors that may occur during the registration process and set the error state with the error message
      setError(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="container mt-5" style={{ maxWidth: "420px" }}>
      <div className="card p-4 shadow-sm">
        <h3 className="mb-3">Register</h3>
        {error && <div className="alert alert-danger">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Name</label>
            <input
              type="text"
              className="form-control"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })} //onchange and spread operator is used to update the form state with the new name value while keeping the other values intact
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Email</label>
            <input
              type="email"
              className="form-control"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-control"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              required
            />
          </div>
          <div className="form-check mb-3">
            <input
              type="checkbox"
              className="form-check-input"
              id="adminCheck"
              checked={form.isAdmin}
              onChange={(e) => setForm({ ...form, isAdmin: e.target.checked })}
            />
            <label className="form-check-label" htmlFor="adminCheck">
              Register as Admin (for testing)
            </label>
          </div>
          <button className="btn btn-primary w-100">Create Account</button>
        </form>
      </div>
    </div>
  );
}
