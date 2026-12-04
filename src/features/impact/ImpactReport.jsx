import { impactReport } from "./impactReport.js";
import CountUp from "./CountUp.jsx";

export default function ImpactReport() {
  return (
    <section className="impact-report" aria-labelledby="impact-report-title">
      <div className="impact-report-inner">
        <div className="impact-report-head">
          <span className="impact-eyebrow">Our Reach</span>
          <h2 id="impact-report-title">Our Impact in Numbers</h2>
          <p>A snapshot of what your support has made possible.</p>
        </div>

        <div className="impact-report-total">
          <strong>
            <CountUp value={impactReport.combinedOutputEstimate} duration={2200} />
          </strong>
          <span>Total projects delivered across Sri Lanka</span>
        </div>

        <div className="impact-report-grid">
          {impactReport.groups.map((group) => (
            <article
              className="impact-report-card"
              key={group.title}
              style={{ "--tiles": group.items.length }}
            >
              <header className="impact-card-head">
                <span className="impact-card-icon" aria-hidden="true">
                  <i className={`fas ${group.icon}`} />
                </span>
                <h3>{group.title}</h3>
              </header>
              <ul className="impact-metric-list">
                {group.items.map((item) => (
                  <li key={item.label}>
                    <strong>
                      <CountUp value={item.count} />
                    </strong>
                    <span>{item.label}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
