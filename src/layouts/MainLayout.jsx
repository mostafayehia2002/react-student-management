import Navbar from "../components/navbar";
import Header from "../components/header";
import Sidebar from "../components/sidebar";
import Footer from "../components/footer";
import { Outlet } from "react-router-dom";
function MainLayout() {
  return (
    <>
      <div className="bg-light">
        <Navbar />
        <div className="container-fluid py-4 px-5">
          <Header />
          <div className="row g-4">
            <div className="col-md-3">
              <Sidebar />
            </div>
            <div className="col-md-9">
              <Outlet />
            </div>
          </div>
        </div>
        <Footer />
      </div>
    </>
  );
}

export default MainLayout;
