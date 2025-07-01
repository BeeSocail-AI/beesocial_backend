import { Outlet } from "react-router-dom";
import Navbar from "../Navbar";
import Footer from "../Footer";

const Layout = () => {
  return (
    <div>
    <Navbar />
    <main className="min-h-screen w-full flex flex-col items-center justify-center bg-red-300">
      <Outlet />
    </main>
    <Footer />
  </div>
  );
};

export default Layout;
