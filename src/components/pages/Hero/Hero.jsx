import { motion } from "framer-motion";
import aiHeroBg from "../../../assets/ai-hero-bg.png";
import heroHoras from "../../../assets/asistente-whatsapp-barberia-2.png";
import heroCita from "../../../assets/asistente-whatsapp-barberia-3.webp";
import hojaDeVida from "../../../assets/Jose_Ahumada_CV.pdf";
import { profile } from "../../../data/portfolio";

export const Hero = () => {
  return (
    <section id="inicio" className="hero">
      <div className="hero__bg" aria-hidden>
        <img src={aiHeroBg} alt="" />
      </div>

      <div className="container hero__content">
        <div className="hero__layout">
          <div>
            {profile.available && (
              <motion.span
                className="eyebrow"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <span className="pulse-dot" />
                Disponible para trabajar
              </motion.span>
            )}

            <motion.p
              className="hero-greet"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05 }}
            >
              {profile.greet}
            </motion.p>

            <motion.h1
              className="display"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              {profile.name}
            </motion.h1>

            <motion.p
              className="hero__role"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
            >
              {profile.role}
            </motion.p>

            <motion.p
              className="hero__blurb"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.2 }}
            >
              {profile.blurb}
            </motion.p>

            <motion.div
              className="stats"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24 }}
            >
              {profile.stats.map((stat) => (
                <div key={stat.label} className="stat">
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </motion.div>

            <motion.div
              className="hero__actions"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.28 }}
            >
              <a
                className="btn btn-primary"
                href={hojaDeVida}
                download
                target="_blank"
                rel="noreferrer"
              >
                Descargar CV
                <span className="sr-only"> (abre en una pestaña nueva)</span>
              </a>
              <a
                className="btn btn-secondary"
                href={profile.links.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
                <span className="sr-only"> (abre en una pestaña nueva)</span>
              </a>
              <a className="btn btn-secondary" href="#contacto">
                Contáctame
              </a>
              <a
                className="btn btn-secondary"
                href={profile.links.github}
                target="_blank"
                rel="noreferrer"
              >
                GitHub
                <span className="sr-only"> (abre en una pestaña nueva)</span>
              </a>
              <a
                className="btn btn-secondary"
                href={profile.links.whatsapp}
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp
                <span className="sr-only"> (abre en una pestaña nueva)</span>
              </a>
            </motion.div>
          </div>

          <motion.div
            className="hero-float"
            initial={{ opacity: 0, scale: 0.92, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.28 }}
          >
            <div className="hero-float__glow" />
            <div className="hero-phones">
              <img
                className="hero-phones__back"
                src={heroHoras}
                alt="Lista de WhatsApp con las horas libres de cada barbero"
              />
              <img
                className="hero-phones__front"
                src={heroCita}
                alt="El asistente confirma la cita con fecha, hora, barbero, sede y precio"
              />
            </div>
            <p className="hero-float__caption">Agenda de citas por WhatsApp · demo real</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
