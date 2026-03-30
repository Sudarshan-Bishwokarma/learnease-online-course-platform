import React from "react";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate(); 

  const handleAddCourse = () => {
    navigate("/admin/course/form"); 
  };

  return (
    <div className="admin-dashboard">
      {/* Top-right button */}
      <button className="top-right-button" onClick={handleAddCourse}>
        Add Course
      </button>

      <h1>Welcome to Dashboard</h1>

      <p className="project-description">
        This E-Learning platform allows users to enroll in courses, watch videos,
        and download course materials. Admins can manage courses and users efficiently.
      </p>

      {/* Dashboard cards can go here */}
    </div>
  );
};

export default Dashboard;
