import { useState } from "react";
import { NavLink } from "react-router-dom";
import { FaUser } from "react-icons/fa";

const AdminHeader = () => {
  const [showMenu, setShowMenu] = useState(false); // mobile menu toggle

  return (
    <nav className="admin-header">
      <div className="logo">
        <img src="/image.png" alt="logo" />
      </div>

      {/* Hamburger menu for mobile */}
      <div 
        className="hamburger-menu" 
        onClick={() => setShowMenu(!showMenu)}
      >
        <span></span>
        <span></span>
        <span></span>
      </div>

      {/* Nav links */}
      <ul className={`admin-nav-links ${showMenu ? "active" : ""}`}>
        <li>
          <NavLink to="/">Home</NavLink>
        </li>
         <li>
          <NavLink to="/signup">SignUp</NavLink>
        </li>
        <li>
          <NavLink to="/course">Courses</NavLink>
        </li>
        <li>
          <NavLink to="/profile" style={{ display: "flex", alignItems: "center", gap: "5px" }}>
            <FaUser /> Profile
          </NavLink>
        </li>
        <li>
          <NavLink to="/">Logout</NavLink>
        </li>
      </ul>
    </nav>
  );
};

export default AdminHeader;
