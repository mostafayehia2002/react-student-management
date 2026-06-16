import StudentCard from "../../components/StudentCard";
import SpannerLoading from "../../components/SpannerLoading";
import AlertError from "../../components/AlertError";
import { useState, useEffect, useCallback } from "react";
import Swal from "sweetalert2";
import studentService from "../../services/studentService";

function Students() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  // Fetch students from API
  const loadStudents = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await studentService.getStudents();
      setStudents(response.data);
    } catch (err) {
      setError({
        message: "Failed to load students " + err.message,
        retry: loadStudents,
      });
    } finally {
      setLoading(false);
    }
  }, []);

  // Delete student by ID
  async function handleDelete(id) {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#6c757d",
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "Cancel",
    });
    console.log(result);
    if (!result.isConfirmed) return;
    try {
      await studentService.deleteStudent(id);

      setStudents((prev) => prev.filter((student) => student.id !== id));
    } catch (error) {
      console.error("Delete failed:", error);
    }
  }
  useEffect(() => {
    loadStudents();
  }, [loadStudents]);
  // Render loading
  if (loading) return <SpannerLoading />;
  // Render error
  if (error) return <AlertError error={error} />;
  // Render students
  return (
    <div className="row">
      {students.map((student) => (
        <StudentCard
          key={student.id}
          id={student.id}
          name={student.name}
          age={student.age}
          major={student.major}
          level={student.level}
          onDelete={handleDelete}
        />
      ))}
    </div>
  );
}

export default Students;
