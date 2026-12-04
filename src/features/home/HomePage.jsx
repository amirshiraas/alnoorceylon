import { homeContent } from "../projects/projectData.js";
import ImpactReport from "../impact/ImpactReport.jsx";

function assetPath(path) {
  return `/${path.replace(/^\/+/, "")}`;
}

export default function HomePage() {
  return (
    <>
      <header id="home" className="hero">
        <div className="hero-content">
          <h1>{homeContent.title}</h1>
          <p>{homeContent.subtitle}</p>
          <a href="#projects" className="btn-main">
            View Our Work
          </a>
        </div>
      </header>

      <ImpactReport />

      <section id="projects" className="projects">
        <div className="section-title">
          <h2>Our Impact Projects</h2>
          <p>Explore how your donations are changing lives across the island.</p>
        </div>

        <div className="project-grid">
          {homeContent.projects.map((project) => (
            <article className="project-card" key={project.href}>
              <img
                src={assetPath(project.image.src)}
                alt={project.image.alt}
                loading="lazy"
                decoding="async"
              />
              <div className="card-text">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="card-buttons">
                  <a href={project.href} className="btn-card-details">
                    Details
                  </a>
                  <a href="#contact" className="btn-card-donate">
                    Donate
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
