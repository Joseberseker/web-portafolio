import { useRef, useState } from "react";
import { motion } from "framer-motion";

export const ProjectCard = ({ project, index }) => {
  const shots = project.images ?? (project.image ? [project.image] : []);
  // Los videos van después de las capturas; su miniatura es la de YouTube.
  const videos = (project.videos ?? []).map((v) => (typeof v === "string" ? { id: v } : v));
  const images = [...shots, ...videos.map((v) => `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`)];
  const videoAt = (i) => videos[i - shots.length];
  const isVideo = (i) => i >= shots.length;
  const [current, setCurrent] = useState(0);
  const [open, setOpen] = useState(false);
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
            onClick={() => { setOpen(true); dialog.current.showModal(); }}
          >
            <img
              src={images[current]}
              alt={isVideo(current) ? `Video de la demo de ${project.name}` : `Captura ${current + 1} de ${images.length} de ${project.name}`}
            />
            {isVideo(current) && <i className="bx bx-play-circle project-card__play" aria-hidden />}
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
              aria-label={isVideo(i) ? `Ver video de ${project.name}` : `Ver captura ${i + 1} de ${project.name}`}
              aria-pressed={i === current}
              onClick={() => setCurrent(i)}
            >
              <img src={src} alt="" />
              {isVideo(i) && <i className="bx bx-play-circle project-card__play" aria-hidden />}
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
          onClose={() => setOpen(false)}
          onClick={(e) => e.target === e.currentTarget && dialog.current.close()}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") move(1);
            if (e.key === "ArrowLeft") move(-1);
          }}
        >
          {isVideo(current) ? (
            // Solo se monta con el diálogo abierto, así el video se detiene al cerrar.
            open && (
              <iframe
                key={videoAt(current).id}
                className={`lightbox__video${videoAt(current).horizontal ? " lightbox__video--horizontal" : ""}`}
                src={`https://www.youtube-nocookie.com/embed/${videoAt(current).id}?autoplay=1&rel=0`}
                title={`Video de la demo de ${project.name}`}
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
              />
            )
          ) : (
            <img
              src={images[current]}
              alt={`Captura ${current + 1} de ${images.length} de ${project.name}`}
            />
          )}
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
