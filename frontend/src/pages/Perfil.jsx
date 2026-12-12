import React from "react";
import { Link } from "react-router-dom";

export default function Perfil() {
  return (
    <div className="page">
      <p className="eyebrow"><span /> TU ESPACIO</p>
      <h1>Mi <em>perfil.</em></h1>
      <div className="empty-state">
        <span aria-hidden="true">✳</span>
        <h2>Tu perfil todavía no está disponible</h2>
        <p>Cuando esté listo el inicio de sesión, vas a poder ver tu perfil acá.</p>
        <Link to="/">Volver al inicio →</Link>
      </div>
    </div>
  );
}