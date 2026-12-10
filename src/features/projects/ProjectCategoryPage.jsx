import ContactSection from "../contact/ContactSection.jsx";
import useAutoScroll from "../../shared/hooks/useAutoScroll.js";
import { impactReport } from "../impact/impactReport.js";
import CountUp from "../impact/CountUp.jsx";

function assetPath(path) {
  return `/${path.replace(/^\/+/, "")}`;
}

function CompletedProjectCard({ project, duplicate = false }) {
  return (
    <article className="completed-card" aria-hidden={duplicate || undefined}>
      <img
        src={assetPath(project.image.src)}
        alt={project.image.alt}
        loading="lazy"
        decoding="async"
      />
      <div className="card-body">
        <span className="card-meta">
          <i className="fas fa-calendar-alt" aria-hidden="true" /> {project.meta}
        </span>
        <h4>{project.title}</h4>
        <p>{project.description}</p>
      </div>
    </article>
  );
}

export default function ProjectCategoryPage({ category, onOpenDonation }) {
  const [sliderRef, trackRef, loop] = useAutoScroll();
  const copies = loop ? [false, true] : [false];
  const metrics = impactReport.groups
    .flatMap((group) => group.items)
    .filter((item) => item.projectKey === category.key);
  const heroStyle = {
    backgroundImage: `linear-gradient(rgba(10,40,70,0.65), rgba(10,40,70,0.65)), url('/${category.hero.image.replace(/^\/+/, "")}')`,
  };

  return (
    <>
      <header className="about-hero cat-hero" style={heroStyle}>
        <div className="hero-content">
          <h1>{category.title}</h1>
          <p>{category.hero.subtitle}</p>
        </div>
      </header>

      <div className="back-button-container">
        <a href="/project" className="back-button">
          <i className="fas fa-arrow-left" aria-hidden="true" /> Back to Projects
        </a>
      </div>

      <section className="project-detail-section">
        <div className="project-detail-grid">
          <article className="detail-card">
            <h2>About this project</h2>
            {category.about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <ul className="detail-list">
              {category.about.highlights.map((item) => (
                <li key={item.title}>
                  {item.title}
                  <span>{item.description}</span>
                </li>
              ))}
            </ul>
            <div className="detail-buttons">
              <a href="#contact" className="btn-outline">
                Inquire about this project
              </a>
              <a
                href="#donationModal"
                className="btn-solid donate-btn"
                onClick={(event) => {
                  event.preventDefault();
                  onOpenDonation(category.title);
                }}
              >
                Donate to this project
              </a>
            </div>
          </article>

          <article className="detail-card">
            <h2>Impact snapshot</h2>
            <p>{category.snapshot.description}</p>
            <div className="detail-stats">
              {metrics.map((item) => (
                <div className="detail-stat" key={item.label}>
                  <strong className="detail-stat-value">
                    <CountUp value={item.count} />
                  </strong>
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          </article>
        </div>
      </section>

      <section className="completed-projects">
        <h3>Projects completed in this category</h3>
        <p className="completed-sub">
          Real projects from our field archive. Hover to pause.
        </p>
        <div className="completed-slider-wrapper" ref={sliderRef}>
          <div className="auto-scroll-track" ref={trackRef}>
            {copies.map((duplicate) =>
              category.completedProjects.map((project, index) => (
                <CompletedProjectCard
                  project={project}
                  duplicate={duplicate}
                  key={`${duplicate ? "copy" : "main"}-${project.title}-${index}`}
                />
              )),
            )}
          </div>
        </div>
      </section>

      <ContactSection message={category.contactMessage} />
    </>
  );
}
