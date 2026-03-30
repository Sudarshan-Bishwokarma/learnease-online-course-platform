import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerUser } from "../../services/user";
import { sha256 } from "../../utils/encryption";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Signup = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
    confirm_password: ""
  });

  const [error, setErrors] = useState({
    name: "",
    email: "",
    password: "",
    confirm_password: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser({ ...user, [name]: value });
  };

  const handleSubmit = async () => {
    let userError = false;
    let validationErrors = { name: "", email: "", password: "", confirm_password: "" };

    if (user.name.trim() === "") {
      validationErrors.name = "Name is required";
      userError = true;
    }
    if (user.email.trim() === "") {
      validationErrors.email = "Email is required";
      userError = true;
    }
    if (user.password.trim() === "") {
      validationErrors.password = "Password is required";
      userError = true;
    }
    if (user.confirm_password.trim() === "") {
      validationErrors.confirm_password = "Confirm Password is required";
      userError = true;
    }
    if (user.password && user.confirm_password && user.password !== user.confirm_password) {
      validationErrors.confirm_password = "Passwords do not match";
      userError = true;
    }

    setErrors(validationErrors);

    if (!userError) {
      try {
        const hashedPassword = await sha256(user.password);
        const userToSave = {
          name: user.name,
          email: user.email,
          password: hashedPassword,
          role: "user",
          enrolledCourses: []
        };

        await registerUser(userToSave);

        toast.success("You have been registered successfully 🎉", { autoClose: 1500 });
        setTimeout(() => navigate("/login"), 1500); // wait for toast to disappear
      } catch (err) {
        console.error(err);
        toast.error("Registration failed ❌", { autoClose: 1500 });
      }
    }
  };

  return (
    <div className="sign-up">
      <h2>SignUp</h2>

      <div className="sign-form">
        <label>Name</label>
        <input type="text" name="name" value={user.name} onChange={handleChange} />
        {error.name && <p style={{ color: "red" }}>{error.name}</p>}
      </div>

      <div className="sign-form">
        <label>Email</label>
        <input type="text" name="email" value={user.email} onChange={handleChange} />
        {error.email && <p style={{ color: "red" }}>{error.email}</p>}
      </div>

      <div className="sign-form">
        <label>Password</label>
        <input type="password" name="password" value={user.password} onChange={handleChange} />
        {error.password && <p style={{ color: "red" }}>{error.password}</p>}
      </div>

      <div className="sign-form">
        <label>Confirm Password</label>
        <input
          type="password"
          name="confirm_password"
          value={user.confirm_password}
          onChange={handleChange}
        />
        {error.confirm_password && <p style={{ color: "red" }}>{error.confirm_password}</p>}
      </div>

      <div className="sign-button">
        <button onClick={handleSubmit}>SignUp</button>
      </div>

      {/* ToastContainer */}
      <ToastContainer position="top-right" autoClose={1500} />
    </div>
  );
};

export default Signup;
