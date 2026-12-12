import React from "react";
import { Outlet } from "react-router-dom";
import Siderbar from "./Siderbar.jsx";
import Navbar from "./Navbar.jsx";

export default function Layout() {
  return (
    <div className="app-layout">
      <Siderbar />
      <div className="main-content">
        <Navbar />
        <main>
          <Outlet />
        </main>
      </div>
    </div>
  );
}