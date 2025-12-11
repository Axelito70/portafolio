import React from "react";
import { Link } from "react-router-dom";
import "../assets/styles/navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg custom-navbar fixed-top">
      <div className="container">

        <Link className="navbar-brand logo" to="/">
          Axel<span>Dev</span>
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#menu"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="menu">
          <ul className="navbar-nav ms-auto">
            
            <li className="nav-item">
              <Link className="nav-link nav-hover" to="/">
                Inicio
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link nav-hover" to="/sobremi">
                Sobre mí
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link nav-hover" to="/proyectos">
                Proyectos
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link nav-hover" to="/contacto">
                Contacto
              </Link>
              
            </li>

            
            <li className="nav-item">
              <Link className="nav-link nav-hover" to="/admin-mensajes">
                Administración
              </Link>
              
            </li>

          </ul>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;
