import { useId } from 'react';
import { telemetry } from '../data/portfolio';

export default function AssrdPanel() {
  const fillId = `case-assrd-${useId().replace(/:/g, '')}`;

  return (
    <div
      className="assrd-panel"
      role="img"
      aria-label="Illustrative ASSRD dashboard: simulated file-operation telemetry, an encryption spike, a 0.93 risk score, and a stream of flagged file events."
    >
      <div className="monitor-top">
        <span className="monitor-top__id">
          ASSRD <i>/</i> SERVER-SIDE
        </span>
        <span className="monitor-top__live">
          <span aria-hidden="true" /> QUASI-REALTIME
        </span>
      </div>

      <div className="assrd-panel__hero">
        <div className="monitor-row">
          <span>FILE-OPERATION SIGNAL</span>
          <span className="monitor-row__muted">WINDOW / 60S</span>
        </div>

        <svg className="assrd-chart" viewBox="0 0 500 168" aria-hidden="true">
          <defs>
            <linearGradient id={fillId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ff5a2d" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#ff5a2d" stopOpacity="0" />
            </linearGradient>
          </defs>

          <g className="assrd-chart__grid">
            {[30, 66, 102, 138].map((y) => (
              <line key={`y-${y}`} x1="0" x2="500" y1={y} y2={y} />
            ))}
            {[100, 200, 300, 400].map((x) => (
              <line key={`x-${x}`} x1={x} x2={x} y1="10" y2="150" />
            ))}
          </g>

          <path
            d="M0 132 L34 124 L68 136 L102 118 L136 128 L170 120 L204 134 L238 122 L272 138 L306 104 L340 58 L374 36 L408 82 L442 68 L476 116 L500 108 L500 168 L0 168 Z"
            fill={`url(#${fillId})`}
          />
          <path
            className="assrd-chart__line"
            d="M0 132 L34 124 L68 136 L102 118 L136 128 L170 120 L204 134 L238 122 L272 138 L306 104 L340 58 L374 36 L408 82 L442 68 L476 116 L500 108"
          />
          <line className="assrd-chart__marker" x1="340" y1="14" x2="340" y2="152" />
          <circle className="assrd-chart__point" cx="340" cy="58" r="4.5" />
          <text className="assrd-chart__label" x="348" y="48">
            T−0
          </text>
          <text className="assrd-chart__axis" x="0" y="164">T−60</text>
          <text className="assrd-chart__axis" x="241" y="164">T−30</text>
          <text className="assrd-chart__axis" x="500" y="164" textAnchor="end">NOW</text>
        </svg>

        <div className="assrd-panel__spike">
          <span>ENCRYPTION SPIKE</span>
          <strong>+214%</strong>
        </div>
      </div>

      <div className="assrd-panel__mid">
        <div className="assrd-score">
          <svg viewBox="0 0 100 100" aria-hidden="true">
            <circle className="assrd-score__track" cx="50" cy="50" r="41" pathLength="100" />
            <circle className="assrd-score__value" cx="50" cy="50" r="41" pathLength="100" />
          </svg>
          <div>
            <strong>0.93</strong>
            <span>RISK</span>
          </div>
        </div>

        <dl className="assrd-metrics">
          <div>
            <dt>FEATURES</dt>
            <dd>26</dd>
          </div>
          <div>
            <dt>MODELS</dt>
            <dd>05</dd>
          </div>
          <div>
            <dt>ALERTS</dt>
            <dd className="is-hot">07</dd>
          </div>
        </dl>
      </div>

      <div className="assrd-feed">
        <div className="monitor-row">
          <span>FILE-EVENT STREAM</span>
          <span className="monitor-row__muted">LAST 03</span>
        </div>
        <div className="assrd-feed__rows">
          {telemetry.events.map((event) => (
            <div className="assrd-event" key={event.file}>
              <span className="assrd-event__time">{event.time}</span>
              <span className="assrd-event__file">{event.file}</span>
              <span className={`assrd-event__tag is-${event.tone}`}>{event.action}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="monitor-foot">
        <span>FLUENT BIT</span>
        <i aria-hidden="true">→</i>
        <span>INFLUXDB</span>
        <i aria-hidden="true">→</i>
        <span>XGBOOST</span>
      </div>
    </div>
  );
}
