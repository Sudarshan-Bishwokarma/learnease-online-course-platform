import React, { useState } from "react";
import { doLogin } from "../../services/auth";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Login = () => {
  const navigate = useNavigate();
  const [detail, setDetail] = useState({ email: "", password: "" });
  const [error, setError] = useState({ email: "", password: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setDetail({ ...detail, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); // Prevent default form submission

    let loginError = false;
    const validationErrors = { email: "", password: "" };

    if (detail.email.trim() === "") {
      validationErrors.email = "Invalid Email";
      loginError = true;
    }
    if (detail.password.trim() === "") {
      validationErrors.password = "Invalid Password";
      loginError = true;
    }
    setError(validationErrors);

    if (!loginError) {
      try {
        const role = await doLogin(detail.email, detail.password);

        if (!role) {
          toast.error("Invalid Credentials", { autoClose: 1500 });
          return;
        }

        toast.success("Login Successful!", { autoClose: 1000 });

        // Navigate based on role
        setTimeout(() => {
          if (role === "admin") {
            navigate("/admin"); // admin dashboard
          } else {
            navigate("/course"); // user dashboard
          }
        }, 1000);
      } catch (err) {
        toast.error("Login Failed", { autoClose: 1500 });
      }
    }
  };

  return (
    <div className="login-form">
      <form onSubmit={handleSubmit}>
        <div className="email-form">
          <label>Email</label>
          <input
            type="text"
            name="email"
            value={detail.email}
            onChange={handleChange}
          />
          {error.email && <p style={{ color: "red" }}>{error.email}</p>}
        </div>

        <div className="password-form">
          <label>Password</label>
          <input
            type="password"
            name="password"
            value={detail.password}
            onChange={handleChange}
          />
          {error.password && <p style={{ color: "red" }}>{error.password}</p>}
        </div>

        <div className="login-button">
          <button type="submit">Login</button>
        </div>
      </form>

      <ToastContainer position="top-right" autoClose={2000} />
    </div>
  )
};

export default Login; 
