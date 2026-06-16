import { useState } from "react";
import SpannerLoading from "../../components/SpannerLoading";

function Register() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    password_confirmation: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validateField = (name, value) => {
    switch (name) {
      case "name":
        return value.trim() === "" ? "Name is required" : "";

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

      case "password_confirmation":
        return value.trim() === "" ? "Confirm password is required" : "";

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
        name: validateField("name", formData.name),
        email: validateField("email", formData.email),
        password: validateField("password", formData.password),
        password_confirmation: validateField(
          "password_confirmation",
          formData.password_confirmation,
        ),
      };

      // check password match
      if (formData.password !== formData.password_confirmation) {
        newErrors.password_confirmation = "Passwords do not match";
      }

      setErrors(newErrors);

      const hasErrors = Object.values(newErrors).some((err) => err);

      if (hasErrors) {
        setLoading(false);
        return;
      }

      // هنا هتنادي Laravel API
      console.log(formData);

      /*
      const response = await authService.register(formData);

      localStorage.setItem("token", response.data.token);
      */
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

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
                <h2 className="fw-bold">Register</h2>
                <p className="text-muted">Create new account</p>
              </div>

              <form onSubmit={handleSubmit}>
                {/* NAME */}
                <div className="mb-3">
                  <label className="form-label">Name</label>

                  <input
                    className={`form-control ${
                      errors.name ? "is-invalid" : ""
                    }`}
                    type="text"
                    name="name"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={handleChange}
                  />

                  <div className="invalid-feedback">{errors.name}</div>
                </div>

                {/* EMAIL */}
                <div className="mb-3">
                  <label className="form-label">Email</label>

                  <input
                    className={`form-control ${
                      errors.email ? "is-invalid" : ""
                    }`}
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                  />

                  <div className="invalid-feedback">{errors.email}</div>
                </div>

                {/* PASSWORD */}
                <div className="mb-3">
                  <label className="form-label">Password</label>

                  <input
                    className={`form-control ${
                      errors.password ? "is-invalid" : ""
                    }`}
                    type="password"
                    name="password"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                  />

                  <div className="invalid-feedback">{errors.password}</div>
                </div>

                {/* CONFIRM PASSWORD */}
                <div className="mb-4">
                  <label className="form-label">Confirm Password</label>

                  <input
                    className={`form-control ${
                      errors.password_confirmation ? "is-invalid" : ""
                    }`}
                    type="password"
                    name="password_confirmation"
                    placeholder="Confirm your password"
                    value={formData.password_confirmation}
                    onChange={handleChange}
                  />

                  <div className="invalid-feedback">
                    {errors.password_confirmation}
                  </div>
                </div>

                {/* BUTTON */}
                <button
                  type="submit"
                  className="btn btn-success w-100"
                  disabled={loading}
                >
                  {loading ? "Loading..." : "Register"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Register;
