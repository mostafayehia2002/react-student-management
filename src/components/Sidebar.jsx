import { NavLink } from "react-router-dom";

function Sidebar() {
  const linkClass = ({ isActive }) =>
    `d-block p-2 rounded text-decoration-none text-white mb-3 ${
      isActive ? "bg-primary" : "bg-secondary"
    }`;

  return (
    <div
      className="bg-dark text-white p-4 rounded-4 shadow d-flex flex-column"
      style={{ minHeight: "500px" }}
    >
      <h3 className="mb-4 text-center">Dashboard</h3>

      <ul className="list-unstyled m-0">
        <li>
          <NavLink to="home" end className={linkClass}>
            👨‍🎓 Home
          </NavLink>
        </li>
        <li>
          <NavLink to="students" end className={linkClass}>
            👨‍🎓 Students
          </NavLink>
        </li>

        <li>
          <NavLink to="students/create" end className={linkClass}>
            📌 Add Student
          </NavLink>
        </li>
      </ul>
    </div>
  );
}

export default Sidebar;
