import { useState } from "react";
import React from "react";
import "./App.css";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import AdminLayout from "./components/backend/AdminLayout";
import ManageCourses from "./pages/backend/ManageCourses";
import ManageStudents from "./pages/backend/ManageStudents";
import CourseForm from "./pages/backend/CourseForm";
import ViewCourses from "./pages/backend/ViewCourses";
import Layout from "./components/frontend/Layout";
import Home from "./components/frontend/Home";
import Signup from "./pages/backend/Signup";
import Login from "./pages/backend/Login";
import UserCourses from "./pages/frontend/UserCourses";
import MyCourses from "./pages/frontend/MyCourses";
import Dashboard from "./pages/backend/DashBoard";
import EditProfile from "./pages/backend/EditProfile";
import Profile from "./pages/backend/profile";
import StudentEnrolls from "./pages/backend/StudentEnrolls";
import { ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import EditMyProfile from "./pages/frontend/EditMyProfile";
import MyProfile from "./pages/frontend/MyProfile";

function App() {
  // Check if user is logged in
  const isLoggedIn = !!localStorage.getItem("AUTH_TOKEN");

  return (
    <>
      <BrowserRouter>
        <Routes>
          {/* Admin routes */}
          <Route path="/admin" element={ <AdminLayout /> }>
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="course" element={<ManageCourses />} />
            <Route path="course/form" element={<CourseForm />} />
            <Route path="course/edit/:id" element={<CourseForm />} />
            <Route path="course/view/:id" element={<ViewCourses />} />
            <Route path="user" element={<ManageStudents />} />
            <Route path="enroll/:id" element={<StudentEnrolls />} />
            <Route path="profile" element={<Profile />} />
            <Route path="profile/edit/:id" element={<EditProfile />} />
          </Route>

          {/* User routes */}
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="signup" element={<Signup />} />
            <Route path="login" element={<Login />} />
            <Route path="course" element={<UserCourses />} />
            <Route path="enroll" element={<MyCourses />} />
            <Route path="profile" element={<MyProfile />} />
            <Route path="profile/edit/:id" element={<EditMyProfile />} />
          </Route>
        </Routes>
      </BrowserRouter>
      <ToastContainer   autoClose={2000} />
    </>
  );
}

export default App;
