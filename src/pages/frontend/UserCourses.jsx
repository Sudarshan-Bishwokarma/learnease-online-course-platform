import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAllCourse, enrollCourse, unenrollCourse } from "../../services/admin";
import UserCourserow from "../../components/frontend/UserCourserow";
import { toast } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';

const UserCourses = () => {
  const [courses, setCourses] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [email, setEmail] = useState(null);
  const navigate = useNavigate();

  // Fetch courses from server
  const fetchCourses = () => {
    getAllCourse()
      .then((data) => {
        setCourses(data);
        const uniqueCategories = [...new Set(data.map((c) => c.category))];
        setCategories(uniqueCategories);
      })
      .catch((err) => console.log(err));
  };

  // Check login
  useEffect(() => {
    const storedEmail = localStorage.getItem("USER_EMAIL");
    if (!storedEmail) {
      toast.warn("You must login or sign up first!");
      navigate("/login");
    } else {
      setEmail(storedEmail);
    }
  }, [navigate]);

  // Initial fetch + set interval for auto-update
  useEffect(() => {
    if (!email) return;

    fetchCourses(); // initial fetch

    const interval = setInterval(() => {
      fetchCourses();
    }, 5000); // update every 5 seconds (adjust as needed)

    return () => clearInterval(interval);
  }, [email]);

  // Enroll user
  const handleEnroll = async (courseId) => {
    if (!email) return toast.warn("Please login first!");
    try {
      await enrollCourse(courseId, email);
      setCourses((prev) =>
        prev.map((c) =>
          c.id === courseId
            ? { ...c, enrolledUsers: [...(c.enrolledUsers || []), email] }
            : c
        )
      );
      toast.success("Enrolled successfully!");
    } catch (err) {
      console.log(err);
      toast.error("Failed to enroll");
    }
  };

  // Unenroll user
  const handleUnenroll = async (courseId) => {
    if (!email) return toast.warn("Please login first!");
    try {
      await unenrollCourse(courseId, email);
      setCourses((prev) =>
        prev.map((c) =>
          c.id === courseId
            ? {
                ...c,
                enrolledUsers: (c.enrolledUsers || []).filter((u) => u !== email),
              }
            : c
        )
      );
      toast.success("Unenrolled successfully!");
    } catch (err) {
      console.log(err);
      toast.error("Failed to unenroll");
    }
  };

  // Filter courses by category
  const filteredCourses =
    selectedCategory === "all"
      ? courses
      : courses.filter((c) => c.category === selectedCategory);

  if (!email) return null;

  return (
    <div className="view-user-courses">
      <h1>All Avaliable Courses!!!</h1>

      <div className="category-filter" style={{ textAlign: "center", marginBottom: "20px" }}>
        <label htmlFor="category">Filter by Category: </label>
        <select
          id="category"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          <option value="all">All</option>
          {categories.map((cat, i) => (
            <option key={i} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      <div className="course-grid" style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
        {filteredCourses.map((course) => {
          const enrolled = (course.enrolledUsers || []).includes(email);
          return (
            <div key={course.id} className="course-card" style={{ flex: "1 1 300px" }}>
              <h2>{course.name}</h2>
              <p>Category: {course.category}</p>
              <p>{course.description}</p>

              <h3>Videos:</h3>
              <ul>
                {course.videoUrls.map((v, i) => (
                  <li key={i}>
                    <UserCourserow url={v} enrolled={enrolled} type="video" />
                  </li>
                ))}
              </ul>

              <h3>PDFs:</h3>
              <ul>
                {course.pdfUrls.map((p, i) => (
                  <li key={i}>
                    <UserCourserow url={p} enrolled={enrolled} type="pdf" />
                  </li>
                ))}
              </ul>

              {enrolled ? (
                <button onClick={() => handleUnenroll(course.id)}>Unenroll</button>
              ) : (
                <button onClick={() => handleEnroll(course.id)}>Enroll</button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default UserCourses;
