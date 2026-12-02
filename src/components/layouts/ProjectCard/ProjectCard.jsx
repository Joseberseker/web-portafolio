import { useState } from "react";
import { motion } from "framer-motion";

export const ProjectCard = ({ project, index }) => {
  const images = project.images ?? (project.image ? [project.image] : []);
  const [current, setCurrent] = useState(0);

  return (
    <motion.article
      className="card project-card"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
    >
      {images.length ? (
        <div className="project-card__media">
          <img
            src={images[current]}
            alt={`Captura ${current + 1} de ${images.length} de ${project.name}`}
          />
          <span className="project-card__status">{project.status}</span>
        </div>
      ) : (
        <div
          className="project-card__media project-card__media--lab"
          style={{ "--lab-accent": project.accent }}
        >
          <i className={project.icon} aria-hidden />
          <span className="project-card__status">{project.status}</span>
        </div>
      )}
      {images.length > 1 && (
        <div className="project-card__thumbs">
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              aria-label={`Ver captura ${i + 1} de ${project.name}`}
              aria-pressed={i === current}
              onClick={() => setCurrent(i)}
            >
              <img src={src} alt="" />
            </button>
          ))}
        </div>
      )}
      <div className="project-card__body">
        <h3>{project.name}</h3>
        <p>{project.desc}</p>
        <div className="stack">
          {project.stack.map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </div>
        {project.link ? (
          <a
            className="project-card__link"
            href={project.link}
            target="_blank"
            rel="noreferrer"
          >
            {project.linkLabel ?? "Ver repositorio"}{" "}
            <i className="bx bx-link-external" aria-hidden />
            <span className="sr-only"> (abre en una pestaña nueva)</span>
          </a>
        ) : (
          <p className="project-card__note">
            Roadmap · lo vamos armando poco a poco
          </p>
        )}
      </div>
    </motion.article>
  );
};
