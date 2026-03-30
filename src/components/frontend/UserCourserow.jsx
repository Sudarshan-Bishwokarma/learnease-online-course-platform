// UserCourserow.jsx
const UserCourserow = ({ url, enrolled, type }) => {
  // Conditional logic outside of JSX
  if (!enrolled) {
    return <span style={{ color: "gray", cursor: "not-allowed" }}>{url}</span>;
  }

  // Render normally if enrolled
  return (
    <a href={url} target="_blank" rel="noopener noreferrer">
      {type === "video" ? "Watch Video" : "View PDF"}
    </a>
  );
};

export default UserCourserow;
