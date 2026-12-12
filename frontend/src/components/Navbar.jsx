import React from "react";
import { NavLink, useLocation, useNavigate, useSearchParams } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const search = location.pathname === "/users" ? searchParams.get("q") || "" : "";

  function handleSearch(event) {
    event.preventDefault();
    const query = new FormData(event.currentTarget).get("q").trim();
    const params = new URLSearchParams();
    if (query) params.set("q", query);
    navigate({ pathname: "/users", search: params.toString() });
  }

  return (
    <header className="topbar">
      <form className="search-form" role="search" action="/users" onSubmit={handleSearch} key={search}>
        <label className="visually-hidden" htmlFor="user-search">Buscar usuarios por nombre</label>
        <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <circle cx="11" cy="11" r="7" />
          <path d="m16 16 4 4" strokeLinecap="round" />
        </svg>
        <input id="user-search" type="search" name="q" defaultValue={search} placeholder="Buscar usuarios..." />
        <button type="submit">Buscar</button>
      </form>
      <nav className="topbar-links" aria-label="Navegación superior">
        <NavLink to="/" end className={({ isActive }) => `topbar-link${isActive ? " active" : ""}`}>
          Inicio
        </NavLink>
        <NavLink to="/perfil" className={({ isActive }) => `topbar-link profile-link${isActive ? " active" : ""}`}>
          <span className="profile-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              <circle cx="12" cy="8" r="3" />
              <path d="M5 20v-1a7 7 0 0 1 14 0v1" />
            </svg>
          </span>
          Mi perfil
        </NavLink>
      </nav>
    </header>
  );
}