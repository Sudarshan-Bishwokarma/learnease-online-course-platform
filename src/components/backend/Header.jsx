import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom"; // <-- import useNavigate
import { FaUser } from "react-icons/fa";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false); // state for mobile menu
  const navigate = useNavigate(); // <-- initialize navigate

  const toggleMenu = () => setMenuOpen(!menuOpen);

  const handleLogout = () => {
    // Clear authentication info
    localStorage.removeItem("AUTH_TOKEN");
    localStorage.removeItem("USER_ID");
    localStorage.removeItem("USER_EMAIL");
    localStorage.removeItem("ADMIN_ID");
    localStorage.removeItem("ADMIN_EMAIL");
    localStorage.removeItem("USER_ROLE");

    // Optionally clear sessionStorage
    sessionStorage.clear();

    // Redirect to login page
    navigate("/login");
  };

  return (
    <nav>
      <div className="admin-header">
        {/* Logo */}
        <div className="logo">
          <img src="/image.png" alt="logo" />
        </div>

        {/* Hamburger for mobile */}
        <button className="menu-toggle" onClick={toggleMenu}>
          ☰
        </button>

        {/* Menu links */}
        <ul className={menuOpen ? "mobile-visible" : ""}>
          <li>
            <NavLink to="/">Home</NavLink>
          </li>
          <li>
            <NavLink to="/admin/course">Courses</NavLink>
          </li>
          <li>
            <NavLink
              to="/admin/profile"
              style={{ display: "flex", alignItems: "center", gap: "5px" }}
            >
              <FaUser /> Profile
            </NavLink>
          </li>
          <li>
            <button
              onClick={handleLogout}
            >
              Logout
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Header;
