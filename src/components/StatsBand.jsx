import { stats } from '../data/portfolio';

export default function StatsBand() {
  return (
    <section className="stats-band" aria-label="Portfolio at a glance">
      <div className="frame stats-band__inner">
        <div className="stats-band__label">
          <span>THE SHORT VERSION</span>
          <p>A record, not a pitch.</p>
        </div>

        <div className="stats-band__grid">
          {stats.map((stat) => (
            <div className="stat" key={stat.label}>
              <strong className="stat__value">
                {stat.value}
                {stat.suffix ? <span>{stat.suffix}</span> : null}
              </strong>
              <span className="stat__label">{stat.label}</span>
              <span className="stat__detail">{stat.detail}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
