import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAllCourse, unenrollCourse } from "../../services/admin";
import UserCourserow from "../../components/frontend/UserCourserow";
import { toast } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';

const MyCourses = () => {
  const [courses, setCourses] = useState([]);
  const email = localStorage.getItem("USER_EMAIL");
  const navigate = useNavigate();

  useEffect(() => {
    if (!email) {
      toast.warn("You must login first!");
      navigate("/login");
      return;
    }

    getAllCourse()
      .then((data) => {
        const enrolledCourses = data.filter(
          (course) => (course.enrolledUsers ?? []).includes(email)
        );
        setCourses(enrolledCourses);
      })
      .catch((err) => {
        console.error(err);
        toast.error("Failed to fetch courses ❌");
      });
  }, [email, navigate]);

  const handleUnenroll = async (courseId) => {
    try {
      await unenrollCourse(courseId, email);
      setCourses((prev) => prev.filter((c) => c.id !== courseId));
      toast.success("You have successfully unenrolled from the course 🎉");
    } catch (err) {
      console.error(err);
      toast.error("Failed to unenroll ❌");
    }
  };

  if (!courses.length) {
    return (
      <p
        style={{
          textAlign: "center",
          fontSize: "20px",
          color: "#555",
          marginTop: "50px",
          fontWeight: "500",
          fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        }}
      >
        You have not enrolled in any course yet.
      </p>
    );
  }

  return (
    <div className="your-courses">
      <h1>Enrolled Courses</h1>
      <div className="courses-container">
        {courses.map((course) => (
          <div key={course.id} className="course-card">
            <h2>{course.name}</h2>
            <p>
              <strong>Category:</strong> {course.category}
            </p>
            <p>{course.description}</p>

            <h3>Videos:</h3>
            <ul>
              {course.videoUrls.map((v, i) => (
                <li key={i}>
                  <UserCourserow url={v} enrolled={true} type="video" />
                </li>
              ))}
            </ul>

            <h3>PDFs:</h3>
            <ul>
              {course.pdfUrls.map((p, i) => (
                <li key={i}>
                  <UserCourserow url={p} enrolled={true} type="pdf" />
                </li>
              ))}
            </ul>

            <button
              className=" my-unenroll-btn"
              onClick={() => handleUnenroll(course.id)}
            >
              Unenroll
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyCourses;
