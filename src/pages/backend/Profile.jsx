import React, { useEffect, useState } from "react";
import { getUserByID } from "../../services/user";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const MyProfile = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true); // loading state
  const navigate = useNavigate();

  useEffect(() => {
  

const id = localStorage.getItem("ADMIN_ID");
const role = (localStorage.getItem("ADMIN_ROLE") || "").trim().toLowerCase();

if (!id || role !== "admin") {
    toast.warn("Please login as an admin first");
    navigate("/login");
    return;
}


  

  // Fetch profile safely
  getUserByID(id)
    .then((response) => {
      setProfile(response);
      setLoading(false);
    })
    .catch(() => {
      toast.error("Failed to fetch profile");
      setLoading(false);
    });
}, [navigate]);


  if (loading) return <div>Loading profile...</div>;

  return (
    <div className="user-profile-container">
      <h2>My Profile</h2>
      <div className="profile-card">
        <p><strong>Name:</strong> {profile.name}</p>
        <p><strong>Email:</strong> {profile.email}</p>
        <p><strong>Role:</strong> {profile.role}</p>
      </div>
      <div className="user-editprofile">
        <button onClick={() => navigate(`/profile/edit/${profile.id}`)}>
          Edit Profile
        </button>
      </div>
    </div>
  );
};

export default MyProfile;
