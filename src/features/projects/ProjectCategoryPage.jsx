import ContactSection from "../contact/ContactSection.jsx";
import useAutoScroll from "../../shared/hooks/useAutoScroll.js";

function assetPath(path) {
  return `/${path.replace(/^\/+/, "")}`;
}

function CompletedProjectCard({ project }) {
  return (
    <article className="completed-card">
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
  const sliderRef = useAutoScroll();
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
        <a href="project.html" className="back-button">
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
              {category.snapshot.stats.map((stat) => (
                <div className="detail-stat" key={`${stat.value}-${stat.label}`}>
                  {stat.value}
                  <span>{stat.label}</span>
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
          {category.completedProjects.map((project, index) => (
            <CompletedProjectCard
              project={project}
              key={`${category.key}-${project.title}-${index}`}
            />
          ))}
        </div>
      </section>

      <ContactSection message={category.contactMessage} />
    </>
  );
}
