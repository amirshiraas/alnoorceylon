import { aboutContent } from "../projects/projectData.js";

function assetPath(path) {
  return `/${path.replace(/^\/+/, "")}`;
}

export default function AboutPage() {
  const founder = aboutContent.founder;

  return (
    <>
      <header className="about-hero">
        <div className="hero-content">
          <h1>{aboutContent.title}</h1>
          <p>{aboutContent.subtitle}</p>
        </div>
      </header>

      <section className="story-section">
        <div className="container">
          <div className="story-grid">
            <div className="story-text">
              <h2>{aboutContent.storyHeading}</h2>
              {aboutContent.storyParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="story-image">
              <img
                src={assetPath(aboutContent.storyImage.src)}
                alt={aboutContent.storyImage.alt}
                className="rounded-img"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="founder-section">
        <div className="container founder-card">
          <img
            src={assetPath(founder.image.src)}
            alt={founder.image.alt}
            className="founder-image"
            loading="lazy"
            decoding="async"
          />
          <div className="founder-content">
            <p className="founder-eyebrow">{founder.eyebrow}</p>
            <h2>{founder.name}</h2>
            <p>{founder.description}</p>
          </div>
        </div>
      </section>

      <section className="mission-section">
        <div className="container">
          <div className="mission-grid">
            {aboutContent.mission.map((item) => (
              <article className="mission-card" key={item.title}>
                <i className={item.icon} aria-hidden="true" />
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
