import React from "react";
import { Carousel } from "react-bootstrap";
import "../assets/styles/carrusel.css";

import img1 from "../assets/img/carrucel/proyecto2ej1.png";
import img2 from "../assets/img/carrucel/proyecto2ej2.png";
import img3 from "../assets/img/carrucel/proyecto2ej3.png";
import img4 from "../assets/img/carrucel/proyecto1ej1.png";
import img5 from "../assets/img/carrucel/proyecto1ej2.png";
import img6 from "../assets/img/carrucel/proyecto1ej3.png";
import img7 from "../assets/img/carrucel/proyecto1ej4.png";

const SobreMi = () => {
  return (
    <div>

    
      <div className="carrusel-container mb-4">
        <Carousel>

          <Carousel.Item>
            <img className="d-block w-100 carrusel-img" src={img1} alt="imagen 1" />
          </Carousel.Item>

          <Carousel.Item>
            <img className="d-block w-100 carrusel-img" src={img2} alt="imagen 2" />
          </Carousel.Item>

          <Carousel.Item>
            <img className="d-block w-100 carrusel-img" src={img3} alt="imagen 3" />
          </Carousel.Item>

          <Carousel.Item>
            <img className="d-block w-100 carrusel-img" src={img4} alt="imagen 4" />
          </Carousel.Item>

          <Carousel.Item>
            <img className="d-block w-100 carrusel-img" src={img5} alt="imagen 5" />
          </Carousel.Item>

          <Carousel.Item>
            <img className="d-block w-100 carrusel-img" src={img6} alt="imagen 6" />
          </Carousel.Item>

          <Carousel.Item>
            <img className="d-block w-100 carrusel-img" src={img7} alt="imagen 7" />
          </Carousel.Item>

        </Carousel>
      </div>

      <h2>Sobre mí</h2>

      <p className="mt-3">
        ¡Hola! Soy <strong>Axel Sanchez</strong>, desarrollador Fullstack especializado en
        React, React Native, Node.js y MongoDB...
      </p>

      <p>
        Disfruto trabajar tanto en interfaces modernas como en la construccion de APIs aque a un no soy un experto...
      </p>

      <p>Experiencia en herramientas como:</p>

      <ul>
        <li>React para desarrollo web</li>
        <li>Bootstrap y estilos personalizados</li>
        <li>Node.js + Express</li>
        <li>MongoDB optimizado</li>
        <li>Axios, SweetAlert2, JWT</li>
        <li>CRUD completos</li>
      </ul>

      <p>Actualmente mejoro mis habilidades en:</p>

      <ul>
        <li>Patrones de arquitectura</li>
        <li>APIs</li>
        <li>Analista de base de datos</li>
        <li>Framer Motion</li>
        <li>UI/UX</li>
        <li>React Native</li>
      </ul>

      <p>
        Este portafolio reune todos mis trabajos, practicas y proyectos personales.
      </p>

    </div>
  );
};

export default SobreMi;
