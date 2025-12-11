import React, { useEffect, useState } from "react";

const AdminMensajes = () => {
  const [mensajes, setMensajes] = useState([]);
  const [auth, setAuth] = useState(false);
  const [password, setPassword] = useState("");

  const PASSWORD_ADMIN = "Bellota20";

  useEffect(() => {
    cargarMensajes();
  }, []);

  const cargarMensajes = () => {
    const data = JSON.parse(localStorage.getItem("mensajesContacto")) || [];
    setMensajes(data);
  };

  const handleLogin = () => {
    if (password === PASSWORD_ADMIN) {
      setAuth(true);
    } else {
      alert("Contraseña incorrecta");
    }
  };

  const eliminarMensaje = (index) => {
    const nuevo = mensajes.filter((_, i) => i !== index);
    setMensajes(nuevo);
    localStorage.setItem("mensajesContacto", JSON.stringify(nuevo));
  };

  const borrarTodo = () => {
    if (window.confirm("¿Deseas eliminar todos los mensajes?")) {
      setMensajes([]);
      localStorage.removeItem("mensajesContacto");
    }
  };

  if (!auth) {
    return (
      <div className="container page-content mt-5" style={{ maxWidth: "400px" }}>
        <h3 className="mb-3 text-center fw-bold">Panel de Administración</h3>

        <label className="fw-semibold">Contraseña:</label>
        <input
          type="password"
          className="form-control mb-3"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Ingresa la contraseña"
        />

        <button className="btn btn-primary w-100" onClick={handleLogin}>
          Entrar
        </button>
      </div>
    );
  }

  return (
    <div className="container page-content mt-4">
      <h2 className="mb-3 fw-bold">📩 Mensajes Recibidos</h2>

      {mensajes.length === 0 ? (
        <div className="alert alert-warning">No hay mensajes guardados.</div>
      ) : (
        <>
          <table className="table table-bordered table-striped">
            <thead className="table-dark">
              <tr>
                <th>#</th>
                <th>Nombre</th>
                <th>Correo</th>
                <th>Mensaje</th>
                <th>Acciones</th>
              </tr>
            </thead>

            <tbody>
              {mensajes.map((m, index) => (
                <tr key={index}>
                  <td>{index + 1}</td>
                  <td>{m.nombre}</td>
                  <td>{m.correo}</td>
                  <td style={{ whiteSpace: "pre-wrap" }}>{m.mensaje}</td>
                  <td>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => eliminarMensaje(index)}
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <button className="btn btn-danger mt-3" onClick={borrarTodo}>
            Borrar todos los mensajes
          </button>
        </>
      )}
    </div>
  );
};

export default AdminMensajes;
