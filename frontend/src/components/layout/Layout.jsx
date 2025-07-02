import { Outlet } from "react-router-dom";
import Navbar from "../Navbar";
import Footer from "../Footer";

const Layout = () => {
  return (
    <div className="bg-white dark:bg-[#1A1A1A] dark:text-white">
    <Navbar />
    <main className="pt-6">
      <Outlet />
    </main>
    <Footer />
  </div>
  );
};

export default Layout;
