import React from "react";
import { Outlet } from "react-router-dom";
import Header from "./Header";
import SideBar from "./SideBar";

const AdminLayout = () => {
  return (
    <>
      <div className="admin-layout">
        <Header />
        <div className="row-main-wrapper">
          <div className="admin-sidebar">
            <SideBar />
          </div>
          <div className="main-content">
            <Outlet />
          </div>
        </div>
      </div>
    </>
  );
};
export default AdminLayout;
