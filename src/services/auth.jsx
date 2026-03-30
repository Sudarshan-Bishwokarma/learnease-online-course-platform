import axios from "axios";
import { sha256 } from "../utils/encryption";

export const AUTH_TOKEN = "516fb57b-f2c5-4985-95e1-e3e4836d8bd4";

// Login function for both admin and normal users
export const doLogin = async (email, password) => {
  try {
    // First, check if admin exists with this email
    const adminCheck = await axios.get(`http://localhost:5000/users?email=${email}&role=admin`);

    if (adminCheck.data.length > 0) {
      const admin = adminCheck.data[0];
      if (password === admin.password) {
        // Admin login — use separate keys
        localStorage.setItem("ADMIN_ID", admin.id);
        localStorage.setItem("ADMIN_EMAIL", admin.email);
        localStorage.setItem("ADMIN_AUTH_TOKEN", AUTH_TOKEN);
        localStorage.setItem("ADMIN_ROLE", admin.role); // "admin"
        return admin.role;
      } else {
        return null; // wrong admin password
      }
    }

    // If not admin, try normal user login
    const hashedPassword = await sha256(password);
    const response = await axios.get(
      `http://localhost:5000/users?email=${email}&password=${hashedPassword}`
    );

    if (response.data.length > 0) {
      const user = response.data[0];
      // Use separate keys for users
      localStorage.setItem("USER_ID", user.id);
      localStorage.setItem("USER_EMAIL", user.email);
      localStorage.setItem("USER_AUTH_TOKEN", AUTH_TOKEN);
      localStorage.setItem("USER_ROLE", user.role); // "user"
      return user.role;
    }

    // Login failed
    return null;

  } catch (err) {
    console.error("Login error:", err);
    return null;
  }
};
