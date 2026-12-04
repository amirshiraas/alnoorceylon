import { categories, listingContent } from "./projectData.js";
import useAutoScroll from "../../shared/hooks/useAutoScroll.js";
import { impactReport } from "../impact/impactReport.js";
import CountUp from "../impact/CountUp.jsx";

function assetPath(path) {
  return `/${path.replace(/^\/+/, "")}`;
}

function ProjectItem({ project }) {
  return (
    <article className="project-item">
      <img
        src={assetPath(project.image.src)}
        alt={project.image.alt}
        loading="lazy"
        decoding="async"
      />
      <div className="project-info">
        <span className="card-meta">
          <i className="fas fa-calendar-alt" aria-hidden="true" /> {project.meta}
        </span>
        <h4>{project.title}</h4>
        <p>{project.description}</p>
      </div>
    </article>
  );
}

function CategoryImpact({ categoryKey, categoryTitle }) {
  const listRef = useAutoScroll();
  const metrics = impactReport.groups
    .flatMap((group) => group.items)
    .filter((item) => item.projectKey === categoryKey);

  if (metrics.length === 0) {
    return null;
  }

  return (
    <aside
      className="category-impact"
      aria-label={`Reported results for ${categoryTitle}`}
    >
      <h3>Reported Results</h3>
      <ul className="category-impact-list" ref={listRef}>
        {metrics.map((item) => (
          <li key={item.label}>
            <strong>
              <CountUp value={item.count} />
            </strong>
            <span>{item.label}</span>
          </li>
        ))}
      </ul>
    </aside>
  );
}

function CategoryRow({ category }) {
  const sliderRef = useAutoScroll();

  return (
    <section className="category-row" id={category.key}>
      <div className="category-header">
        <h2>{category.title}</h2>
        <a href={category.href} className="go-to-link">
          {category.goTo}
        </a>
      </div>
      <div className="slider-wrapper" ref={sliderRef}>
        {category.projects.map((project, index) => (
          <ProjectItem
            project={project}
            key={`${category.key}-${project.title}-${index}`}
          />
        ))}
      </div>
      <CategoryImpact
        categoryKey={category.key}
        categoryTitle={category.title}
      />
    </section>
  );
}

export default function ProjectListingPage() {
  return (
    <>
      <header className="about-hero">
        <div className="hero-content">
          <h1>{listingContent.title}</h1>
          <p>{listingContent.subtitle}</p>
        </div>
      </header>

      <div className="category-nav-container">
        <div className="category-nav-scroll" id="pill-nav">
          {categories.map((category) => (
            <a
              href={`#${category.key}`}
              className="category-pill"
              key={category.key}
            >
              {category.title}
            </a>
          ))}
        </div>
      </div>

      <main className="projects-main-container" id="projects-container">
        {categories.map((category) => (
          <CategoryRow category={category} key={category.key} />
        ))}
      </main>
    </>
  );
}
