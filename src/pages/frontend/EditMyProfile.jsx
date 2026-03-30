import { useEffect, useState } from "react";
import { getUserByID, UpdateAdmin } from "../../services/user";
import { useNavigate, useParams } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { toast, ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';

const EditProfile = () => {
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

  // Fetch admin profile
  useEffect(() => {
    if (!id) {
      toast.warn("Please login first");
      navigate("/login");
      return;
    }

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
        toast.error("Failed to fetch profile");
      });
  }, [id, navigate]);

  // Input change handler
  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfile((prev) => ({ ...prev, [name]: value }));
  };

  // Submit updated profile
  const handleSubmit = async () => {
    const validationErrors = {};
    if (!profile.name.trim()) validationErrors.name = "Name is required";
    if (!profile.email.trim()) validationErrors.email = "Email is required";
    if (!profile.password.trim()) validationErrors.password = "Password is required";
    if (!profile.confirm_password.trim()) validationErrors.confirm_password = "Confirm Password is required";
    if (profile.password !== profile.confirm_password) validationErrors.confirm_password = "Passwords do not match";

    if (Object.keys(validationErrors).length > 0) {
      setError(validationErrors);
      return;
    }

    try {
      // Prepare payload for backend
      const { confirm_password, ...payload } = profile;
      await UpdateAdmin(id, payload);

      toast.success(" profile updated successfully! 🎉");
      setTimeout(() => navigate("/profile"), 1000);
    } catch (err) {
      console.error("Error updating admin profile:", err);
      toast.error("Failed to update profile ❌");
    }
  };

  return (
    <div className="user-edit-profile">
      <h2>Edit  Profile</h2>

      <div className="profile-form">
        <label>Name</label>
        <input
          type="text"
          name="name"
          value={profile.name}
          onChange={handleChange}
        />
        {error.name && <p className="error">{error.name}</p>}
      </div>

      <div className="profile-form">
        <label>Email</label>
        <input
          type="email"
          name="email"
          value={profile.email}
          onChange={handleChange}
        />
        {error.email && <p className="error">{error.email}</p>}
      </div>

      <div className="profile-form">
        <label>Password</label>
        <div className="password-input">
          <input
            type={showPassword ? "text" : "password"}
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

      <div className="profile-form">
        <label>Confirm Password</label>
        <div className="password-input">
          <input
            type={showConfirmPassword ? "text" : "password"}
            name="confirm_password"
            value={profile.confirm_password}
            onChange={handleChange}
          />
          <span onClick={() => setShowConfirmPassword(!showConfirmPassword)}>
            {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
          </span>
        </div>
        {error.confirm_password && <p className="error">{error.confirm_password}</p>}
      </div>

      <div className="profile-edit-btn" onClick={handleSubmit}>
        Save
      </div>

      <ToastContainer position="top-right" autoClose={2000} />
    </div>
  );
};

export default EditProfile;
