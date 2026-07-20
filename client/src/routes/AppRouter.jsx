import { createBrowserRouter } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";

import Home from "../pages/Home/Home";
import Courses from "../pages/Courses/Courses";
import About from "../pages/About/About";
import Contact from "../pages/Contact/Contact";
import Instructors from "../pages/Instructors/Instructors";
import NotFound from "../pages/NotFound/NotFound";
import AuthLayout from "../components/auth/AuthLayout";
import Login from "../pages/Auth/Login";
import Register from "../pages/Auth/Register";
const router = createBrowserRouter([
  {
  path: "/",
  element: <AuthLayout />,
  children: [
    {
      path: "login",
      element: <Login />,
      
    },
    {
      path: "register",
      element: <Register />,
    }
  ],
},
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "courses",
        element: <Courses />,
      },
      {
        path: "about",
        element: <About />,
      },
      {
        path: "contact",
        element: <Contact />,
      },
      {
        path: "instructors",
        element: <Instructors />,
      },
    ],
  },

  {
    path: "*",
    element: <NotFound />,
  },
]);

export default router;