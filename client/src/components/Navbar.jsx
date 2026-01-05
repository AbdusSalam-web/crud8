import { NavLink } from "react-router"
const Navbar = () => {
  return (
    <>
      <nav>
        <div className="logo">
          <NavLink to="/">Company Logo</NavLink>
        </div>
        <div>
          <NavLink to="/">Home</NavLink>
          <NavLink to="/add">Add</NavLink>
        </div>
      </nav>
    </>
  );
};

export default Navbar;