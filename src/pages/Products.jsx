import { NavLink, Outlet } from "react-router-dom";

export default function Products(){
  return(
    <div>
      <h2>Products</h2>
      <p>Select a product category:</p>
      <div className="subnav">
        <NavLink to="mobile" className={({isActive}) => isActive ? "active" : ""}>Mobile</NavLink>
        <NavLink to="laptop" className={({isActive}) => isActive ? "active" : ""}>Laptop</NavLink>
      </div>
      <Outlet />
    </div>
  );
}
