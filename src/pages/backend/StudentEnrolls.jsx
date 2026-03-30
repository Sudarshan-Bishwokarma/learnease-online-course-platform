import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getUserByID } from "../../services/user";
import { getAllCourse } from "../../services/admin";

const StudentEnrolls = () => {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getUserByID(id), getAllCourse()])
      .then(([userRes, courseRes]) => {
        setUser(userRes);
        setCourses(courseRes);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <p className="loading-text">Loading...</p>;

  const enrolledCourses = (user.enrolledCourses || [])
    .map((courseId) => courses.find((c) => c.id === courseId))
    .filter(Boolean);

  return (
    <div className="student-enrolls">
      {enrolledCourses.length === 0 ? (
        <div
          style={{
            position: "absolute",
      top: "50%",
      left: "50%",
      transform: "translate(-50%, -50%)",
      textAlign: "center",
      width: "100%",
      maxWidth: "800px",
      padding: "0 20px",
          }}
        >
          <h2        >
            Enrolled Courses of {user.name}
          </h2>
          <p
            style={{
              fontSize: "1.2rem",
              color: "#666",
              margin: 0,
            }}
          >
            This student has not enrolled in any courses yet.
          </p>
        </div>
      ) : (
        <>
          <h2 className="-student-enroll-heading">Enrolled Courses of {user.name}</h2>
          <div className="-student-course-grid">
            {enrolledCourses.map((course, idx) => (
              <div key={idx} className="course-card">
                <h3 className="course-title">{course.name}</h3>
                <p className="course-category">
                  <strong>Category:</strong> {course.category}
                </p>
                <p className="course-description">{course.description}</p>

                <h4 className="section-title">Videos:</h4>
                {(course.videoUrls && course.videoUrls.length > 0) ? (
                  <ul className="course-list">
                    {course.videoUrls.map((v, i) => (
                      <li key={i}>
                        <a href={v} target="_blank" rel="noopener noreferrer">Watch Video</a>
                      </li>
                    ))}
                  </ul>
                ) : <p className="no-content-msg">No videos uploaded for this course.</p>}

                <h4 className="section-title">PDFs:</h4>
                {(course.pdfUrls && course.pdfUrls.length > 0) ? (
                  <ul className="course-list">
                    {course.pdfUrls.map((p, i) => (
                      <li key={i}>  
                        <a href={p} target="_blank" rel="noopener noreferrer">View PDF</a>
                      </li>
                    ))}
                  </ul>
                ) : <p className="no-content-msg">No PDFs uploaded for this course.</p>}
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default StudentEnrolls;
