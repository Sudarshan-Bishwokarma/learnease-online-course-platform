import { useEffect, useState } from "react";
import { deleteUser, getAllUsers } from "../../services/user";
import { NavLink } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const ManageStudents = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    getAllUsers()
      .then((response) => {
        setUsers(response);
      })
      .catch((error) => {
        console.error("Error fetching users:", error);
        toast.error("Failed to fetch users");
      });
  }, []);

  // Delete a specific user by id
  const handleDelete = (id) => {
    deleteUser(id)
      .then(() => {
        toast.success("User deleted successfully!");
        // Refresh the list after deletion
        getAllUsers().then((response) => setUsers(response));
      })
      .catch((error) => {
        console.error("Error deleting user:", error);
        toast.error("Failed to delete user!");
      });
  };

  return (
    <>
      {/* Add Course Button */}
      <div className="manage-add-course">
        <NavLink to={"/admin/course/form"} className="btn-add-course">
          Add Course
        </NavLink>
      </div>

      {/* Students Table */}
      <div className="manage-students">
        <h2>All Registered Students !!</h2>
        <table className="students-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {users.length > 0 ? (
              users.map((u) => (
                <tr key={u.id}>
                  <td>{u.id}</td>
                  <td>{u.name}</td>
                  <td>{u.email}</td>
                  <td>
                    <button
                      className="btn-manage"
                      onClick={() => handleDelete(u.id)}
                    >
                      Delete
                    </button>{" "}
                    &nbsp;
                    <NavLink
                      to={`/admin/enroll/${u.id}`}
                      className="btn-enroll"
                    >
                      Enrolled Courses
                    </NavLink>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4">No students found</td>
              </tr>
            )}
          </tbody>
        </table>

        {/* Toast Container */}
        <ToastContainer position="top-right" autoClose={2000} />
      </div>
    </>
  );
};

export default ManageStudents;
