import { impactReport } from "./impactReport.js";

export default function ImpactReport() {
  return (
    <section className="impact-report" aria-labelledby="impact-report-title">
      <div className="section-title">
        <h2 id="impact-report-title">Our Impact in Numbers</h2>
        <p>Selected achievements reported for {impactReport.period}.</p>
      </div>

      <div className="impact-report-totals">
        <div className="impact-report-total">
          <span>Total Projects</span>
          <strong>{impactReport.combinedOutputEstimate}</strong>
        </div>
      </div>

      <div className="impact-report-grid">
        {impactReport.groups.map((group) => (
          <article className="impact-report-card" key={group.title}>
            <h3>{group.title}</h3>
            <ul className="impact-metric-list">
              {group.items.map((item) => (
                <li key={item.label}>
                  <span>{item.label}</span>
                  <strong>{item.count}</strong>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <p className="impact-report-source">{impactReport.source}</p>
    </section>
  );
}
