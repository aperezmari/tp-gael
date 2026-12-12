import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { getUsers } from "../services/user.services.js";

export function filterUsers(users, search) {
  const normalizedSearch = search.trim().toLocaleLowerCase();
  return users.filter((user) =>
    `${user.firstName} ${user.lastName}`.toLocaleLowerCase().includes(normalizedSearch)
  );
}

export default function Users() {
  const [searchParams] = useSearchParams();
  const search = (searchParams.get("q") || "").trim();
  const [users, setUsers] = useState([]);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    const controller = new AbortController();
    getUsers(controller.signal)
      .then((data) => {
        if (!Array.isArray(data)) throw new Error("La respuesta de usuarios no es válida");
        setUsers(data);
        setStatus("ready");
      })
      .catch((error) => {
        if (controller.signal.aborted) return;
        console.error("No se pudieron cargar los usuarios:", error);
        setStatus("error");
      });
    return () => controller.abort();
  }, []);

  const filteredUsers = filterUsers(users, search);

  return (
    <div className="page">
      <p className="eyebrow"><span /> NUESTRA COMUNIDAD</p>
      <h1>Todo es mejor <em>en compañía.</em></h1>
      <p className="page-description">
        Este es el espacio para conocer a otras personas y compartir intereses.
      </p>
      <section className="users-results" aria-live="polite">
        {status === "loading" && <p>Cargando usuarios...</p>}
        {status === "error" && <p role="alert">No se pudieron cargar los usuarios. Revisá que la API esté funcionando y volvé a intentar.</p>}
        {status === "ready" && filteredUsers.length === 0 && (
          <p>{search ? `No encontramos usuarios para "${search}".` : "Todavía no hay usuarios registrados."}</p>
        )}
        {status === "ready" && filteredUsers.length > 0 && (
          <>
            <h2>{search ? `Resultados para "${search}"` : "Usuarios"}</h2>
            <ul className="user-list">
              {filteredUsers.map((user) => (
                <li key={user.IdUser} className="user-card">
                  <span className="user-avatar" aria-hidden="true">{user.firstName.charAt(0).toUpperCase()}</span>
                  <span>{user.firstName} {user.lastName}</span>
                </li>
              ))}
            </ul>
          </>
        )}
      </section>
    </div>
  );
}