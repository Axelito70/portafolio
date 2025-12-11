import React from "react";
import { motion } from "framer-motion";
import perfil from "../assets/img/perfil.jpg";
import "../assets/styles/home.css";

const Home = () => {
  return (
    <div className="home-wrapper">

      <motion.div
        className="home-card"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <img src={perfil} alt="Axel" className="home-profile" />

        <h1 className="home-title">¡Hola! Soy Axel </h1>

        <p className="home-subtitle">
          Desarrollador especializado en la creación de aplicaciones web y móviles, 
          enfocado en construir soluciones eficientes, escalables y con una experiencia 
          de usuario profesional.  
          Me apasiona transformar ideas en proyectos funcionales utilizando tecnologías modernas.
        </p>
      </motion.div>

    </div>
  );
};

export default Home;
