import { useEffect, useState } from "react";
import { getUserByID, UpdateAdmin } from "../../services/user";
import { useNavigate, useParams } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { sha256 } from "../../utils/encryption";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const EditProfile = () => {
  const email = localStorage.getItem("USER_EMAIL");
  const navigate = useNavigate();
  const { id } = useParams();

  const [profile, setProfile] = useState({
    name: "",
    email: "",
    password: "",
    confirm_password: "",
  });

  const [error, setError] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  useEffect(() => {
    if (id) {
      getUserByID(id)
        .then((response) => {
          setProfile({
            name: response.name,
            email: response.email,
            password: response.password,
            confirm_password: response.password,
          });
        })
        .catch(() => {
          console.log("Error fetching profile");
        });
    } else {
      navigate("/login");
    }
  }, [id, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfile((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async () => {
  let hasError = false;
  const validationErrors = {};

  if (!profile.name.trim()) {
    validationErrors.name = "Name is required";
    hasError = true;
  }
  if (!profile.email.trim()) {
    validationErrors.email = "Email is required";
    hasError = true;
  }
  if (!profile.password.trim()) {
    validationErrors.password = "Password is required";
    hasError = true;
  }
  if (!profile.confirm_password.trim()) {
    validationErrors.confirm_password = "Confirm Password is required";
    hasError = true;
  }
  if (profile.password !== profile.confirm_password) {
    validationErrors.confirm_password = "Passwords do not match";
    hasError = true;
  }

  setError(validationErrors);

  if (!hasError) {
    try {
      // 👉 send plain password for admin
      const updatedProfile = { ...profile, password: profile.password };

      await UpdateAdmin(id, updatedProfile);
      toast.success("Profile updated successfully 🎉");

      setTimeout(() => navigate("/admin/profile"), 3000);
    } catch {
      toast.error("Error updating profile ❌", { autoClose: 3000 });
    }
  }
};

  return (
    <div className="admin-edit-profile">
      <h2>Edit Profile</h2>

      {/* Name */}
      <div className="profile-form">
        <label htmlFor="name">Name</label>
        <input
          type="text"
          id="name"
          name="name"
          value={profile.name}
          onChange={handleChange}
        />
        {error.name && <p className="error">{error.name}</p>}
      </div>

      {/* Email */}
      <div className="profile-form">
        <label htmlFor="email">Email</label>
        <input
          type="email"
          id="email"
          name="email"
          value={profile.email}
          onChange={handleChange}
        />
        {error.email && <p className="error">{error.email}</p>}
      </div>

      {/* Password */}
      <div className="profile-form">
        <label htmlFor="password">Password</label>
        <div className="password-input">
          <input
            type={showPassword ? "text" : "password"}
            id="password"
            name="password"
            value={profile.password}
            onChange={handleChange}
          />
          <span onClick={() => setShowPassword(!showPassword)}>
            {showPassword ? <FaEyeSlash /> : <FaEye />}
          </span>
        </div>
        {error.password && <p className="error">{error.password}</p>}
      </div>

      {/* Confirm Password */}
      <div className="profile-form">
        <label htmlFor="confirm_password">Confirm Password</label>
        <div className="password-input">
          <input
            type={showConfirmPassword ? "text" : "password"}
            id="confirm_password"
            name="confirm_password"
            value={profile.confirm_password}
            onChange={handleChange}
          />
          <span onClick={() => setShowConfirmPassword(!showConfirmPassword)}>
            {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
          </span>
        </div>
        {error.confirm_password && (
          <p className="error">{error.confirm_password}</p>
        )}
      </div>

      <div className="profile-edit-btn" onClick={handleSubmit}>
        Save
      </div>

      {/* Toastify container */}
      <ToastContainer position="top-right" autoClose={2000} />
    </div>
  );
};

export default EditProfile;
