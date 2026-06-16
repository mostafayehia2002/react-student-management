import { Link } from "react-router-dom";

function AuthPage() {
  return (
    <div
      className="container d-flex justify-content-center align-items-center"
      style={{ minHeight: "100vh" }}
    >
      <div className="col-md-6 col-lg-5">
        {/* HEADER CARD */}
        <div className="card shadow border-0 mb-3">
          <div className="card-body text-center p-4">
            <h3 className="fw-bold">Student System</h3>
            <p className="text-muted mb-3">Welcome, choose an option</p>

            <div className="d-flex gap-2 justify-content-center">
              <Link className="btn btn-outline-primary" to="/login">
                Login
              </Link>
              <Link className="btn btn-outline-secondary" to="/register">
                Register
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AuthPage;
