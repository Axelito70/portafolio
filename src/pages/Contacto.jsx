import React, { useState } from "react";

const Contacto = () => {
  const [form, setForm] = useState({
    nombre: "",
    correo: "",
    mensaje: "",
  });

  const [success, setSuccess] = useState(false);

  const validarEmail = (correo) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(correo);
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validarEmail(form.correo)) {
      alert("Correo inválido");
      return;
    }

    const data = JSON.parse(localStorage.getItem("mensajesContacto")) || [];
    data.push(form);
    localStorage.setItem("mensajesContacto", JSON.stringify(data));

    setSuccess(true);

    setForm({
      nombre: "",
      correo: "",
      mensaje: "",
    });

    setTimeout(() => setSuccess(false), 2500);
  };

  return (
    <div className="container page-content mt-4 mb-5">

      <h2 className="fw-bold">Contacto</h2>

      {success && (
        <div className="alert alert-success mt-3">
          ¡Tu mensaje fue enviado correctamente!
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-3">

        <div className="mb-3">
          <label className="fw-semibold">Nombre:</label>
          <input
            type="text"
            name="nombre"
            className="form-control"
            value={form.nombre}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="fw-semibold">Correo:</label>
          <input
            type="email"
            name="correo"
            className="form-control"
            value={form.correo}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="fw-semibold">Mensaje:</label>
          <textarea
            name="mensaje"
            className="form-control"
            value={form.mensaje}
            onChange={handleChange}
            rows="4"
            required
          ></textarea>
        </div>

        <button className="btn btn-primary" type="submit">
          Enviar
        </button>
      </form>
    </div>
  );
};

export default Contacto;
