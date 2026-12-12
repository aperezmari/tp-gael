import React from "react";
import { NavLink } from "react-router-dom";

function Icon({ children }) {
  return (
    <svg
      className="nav-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

export default function Siderbar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <span className="brand-icon" aria-hidden="true">✦</span>
        <div>
          <span className="brand-name">hobby club</span>
          <span className="brand-subtitle">Un lugar para conectar</span>
        </div>
      </div>

      <nav className="navigation" aria-label="Navegación principal">
        <p className="nav-heading">MENÚ PRINCIPAL</p>
        <NavLink to="/" end className={({ isActive }) => `nav-item${isActive ? " active" : ""}`}>
          <Icon><path d="m3 10 9-7 9 7" /><path d="M5 9v11h14V9M9 20v-6h6v6" /></Icon>
          Home
        </NavLink>
        <NavLink to="/users" className={({ isActive }) => `nav-item${isActive ? " active" : ""}`}>
          <Icon><circle cx="9" cy="8" r="3" /><path d="M3 20v-2a6 6 0 0 1 12 0v2M16 5a3 3 0 0 1 0 6M18 14a5 5 0 0 1 3 4.6V20" /></Icon>
          Users
        </NavLink>

        <p className="nav-heading nav-heading-secondary">EXPLORAR</p>
        <button className="nav-item" type="button" disabled>
          <Icon><circle cx="12" cy="12" r="9" /><path d="m15.5 8.5-2 5-5 2 2-5 5-2Z" /></Icon>
          Descubrir
          <span className="coming-soon">Pronto</span>
        </button>
        <button className="nav-item" type="button" disabled>
          <Icon><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z" /></Icon>
          Favoritos
          <span className="coming-soon">Pronto</span>
        </button>
      </nav>

      <div className="sidebar-note">
        <span aria-hidden="true">✳</span>
        <p>Siempre hay algo nuevo por descubrir.</p>
      </div>
      <p className="sidebar-footer">HECHO PARA COMPARTIR ♡</p>
    </aside>
  );
}