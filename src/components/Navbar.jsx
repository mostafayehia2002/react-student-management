import { NavLink } from "react-router-dom";

function Navbar() {
  const linkClass = ({ isActive }) =>
    `nav-link px-3 ${isActive ? "text-warning fw-bold" : "text-white"}`;

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">
      <NavLink className="navbar-brand fw-bold" to="/">
        🎓 Student Manager
      </NavLink>

      <div className="ms-auto d-flex align-items-center">
        <NavLink to="home" end className={linkClass}>
          Home
        </NavLink>

        {/* <NavLink to="/about" className={linkClass}>
          About
        </NavLink> */}
      </div>
    </nav>
  );
}

export default Navbar;
