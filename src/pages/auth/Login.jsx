import { useState } from "react";
import SpannerLoading from "../../components/SpannerLoading";
function Login() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validateField = (name, value) => {
    switch (name) {
      case "email":
        return value.trim() === "" ? "Email is required" : "";
      case "password":
        if (value.trim() === "") {
          return "Password is required";
        }

        if (value.trim().length < 6) {
          return "Password must be at least 6 characters";
        }

        return "";

      default:
        return "";
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    setErrors((prev) => ({
      ...prev,
      [name]: validateField(name, value),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      const newErrors = {
        email: validateField("email", formData.email),
        password: validateField("password", formData.password),
      };
      setErrors(newErrors);
      const hasErrors = Object.values(newErrors).some((err) => err);
      if (hasErrors) {
        alert("Please fix the errors before submitting.");
        return;
      }

      // هنا هتنادي Laravel API
      console.log(formData);

      /*
      const response = await authService.login(formData);

      localStorage.setItem(
        "token",
        response.data.token
      );
      */
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };
  // Render loading
  if (loading) return <SpannerLoading />;
  return (
    <div className="container">
      <div
        className="row justify-content-center align-items-center"
        style={{ minHeight: "100vh" }}
      >
        <div className="col-md-6 col-lg-4">
          <div className="card shadow border-0">
            <div className="card-body p-4">
              <div className="text-center mb-4">
                <h2 className="fw-bold">Login</h2>
                <p className="text-muted">Student Management System</p>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label" htmlFor="email">
                    Email
                  </label>

                  <input
                    className={`form-control ${
                      errors.email ? "is-invalid" : ""
                    }`}
                    type="email"
                    name="email"
                    id="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                  />

                  <div className="invalid-feedback">{errors.email}</div>
                </div>

                <div className="mb-4">
                  <label className="form-label" htmlFor="password">
                    Password
                  </label>

                  <input
                    className={`form-control ${
                      errors.password ? "is-invalid" : ""
                    }`}
                    type="password"
                    name="password"
                    id="password"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                  />

                  <div className="invalid-feedback">{errors.password}</div>
                </div>

                <button
                  type="submit"
                  className="btn btn-primary w-100"
                  disabled={loading}
                >
                  {loading ? "Loading..." : "Login"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
