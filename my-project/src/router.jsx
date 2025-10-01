import React from "react";
import { createBrowserRouter } from "react-router-dom";
import App from "./App";
import Home from "./pages/Home";
import About from "./pages/About";
import Project from "./pages/Project";
import Contato from "./pages/Contato";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/about", element: <About /> },
      { path: "/projects", element: <Project /> },
      { path: "/contato", element: <Contato /> },
    ],
  },
]);

export default router;
