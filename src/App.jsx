//import { usePage } from "./layout/PageContext";

// import Register from "./auth/Register";
// import Login from "./auth/Login";
import ActivitiesPage from "./activities/ActivitiesPage";
import ActivityDetail from "./activities/ActivityDetail";
// import Error404 from "./Error404.jsx";

// import { Outlet } from "react-router";
import { createRoot } from "react-dom/client";
import "./index.css";
//import App from "./App.jsx";
import Layout from "./layout/Layout";

import { AuthProvider } from "./auth/AuthContext";
import { ApiProvider } from "./api/ApiContext";
//import { PageProvider } from "./layout/PageContext";
import { BrowserRouter, Routes, Route } from "react-router";
import Navbar from "./layout/Navbar.jsx";
import Register from "./auth/Register.jsx";
import Login from "./auth/Login.jsx";
import { Outlet } from "react-router";



/*
 * Fitness Trackr is a platform where fitness enthusiasts can share their workouts and
 * discover new routines. Anyone can browse the site and make an account, and users with an
 * account will be able to upload and manage their own activities.
 */
export default function App() {
  // const { page } = Outlet();

  // if (page === "register") return <Register />;
  // if (page === "login") return <Login />;
  // if (page === "activities") return <ActivitiesPage />;

  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<ActivitiesPage />} />
        <Route path="/activities" element={<ActivitiesPage />} />
        <Route path="/activities/:id" element={<ActivityDetail />} />
        <Route path="/Register" element={<Register />} />
        <Route path="/Login/" element={<Login />} />
        
      </Routes>
    </BrowserRouter>
  );
}
