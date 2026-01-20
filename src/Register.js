import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    user_name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {
      await axios.post(
        "https://worksheet-auth.mashupstack.com/register",
        {
          user_name: form.user_name,
          email: form.email,
          password: form.password
        }
      );

      alert("Registration Successful");
      navigate("/login");

    } catch (error) {
      alert(error.response?.data?.message || "Registration Failed");
    }
  };

  return (
    <div className="container mt-5">
      <h3>Register</h3>

      <form className="card p-4" onSubmit={handleSubmit}>
        <input className="form-control mb-2"
          placeholder="Name"
          name="user_name"
          onChange={handleChange}
        />

        <input className="form-control mb-2"
          placeholder="Email"
          name="email"
          onChange={handleChange}
        />

        <input className="form-control mb-2"
          type="password"
          placeholder="Password"
          name="password"
          onChange={handleChange}
        />

        <input className="form-control mb-2"
          type="password"
          placeholder="Confirm Password"
          name="confirmPassword"
          onChange={handleChange}
        />

        <button className="btn btn-primary">Register</button>
      </form>
    </div>
  );
}

export default Register;
