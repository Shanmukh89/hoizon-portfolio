const STATEMENT_PILLARS = [
  {
    title: "Fix the biggest delay first",
    description: "We start with the task that slows your team down the most.",
  },
  {
    title: "Built around how you work",
    description: "Websites, portals and dashboards that match your staff’s daily routine.",
  },
  {
    title: "AI where it saves time",
    description: "We use AI to cut manual sorting and answer customers faster.",
  },
];

export function StatementSection() {
  return (
    <section className="section" id="about" aria-labelledby="statement-h">
      <div className="wrap">
        <div data-moment="liquid-type" className="statement-layout">
          <h2 id="statement-h" className="mo-lt__type statement-heading">
            Custom software your team uses every day.
          </h2>
          <div className="statement-intro">
            <p className="t-lead">Hoizon designs, builds and launches software. You work directly with the people building it.</p>
            <p className="t-small muted">Founded by Shanmukh.</p>
          </div>
          {STATEMENT_PILLARS.map((item) => (
            <div key={item.title} className="statement-column">
              <h3>{item.title}</h3>
              <p className="t-body muted">{item.description}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
