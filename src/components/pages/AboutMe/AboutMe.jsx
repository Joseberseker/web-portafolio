import { motion } from "framer-motion";
import { skills, techTags } from "../../../data/portfolio";

export const AboutMe = () => {
  return (
    <section className="section section--fill" id="sobre-mi">
      <div className="container about-grid">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.5 }}
        >
          <div className="section-head">
            <p className="section-kicker">02 — Sobre mí</p>
            <h2>Qué estoy construyendo</h2>
            <p>
              En mi último trabajo manejé WhatsApp, webhooks e IA conversacional. Por mi
              cuenta construí una plataforma de asistentes de WhatsApp para varios
              negocios: registro de clientes, recordatorios, agenda de citas y
              atención híbrida con un asesor humano. Lo siguiente: una tienda con
              pagos por Wompi.
            </p>
          </div>
          <ul className="tech-marquee" aria-label="Stack de tecnologías">
            {techTags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.5, delay: 0.06 }}
        >
          <h3
            style={{
              margin: "0 0 0.85rem",
              fontFamily: "var(--font-display)",
              letterSpacing: "-0.02em",
            }}
          >
            Stack
          </h3>
          <div className="skills-grid">
            {skills.map((skill) => (
              <div key={skill.id} className="skill-chip">
                <i
                  className={skill.logo}
                  style={{ color: skill.color }}
                  aria-hidden
                />
                <strong>{skill.title}</strong>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
