import { useId } from 'react';
import { telemetry } from '../data/portfolio';

export default function AssrdPanel() {
  const fillId = `case-assrd-${useId().replace(/:/g, '')}`;

  return (
    <div
      className="viz-card viz-assrd"
      role="img"
      aria-label="Illustrative ASSRD dashboard: simulated file-operation telemetry, an encryption spike, a 0.93 risk score, and a stream of flagged file events."
    >
      <div className="viz-top">
        <span className="viz-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="viz-id">
          ASSRD <i>/</i> SERVER-SIDE
        </span>
        <span className="viz-live">
          <span aria-hidden="true" /> QUASI-REALTIME
        </span>
      </div>

      <div className="viz-assrd__hero">
        <div className="viz-row">
          <span>FILE-OPERATION SIGNAL</span>
          <span className="viz-muted">WINDOW / 60S</span>
        </div>

        <div className="viz-chart-wrap">
          <svg className="viz-chart" viewBox="0 0 500 168" aria-hidden="true">
            <defs>
              <linearGradient id={fillId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" className="viz-chart__stop-a" />
                <stop offset="100%" className="viz-chart__stop-b" />
              </linearGradient>
            </defs>

            <g className="viz-chart__grid">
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
              className="viz-chart__line"
              d="M0 132 L34 124 L68 136 L102 118 L136 128 L170 120 L204 134 L238 122 L272 138 L306 104 L340 58 L374 36 L408 82 L442 68 L476 116 L500 108"
            />
            <line className="viz-chart__marker" x1="340" y1="14" x2="340" y2="152" />
            <circle className="viz-chart__point" cx="340" cy="58" r="4.5" />
            <text className="viz-chart__axis" x="0" y="164">
              T−60
            </text>
            <text className="viz-chart__axis" x="241" y="164">
              T−30
            </text>
            <text className="viz-chart__axis" x="500" y="164" textAnchor="end">
              NOW
            </text>
          </svg>

          <span className="viz-spike">
            <span>ENCRYPTION SPIKE</span>
            <strong>+214%</strong>
          </span>
        </div>
      </div>

      <div className="viz-assrd__mid">
        <div className="viz-score">
          <svg viewBox="0 0 100 100" aria-hidden="true">
            <circle className="viz-ring__track" cx="50" cy="50" r="41" pathLength="100" />
            <circle className="viz-ring__value" cx="50" cy="50" r="41" pathLength="100" />
          </svg>
          <div>
            <strong>0.93</strong>
            <span>RISK</span>
          </div>
        </div>

        <dl className="viz-metrics">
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

      <div className="viz-feed">
        <div className="viz-row">
          <span>FILE-EVENT STREAM</span>
          <span className="viz-muted">LAST 03</span>
        </div>
        <div className="viz-feed__rows">
          {telemetry.events.map((event) => (
            <div className="viz-event" key={event.file}>
              <span className="viz-event__time">{event.time}</span>
              <span className="viz-event__file">{event.file}</span>
              <span className={`viz-tag is-${event.tone}`}>{event.action}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="viz-foot">
        <span>FLUENT BIT</span>
        <i aria-hidden="true">→</i>
        <span>INFLUXDB</span>
        <i aria-hidden="true">→</i>
        <span>XGBOOST</span>
      </div>
    </div>
  );
}
