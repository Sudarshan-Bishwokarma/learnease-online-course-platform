import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  createCourse,
  getCourseById,
  updateCourse,
} from "../../services/admin";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const CourseForm = () => {
  const [course, setCourse] = useState({
    name: "",
    category: "",
    pdfUrls: [""],
    videoUrls: [""],
    description: "",
    enrolledUsers: [],
  });

  const [error, setError] = useState({
    name: "",
    category: "",
    pdfUrls: "",
    videoUrls: "",
    description: "",
  });

  const navigate = useNavigate();
  const { id } = useParams();

  // Predefined categories
  const categories = [
    "Programming",
    "Database",
    "Web Development",
    "Mobile App",
    "Design",
  ];

  useEffect(() => {
    if (id) {
      getCourseById(id).then((data) => setCourse(data));
    }
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCourse({ ...course, [name]: value });
  };

  const handleArrayChange = (index, value, field) => {
    const updatedArray = [...course[field]];
    updatedArray[index] = value;
    setCourse({ ...course, [field]: updatedArray });
  };

  const addField = (field) => {
    setCourse({ ...course, [field]: [...course[field], ""] });
  };

  const removeField = (field, index) => {
    const updatedArray = [...course[field]];
    updatedArray.splice(index, 1);
    setCourse({ ...course, [field]: updatedArray });
  };

  const handleSubmit = () => {
    let hasError = false;
    let validationErrors = {
      name: "",
      category: "",
      pdfUrls: "",
      videoUrls: "",
      description: "",
    };

    if (!course.name.trim()) {
      validationErrors.name = "Course name is required";
      hasError = true;
    }

    if (!course.category.trim()) {
      validationErrors.category = "Category is required";
      hasError = true;
    }

    if (course.pdfUrls.some((url) => !url.trim())) {
      validationErrors.pdfUrls = "All PDF URLs are required";
      hasError = true;
    }

    if (course.videoUrls.some((url) => !url.trim())) {
      validationErrors.videoUrls = "All Video URLs are required";
      hasError = true;
    }

    if (!course.description.trim()) {
      validationErrors.description = "Description is required";
      hasError = true;
    }

    setError(validationErrors);

    if (!hasError) {
      const courseToSave = {
        ...course,
        enrolledUsers: course.enrolledUsers || [],
      };

      if (id) {
        updateCourse(id, courseToSave)
          .then(() => {
            toast.success("Course updated successfully 🎉", {
              autoClose: 3000,
            });
            setTimeout(() => navigate("/admin/course"), 3000);
          })
          .catch(() =>
            toast.error("Failed to update course ❌", { autoClose: 3000 })
          );
      } else {
        createCourse(courseToSave)
          .then(() => {
            toast.success("Course created successfully 🎉", {
              autoClose: 3000,
            });
            setTimeout(() => navigate("/admin/course"), 3000);
          })
          .catch(() =>
            toast.error("Failed to create course ❌", { autoClose: 3000 })
          );
      }
    }
  };

  return (
    <div className="course-form">
      <h2>{id ? "Edit Course" : "Create Course"}</h2>

      {/* Name */}
      <input
        type="text"
        name="name"
        value={course.name}
        onChange={handleChange}
        placeholder="Course Name"
      />
      {error.name && <p style={{ color: "red" }}>{error.name}</p>}

      {/* Category Dropdown */}
      <h4>Category</h4>
      <select name="category" value={course.category} onChange={handleChange}>
        <option value="">-- Select Category --</option>
        {categories.map((cat, i) => (
          <option key={i} value={cat}>
            {cat}
          </option>
        ))}
      </select>
      {error.category && <p style={{ color: "red" }}>{error.category}</p>}

      {/* PDF URLs */}
      <h4>PDF URLs</h4>
      {course.pdfUrls.map((url, index) => (
        <div key={index}>
          <input
            type="text"
            value={url}
            onChange={(e) =>
              handleArrayChange(index, e.target.value, "pdfUrls")
            }
            placeholder="PDF URL"
          />
          <button type="button" onClick={() => removeField("pdfUrls", index)}>
            Remove
          </button>
        </div>
      ))}
      <button type="button" onClick={() => addField("pdfUrls")}>
        Add PDF
      </button>
      {error.pdfUrls && <p style={{ color: "red" }}>{error.pdfUrls}</p>}

      {/* Video URLs */}
      <h4>Video URLs</h4>
      {course.videoUrls.map((url, index) => (
        <div key={index}>
          <input
            type="text"
            value={url}
            onChange={(e) =>
              handleArrayChange(index, e.target.value, "videoUrls")
            }
            placeholder="Video URL"
          />
          <button type="button" onClick={() => removeField("videoUrls", index)}>
            Remove
          </button>
        </div>
      ))}
      <button type="button" onClick={() => addField("videoUrls")}>
        Add Video
      </button>
      {error.videoUrls && <p style={{ color: "red" }}>{error.videoUrls}</p>}

      {/* Description */}
      <textarea
        name="description"
        value={course.description}
        onChange={handleChange}
        placeholder="Description"
      />
      {error.description && <p style={{ color: "red" }}>{error.description}</p>}

      {/* Submit */}
      <button type="button" onClick={handleSubmit}>
        {id ? "Update Course" : "Create Course"}
      </button>

      {/* Toastify container */}
      <ToastContainer position="top-right" autoClose={2000} />
    </div>
  );
};

export default CourseForm;
