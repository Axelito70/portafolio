import React from "react";
import ProjectCard from "../components/ProjectCard";
import "../assets/styles/proyectos.css";

// IMÁGENES
import proyecto1 from "../assets/img/proyecto1.png";
import proyecto2 from "../assets/img/proyecto2.png";
import proyecto3 from "../assets/img/proyecto3.png";
import proyecto4 from "../assets/img/proyecto4.png";
import proyecto5 from "../assets/img/proyecto5.png";
import proyecto6 from "../assets/img/proyecto6.png";

// EXTRA
import rn1 from "../assets/img/rn1.png";
import rn2 from "../assets/img/proyecto3codigo.png";

import red1 from "../assets/img/rn2.png";
import red2 from "../assets/img/proyecto1codigo.png";

const Proyectos = () => {

  const lista = [
    {
      img: proyecto1,
      title: "Inventario Ferretería (React + Express + MongoDB)",
      desc: "Autenticación, CRUD, tres colecciones y diseño profesional, consulta de API, gestión de proveedores, vendedores, materiales y vista móvil.",
      link: "https://github.com/Axelito70/proyecto-front-back"
    },
    {
      img: proyecto2,
      title: "Videojuego por turnos (React)",
      desc: "Videojuego hecho en React, combate por turnos, SweetAlert2, lógica de personajes y UI responsiva.",
      link: "https://github.com/Axelito70/juego"
    },
     {
      img: proyecto3,
      title: "Reproductor MP3 (React Native)",
      desc: "App móvil capaz de reproducir música, UI limpia y funciones nativas.",
      link: "https://github.com/Axelito70/SputyFreeMobiles",
      ertical: true   
    },
    {
      img: proyecto4,
      title: "Pagina en PHP implementado con un servidor web Apache",
      desc: "Este proyecto consiste en una página web desarrollada en PHP, ejecutada en un entorno local o de producción mediante un servidor Apache. Está diseñada bajo una arquitectura modular que permite mantener el código organizado, escalable y fácil de mantener.",
      link: "https://github.com/Axelito70/proyecto-final-suits/tree/main",
      ertical: true  
    },
   
    
     {
      img: proyecto5,
      title: "Extrar una api para poder consumir sus datos",
      desc: "Proyecto enfocado en el consumo de una API pública (PokéAPI), obteniendo información de Pokémon en tiempo real y mostrándola en una interfaz dinámica desarrollada con JavaScript.",
      link: "https://github.com/Axelito70/PokemonBD",
      ertical: true   
    },

     {
      img: proyecto6,
      title: "Galeria de Imagenes en React Native",
      desc: "Aplicación móvil en React Native que permite gestionar una galería de imágenes, incluyendo la carga, visualización y almacenamiento local de fotografías. ",
      link: "https://github.com/Axelito70/galeria",
      ertical: true   
    }
  ];

  return (
    <div className="container py-4">

      <h2 className="mb-4">Mis Proyectos</h2>

      <div className="row g-4 mb-5">
        {lista.map((p, i) => (
          <div key={i} className="col-12 col-md-6 col-lg-4">
            <ProjectCard {...p} />
          </div>
        ))}
      </div>

      
      <h3 className="mb-3">📱 Aplicaciones móviles (React Native)</h3>
      <div className="row g-4 mb-5">
        <div className="col-md-6">
          <img src={rn1} className="img-fluid rounded shadow project-extra-img" />
        </div>
        <div className="col-md-6">
          <img src={rn2} className="img-fluid rounded shadow project-extra-img" />
        </div>
      </div>

      <h3 className="mb-3">🌐 Redes y Seguridad</h3>
      <div className="row g-4 mb-5">
        <div className="col-md-6">
          <img src={red1} className="img-fluid rounded shadow project-extra-img" />
        </div>
        <div className="col-md-6">
          <img src={red2} className="img-fluid rounded shadow project-extra-img" />
        </div>
      </div>

    </div>
  );
};

export default Proyectos;
