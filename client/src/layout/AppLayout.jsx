import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import { Outlet } from "react-router"
const AppLayout = () => {
  return (
    <>
          <Navbar />
          <Outlet />
          <Footer/>
    </>
  );
};

export default AppLayout;