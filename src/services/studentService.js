import api from "../api/axios";

const studentService = {
  getStudents() {
    return api.get("/students");
  },

  getStudent(id) {
    return api.get(`/students/${id}`);
  },

  createStudent(data) {
    return api.post("/students", data);
  },

  updateStudent(id, data) {
    return api.put(`/students/${id}`, data);
  },

  deleteStudent(id) {
    return api.delete(`/students/${id}`);
  },
};

export default studentService;