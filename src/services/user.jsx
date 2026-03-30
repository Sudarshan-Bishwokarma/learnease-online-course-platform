import axios from "axios";

// Register a new user
export const registerUser = async (user) => {
  try {
    const response = await axios.post("http://localhost:5000/users", user);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Delete a user by ID
export const deleteUser = async (id) => {
  try {
    const response = await axios.delete(`http://localhost:5000/users/${id}`);
    return response.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

// Get all users with role "user"
export const getAllUsers = async () => {
  try {
    const response = await axios.get("http://localhost:5000/users?role=user");
    return response.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

// Get user by ID
export const getUserByID = async (id) => {
  try {
    const response = await axios.get(`http://localhost:5000/users/${id}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

// Update admin profile
export const UpdateAdmin = async (id, profile) => {
  try {
    const response = await axios.patch(`http://localhost:5000/users/${id}`, profile);
    return response.data;
  } catch (error) {
    throw error;
  }
};
// Update a user profile
export const UpdateUser = async (id, profile) => {
  try {
    const response = await axios.patch(`http://localhost:5000/users/${id}`, profile);
    return response.data;
  } catch (error) {
    throw error;
  }
};