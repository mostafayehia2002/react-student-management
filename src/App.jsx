import Students from "./pages/students/Students";
import CreateStudent from "./pages/students/CreateStudent";
import EditStudent from "./pages/students/EditStudent";
import Home from "./pages/Home";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import AuthPage from "./pages/auth/AuthPage";
import MainLayout from "./layouts/mainlayout";
import { Routes, Route } from "react-router-dom";

function App() {
  return (
    <Routes>
      <Route path="/" element={<AuthPage />} />
      <Route path="login" element={<Login />} />
      <Route path="register" element={<Register />} />
      <Route element={<MainLayout />}>
        <Route path="home" element={<Home />} />
        <Route path="students">
          <Route index element={<Students />} />
          <Route path="create" element={<CreateStudent />} />
          <Route path="edit/:id" element={<EditStudent />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default App;
