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

      <section className="team-section">
        <div className="container">
          <div className="section-title">
            <h2>Our Team</h2>
            <p>Meet the people helping Al-Noor serve communities across Sri Lanka.</p>
          </div>
          <div className="team-grid">
            <article className="team-card">
              <img
                src={assetPath(founder.image.src)}
                alt={founder.image.alt}
                className="founder-team-image"
                loading="lazy"
                decoding="async"
              />
              <div className="card-text">
                <h3>{founder.name}</h3>
                <p>
                  <strong>Founder &amp; President of the Board</strong>
                </p>
                <a href="tel:+94777900003" className="team-phone">
                  <i className="fas fa-phone" aria-hidden="true" />
                  +94 77 790 0003
                </a>
              </div>
            </article>
            <article className="team-card">
              <img
                src="/pics/feeros.png"
                alt="Mr. Feroze Farook, Vice President of the Board of Al-Noor Charity Association"
                loading="lazy"
                decoding="async"
              />
              <div className="card-text">
                <h3>Mr. Feroze Farook</h3>
                <p>
                  <strong>Vice President of the Board</strong>
                </p>
                <a href="tel:+94777377754" className="team-phone">
                  <i className="fas fa-phone" aria-hidden="true" />
                  +94 77 737 7754
                </a>
              </div>
            </article>
            <article className="team-card">
              <img
                src="/pics/amer.jpg"
                alt="Mr. Amer Shiraas, Board Member of Al-Noor Charity Association"
                className="member-team-image"
                loading="lazy"
                decoding="async"
              />
              <div className="card-text">
                <h3>Mr. Amer Shiraas</h3>
                <p>
                  <strong>Board Member</strong>
                </p>
                <a href="tel:+94715534755" className="team-phone">
                  <i className="fas fa-phone" aria-hidden="true" />
                  +94 71 553 4755
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>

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
                className="story-logo"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="chairman-section">
        <div className="container">
          <figure className="chairman-message">
            <i className="fas fa-quote-left" aria-hidden="true" />
            <h2>{aboutContent.chairmanMessage.heading}</h2>
            <blockquote>
              {aboutContent.chairmanMessage.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </blockquote>
            <figcaption>
              <strong>{aboutContent.chairmanMessage.name}</strong>
              <span>{aboutContent.chairmanMessage.role}</span>
            </figcaption>
          </figure>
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
          <div className="values-block">
            <h2>{aboutContent.valuesHeading}</h2>
            <ul className="values-grid">
              {aboutContent.values.map((value) => (
                <li className="value-item" key={value.title}>
                  <i className={value.icon} aria-hidden="true" />
                  <span>{value.title}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
