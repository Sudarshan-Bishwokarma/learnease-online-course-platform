  import React, { useEffect, useState } from "react";
  import { getUserByID } from "../../services/user";
  import { useNavigate } from "react-router-dom";
  import { toast } from "react-toastify";
  import 'react-toastify/dist/ReactToastify.css';
  import './MyProfile.css';  // make sure the path is correct

  const MyProfile = () => {
    const [profile, setProfile] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
      const id = localStorage.getItem("USER_ID");
const role = (localStorage.getItem("USER_ROLE") || "").trim().toLowerCase();

if (!id || role !== "user") {
    toast.warn("Please login as a user first");
    navigate("/login");
    return;s
}


    getUserByID(id)
      .then((response) => {
        console.log("Profile response:", response); // log inside then
        setProfile(response);
      })
      .catch(() => toast.error("Failed to fetch profile"));
  }, [navigate]);

    if (!profile) return <div>Loading profile...</div>;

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
