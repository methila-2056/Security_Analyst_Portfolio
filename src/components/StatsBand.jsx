import { stats } from '../data/portfolio';

const tones = ['blush', 'lilac', 'mint', 'butter'];

export default function StatsBand() {
  return (
    <div className="stats-band" role="group" aria-label="Portfolio at a glance">
      {stats.map((stat, index) => (
        <article className={`stat tone-${tones[index % tones.length]}`} key={stat.label}>
          <span className="stat__index" aria-hidden="true">
            {String(index + 1).padStart(2, '0')}
          </span>
          <strong className="stat__value">
            {stat.value}
            {stat.suffix ? <span>{stat.suffix}</span> : null}
          </strong>
          <span className="stat__label">{stat.label}</span>
          <span className="stat__detail">{stat.detail}</span>
        </article>
      ))}
    </div>
  );
}
