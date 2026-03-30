import { useState } from "react";
import { Navigate, NavLink, useParams } from "react-router-dom";
import { useEffect } from "react";
import { deleteById, getAllCourse } from "../../services/admin";
import CourseRow from "../../components/backend/CourseRow";

const ManageCourses = () => {

  const [courses, setCourses] = useState([]);

  useEffect(() => {
    getAllCourse().then((response) => {
      setCourses(response);
    });
  }, []);
  const handleDelete  = (id)=>{
      deleteById(id) 
      .then((response)=>{
        console.log("Delete");
       getAllCourse().then((response)=>{
         setCourses(response);
         console.log("Sucess");
       })
      })
      .catch((error)=>{
        console.log(error);
      })
      };

  return (
    <>
       <div className="manage-add-course">
    <NavLink to={"/admin/course/form"}>Add Course</NavLink>
  </div>
     <div className="manage-courses-wrapper">
  <div className="manage-course-table">
    <table>
      <caption>All Courses</caption>
      <thead>
        <tr>
          <th>Name</th>
          <th>Category</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        <CourseRow courseData={courses} handleDelete={handleDelete} />
      </tbody>
    </table>
  </div>
</div>

    </>
  );
};
export default ManageCourses;
