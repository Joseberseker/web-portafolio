import { useRef, useState } from "react";
import { motion } from "framer-motion";

export const ProjectCard = ({ project, index }) => {
  const images = project.images ?? (project.image ? [project.image] : []);
  const [current, setCurrent] = useState(0);
  const dialog = useRef(null);
  const move = (step) => setCurrent((i) => (i + step + images.length) % images.length);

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
          <button
            type="button"
            className="project-card__zoom"
            aria-label={`Ampliar captura ${current + 1} de ${images.length} de ${project.name}`}
            onClick={() => dialog.current.showModal()}
          >
            <img
              src={images[current]}
              alt={`Captura ${current + 1} de ${images.length} de ${project.name}`}
            />
            <i className="bx bx-expand-alt project-card__zoom-icon" aria-hidden />
          </button>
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
      {images.length > 0 && (
        // <dialog> nativo: Esc cierra y el foco queda atrapado sin código extra.
        <dialog
          ref={dialog}
          className="lightbox"
          aria-label={`Capturas de ${project.name}`}
          onClick={(e) => e.target === e.currentTarget && dialog.current.close()}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") move(1);
            if (e.key === "ArrowLeft") move(-1);
          }}
        >
          <img
            src={images[current]}
            alt={`Captura ${current + 1} de ${images.length} de ${project.name}`}
          />
          <button type="button" className="lightbox__close" aria-label="Cerrar" onClick={() => dialog.current.close()}>
            <i className="bx bx-x" aria-hidden />
          </button>
          {images.length > 1 && (
            <>
              <button type="button" className="lightbox__nav lightbox__nav--prev" aria-label="Captura anterior" onClick={() => move(-1)}>
                <i className="bx bx-chevron-left" aria-hidden />
              </button>
              <button type="button" className="lightbox__nav lightbox__nav--next" aria-label="Captura siguiente" onClick={() => move(1)}>
                <i className="bx bx-chevron-right" aria-hidden />
              </button>
              <p className="lightbox__count">{current + 1} / {images.length}</p>
            </>
          )}
        </dialog>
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
