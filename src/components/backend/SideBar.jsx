import { NavLink } from "react-router-dom";

const SideBar = ()=>{
return(
    <>
    <div className="admin-sidebar">
     <ul style={{ listStyleType: "none", padding: 0, margin: 0 }}>
        <li><NavLink to={'/admin/dashboard'}>Dashboard</NavLink></li>
        <li><NavLink to={'/admin/course'}>Manage Courses</NavLink></li>
        <li><NavLink to={'/admin/user'}>Manage Students</NavLink></li>
        
        
     </ul>
    </div>
    </>
);
};
export default SideBar;