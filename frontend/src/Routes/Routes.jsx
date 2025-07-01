import { createBrowserRouter } from "react-router-dom";
import HomePage from "../Pages/HomePage";
import LoginPage from "../Pages/LoginPage";
import Layout from "../components/layout/Layout";
import NotFoundPage from "../Pages/NotFoundPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <HomePage /> },
    ],
  },
  {
    path: "/login",
    element: <LoginPage />, 
  },
  {
    path: "*", 
    element: <NotFoundPage />,
  },
]);

export default router;
