import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="page">
      <p className="eyebrow"><span /> TU ESPACIO CREATIVO</p>
      <h1>Un hobby puede ser<br /><em>el comienzo de todo.</em></h1>
      <p className="page-description">
        Un espacio para compartir lo que te gusta y conectar con personas que disfrutan de lo mismo.
      </p>
      <Link className="primary-link" to="/users">Conocer usuarios <span aria-hidden="true">→</span></Link>

      <div className="hobby-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">UN POCO DE INSPIRACIÓN</p>
            <h2>Hay un mundo por descubrir</h2>
          </div>
          <span className="section-sparkle" aria-hidden="true">✳</span>
        </div>
        <div className="hobby-cards">
          <article className="hobby-card art"><span aria-hidden="true">✿</span><h3>Crear</h3><p>Dejá volar tu imaginación.</p></article>
          <article className="hobby-card outdoors"><span aria-hidden="true">☼</span><h3>Explorar</h3><p>Encontrá nuevas aventuras.</p></article>
          <article className="hobby-card music"><span aria-hidden="true">♫</span><h3>Disfrutar</h3><p>Hacé más de lo que amás.</p></article>
        </div>
      </div>
    </div>
  );
}