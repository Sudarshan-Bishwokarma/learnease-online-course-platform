import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getCourseById } from "../../services/admin";

const ViewCourses = () => {
  const { id } = useParams();
  const [viewCourses, setViewCourses] = useState(null);

  useEffect(() => {
    getCourseById(id)
      .then((response) => {
        setViewCourses(response);
        console.log("Course fetched:", response);
      })
      .catch((error) => {
        console.log(error);
      });
  }, [id]);

  if (!viewCourses) return <p>Loading...</p>;

  return (
    <div className="view-course-details">
      <h1>{viewCourses.name}</h1>
      <p>Category: {viewCourses.category}</p>
      <p>Description: {viewCourses.description}</p>

      <h2>Videos:</h2>
      <ul>
        {viewCourses.videoUrls.map((video, index) => (
          <li key={index}>
            <a href={video} target="_blank" rel="noopener noreferrer">
              {video}
            </a>
          </li>
        ))}
      </ul>

      <h2>PDFs:</h2>
      <ul>
        {viewCourses.pdfUrls.map((pdf, index) => (
          <li key={index}>
            <a href={pdf} target="_blank" rel="noopener noreferrer">
              {pdf}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ViewCourses;
