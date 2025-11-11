import { NavLink, Outlet } from "react-router-dom";

export default function About(){
  return(
    <div>
      <h2>About Us</h2>
      <p>Learn more:</p>
      <div className="subnav">
        <NavLink to="team" className={({isActive}) => isActive ? "active" : ""}>Team</NavLink>
        <NavLink to="company" className={({isActive}) => isActive ? "active" : ""}>Company</NavLink>
      </div>
      <Outlet />
    </div>
  );
}
