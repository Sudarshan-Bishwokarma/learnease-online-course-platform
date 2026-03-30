import axios from "axios";
import { ssrExportNameKey } from "vite/module-runner";


export const createCourse = async (course) => {
  // 1 Create the course
  const response = await axios.post("http://localhost:5000/courses", {
    name: course.name,
    category: course.category,
    videoUrls: course.videoUrls,
    pdfUrls: course.pdfUrls,
    description: course.description,
    enrolledUsers: course.enrolledUsers || [], // include this
  });

  const newCourse = response.data;

  //  Create a notification for users
  await axios.post("http://localhost:5000/notifications", {
    message: `New course '${newCourse.name}' has been added!`,
    isRead: false,
  });

  return newCourse;
};



export const getAllCourse = async () => {
  const response = await axios.get("http://localhost:5000/courses");
  return response.data;
};

export const getCourseById = async (id) => {
  const response = await axios.get(`http://localhost:5000/courses/${id}`);
  return response.data;
};
export const deleteById = async (id) => {
  try {
    const response = await axios.delete(`http://localhost:5000/courses/${id}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const updateCourse = async (id, course) => {
  try {
    const response = await axios.patch(
      `http://localhost:5000/courses/${id}`,
      course
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const enrollCourse = async (courseId, userEmail) => {
  // 1️ Get the course
  const courseRes = await axios.get(`http://localhost:5000/courses/${courseId}`);
  const course = courseRes.data;

  // Ensure enrolledUsers exists
  if (!course.enrolledUsers) course.enrolledUsers = [];

  // Add user if not already enrolled
  if (!course.enrolledUsers.includes(userEmail)) {
    course.enrolledUsers.push(userEmail);
    await axios.patch(`http://localhost:5000/courses/${courseId}`, {
      enrolledUsers: course.enrolledUsers,
    });
  }

  // 2️ Get the user
  const usersRes = await axios.get(`http://localhost:5000/users`);
  const user = usersRes.data.find(u => u.email === userEmail);

  // Ensure enrolledCourses exists
  if (!user.enrolledCourses) user.enrolledCourses = [];

  // Add course to user if not already present
  if (!user.enrolledCourses.includes(courseId)) {
    user.enrolledCourses.push(courseId);
    await axios.patch(`http://localhost:5000/users/${user.id}`, {
      enrolledCourses: user.enrolledCourses,
    });
  }
};

export const unenrollCourse = async (courseId, userEmail) => {
  // 1️⃣ Remove user from course
  const courseRes = await axios.get(`http://localhost:5000/courses/${courseId}`);
  const course = courseRes.data;
  course.enrolledUsers = course.enrolledUsers.filter(email => email !== userEmail);
  await axios.patch(`http://localhost:5000/courses/${courseId}`, {
    enrolledUsers: course.enrolledUsers
  });

  // 2️⃣ Remove course from user
  const usersRes = await axios.get(`http://localhost:5000/users`);
  const user = usersRes.data.find(u => u.email === userEmail);
  if (user?.enrolledCourses) {
    user.enrolledCourses = user.enrolledCourses.filter(id => id !== courseId);
    await axios.patch(`http://localhost:5000/users/${user.id}`, {
      enrolledCourses: user.enrolledCourses
    });
  }
};
