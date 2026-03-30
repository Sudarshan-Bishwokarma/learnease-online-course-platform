import { NavLink } from "react-router-dom";
const UserSideBar = ()=>{
 return(
    <>
     <div className="user-sidebar">
 <ul style={{ listStyleType: "none", padding: 0, margin: 0 }}>
        <li><NavLink to={'/course'}> All Courses</NavLink></li>
        <li><NavLink to={'/enroll'}>My Courses</NavLink></li>
        
     </ul>
     </div>
    </>
 );
};
export default UserSideBar;