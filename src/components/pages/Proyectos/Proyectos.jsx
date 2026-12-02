import { motion } from "framer-motion";
import { ProjectCard } from "../../layouts/ProjectCard/ProjectCard";
import { projectCategories, projects } from "../../../data/portfolio";

export const Proyectos = () => {
  return (
    <section className="section" id="mis-proyectos">
      <div className="container">
        <motion.div
          className="section-head"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
        >
          <p className="section-kicker">01 — Proyectos</p>
          <h2>Proyectos</h2>
          <p>
            Productos que construí para clientes y proyectos personales para
            explorar IA, extensiones de Chrome y asistentes.
          </p>
        </motion.div>
        {projectCategories.map((category) => {
          const items = projects.filter((p) => p.category === category.id);
          if (!items.length) return null;
          return (
            <div className="project-group" key={category.id}>
              <h3 className="project-group__title">{category.label}</h3>
              <p className="project-group__desc">{category.desc}</p>
              <div className="project-grid">
                {items.map((project, index) => (
                  <ProjectCard key={project.id} project={project} index={index} />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
