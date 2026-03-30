import { Outlet } from "react-router-dom";
import Header from "./Header";
import UserCourses from "../../pages/frontend/UserCourses";
import UserSideBar from "./UserSideBar";

const  Layout = ()=>{
return(
    <>
    <div className="layout"> 
        <Header/>
        <div className="user-main-content">
             <div className="user-sidebar">
           <UserSideBar/>
          </div>
         <Outlet/>
        </div>
    </div>
    </>
);
};
export default Layout;