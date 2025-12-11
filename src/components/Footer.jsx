import React from 'react';
import { FaFacebook, FaInstagram, FaEnvelope, FaGithub, FaLinkedin } from 'react-icons/fa';
import '../assets/styles/footer.css';

const Footer = () => {
  return (
    <footer className="custom-footer">
      <div className="footer-content">

        <h4 className="footer-title">Portafolio de Axel Sanchez</h4>
        <p className="footer-tagline">
          Desarrollo Web ➡️ Aplicaciones Moviles ➡️ APIs ➡️ Proyectos Académicos
        </p>

        
        <div className="footer-social">
          <a
            href="https://www.facebook.com/depredador70"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
          >
            <FaFacebook className="icon" />
          </a>

          <a
            href="https://www.instagram.com/axel_s.h"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
          >
            <FaInstagram className="icon" />
          </a>

          <a
            href="mailto:depredadorr70@gmail.com"
            aria-label="Correo Electrónico"
          >
            <FaEnvelope className="icon" />
          </a>

          <a
            href="https://github.com/Axelito70"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <FaGithub className="icon" />
          </a>

          
        </div>

        <p className="footer-copy">
          &copy; {new Date().getFullYear()} Axel Sánchez — Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
