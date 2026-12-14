import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4 mb-4">
      <div className="container-fluid">
        <Link className="navbar-brand fw-bold" to="/">
          Employee System
        </Link>
        <div className="d-flex align-items-center gap-3 ms-auto">
          <Link className="nav-link text-light" to="/">
            Home Directory
          </Link>
          <Link className="btn btn-outline-light btn-sm" to="/employee/create">
            + Create Employee
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
