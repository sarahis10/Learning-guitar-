import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./components/Layout";
import Index from "./landing/Index";
import Gallery from "./landing/Gallery";
import About from "./landing/About";
import Contact from "./landing/Contact";
import SignUp from "./landing/SignUp";
import Login from "./landing/Login";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Index />
      },
      {
        path:"gallery",
        element: <Gallery />
      },
      {
        path:"about",
        element: <About />
      },
      {
        path:"contact",
        element: <Contact />
      },
      {
        path:"signup",
        element: <SignUp />
      },
      {
        path:"login",
        element: <Login />
      },
    ],
  },
]);

const App = () => {
  return <RouterProvider router={router} />;
};

export default App;