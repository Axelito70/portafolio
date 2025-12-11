import React from "react";
import { motion } from "framer-motion";
import "../assets/styles/projectCard.css";

const ProjectCard = ({ img, title, desc, link, vertical }) => {
  return (
    <motion.div
      className="project-card shadow-sm"
      whileHover={{ scale: 1.03 }}
    >
      <div className="project-img-wrapper">
        <img
          src={img}
          alt={title}
          className={vertical ? "project-img-vertical" : "project-img"}
        />
      </div>

      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{title}</h5>
        <p className="card-text flex-grow-1">{desc}</p>

        {link && (
          <a
            className="btn btn-primary mt-2"
            href={link}
            target="_blank"
            rel="noopener noreferrer"
          >
            Ver proyecto
          </a>
        )}
      </div>
    </motion.div>
  );
};

export default ProjectCard;
