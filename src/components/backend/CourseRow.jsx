import { NavLink } from "react-router-dom";

const CourseRow = ({ courseData, handleDelete }) => {
  return (
    <>
      {courseData &&
        courseData.length > 0 &&
        courseData.map((item, index) => (
          <tr key={index}>
            <td>{item.name}</td>
            <td>{item.category}</td>
            <td>
              <div className="manage-courses-actions">
                <NavLink
                  to={`/admin/course/view/${item.id}`}
                  className="manage-courses-btn view"
                >
                  View More
                </NavLink>
                <NavLink
                  to={`/admin/course/edit/${item.id}`}
                  className="manage-courses-btn edit"
                >
                  Edit
                </NavLink>
                <button
                  className="manage-courses-btn delete"
                  onClick={() => handleDelete(item.id)}
                >
                  Delete
                </button>
              </div>
            </td>
          </tr>
        ))}
    </>
  );
};

export default CourseRow;
