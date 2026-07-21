import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <NavLink to="/" className={({ isActive }) => (isActive ? "active" : "")}>
        Home
      </NavLink>

      <NavLink
        to="/student"
        className={({ isActive }) => (isActive ? "active" : "")}
      >
        Student
      </NavLink>

      <NavLink
        to="/course"
        className={({ isActive }) => (isActive ? "active" : "")}
      >
        Course
      </NavLink>

      <NavLink
        to="/about"
        className={({ isActive }) => (isActive ? "active" : "")}
      >
        About
      </NavLink>

      <NavLink
        to="/contact"
        className={({ isActive }) => (isActive ? "active" : "")}
      >
        Contact
      </NavLink>
    </nav>
  );
}

export default Navbar;

{
  /* <NavLink to="/" className={({ isActive }) => (isActive ? "active" : "")}>
  Home
</NavLink> */
}
