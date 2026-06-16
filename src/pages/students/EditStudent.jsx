import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useParams } from "react-router-dom";
import Swal from "sweetalert2";
import studentService from "../../services/studentService";

function EditStudent() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [formData, setFormData] = useState({
    name: "",
    age: "",
    major: "",
    level: "",
  });

  useEffect(() => {
    async function fetchStudentData(id) {
      try {
        const response = await studentService.getStudent(id);
        const student = response.data;

        setFormData({
          name: student.name,
          age: student.age,
          major: student.major,
          level: student.level,
        });
      } catch (error) {
        console.error("Error fetching student data:", error.message);
      }
    }
    fetchStudentData(id);
  }, [id]);

  const [errors, setErrors] = useState({});
  const validateField = (name, value) => {
    switch (name) {
      case "name":
        return value.trim() === "" ? "Name is required" : "";

      case "age":
        return value < 16 ? "Age must be at least 16" : "";

      case "major":
        return value.trim() === "" ? "Major is required" : "";

      case "level":
        return value.trim() === "" ? "Level is required" : "";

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

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {
      name: validateField("name", formData.name),
      age: validateField("age", formData.age),
      major: validateField("major", formData.major),
      level: validateField("level", formData.level),
    };

    setErrors(newErrors);
    const hasErrors = Object.values(newErrors).some((err) => err);

    if (hasErrors) {
      alert("Please fix the errors before submitting.");
      return;
    }
    updateStudent({ ...formData }, id);
  };

  async function updateStudent(student, id) {
    try {
      const response = await studentService.updateStudent(id, student);
      console.log("Student updated:", response);
      const result = await Swal.fire({
        title: "Student updated successfully!",
        text: "Do you want to update another student?",
        icon: "success",
        showCancelButton: true,
        confirmButtonColor: "#d33",
        cancelButtonColor: "#6c757d",
        confirmButtonText: "Yes, update another!",
        cancelButtonText: "Cancel",
      });
      console.log(result);
      if (!result.isConfirmed) return;
      navigate("/students");
    } catch (error) {
      console.error("Error updating student:", error.message);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mb-5">
      <input
        className="form-control mb-2"
        type="text"
        name="name"
        placeholder="Student Name"
        value={formData.name}
        onChange={handleChange}
      />
      <p>{errors.name}</p>

      <input
        className="form-control mb-2"
        type="number"
        name="age"
        placeholder="Age"
        value={formData.age}
        onChange={handleChange}
      />
      <p>{errors.age}</p>

      <input
        className="form-control mb-2"
        type="text"
        name="major"
        placeholder="Major"
        value={formData.major}
        onChange={handleChange}
      />
      <p>{errors.major}</p>

      <input
        className="form-control mb-2"
        type="text"
        name="level"
        placeholder="Level"
        value={formData.level}
        onChange={handleChange}
      />
      <p>{errors.level}</p>

      <button className="btn btn-primary">Update Student</button>
    </form>
  );
}

export default EditStudent;
