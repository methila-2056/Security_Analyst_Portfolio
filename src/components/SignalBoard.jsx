import { useId } from 'react';
import { telemetry } from '../data/portfolio';

export default function SignalBoard() {
  const fillId = `assrd-fill-${useId().replace(/:/g, '')}`;

  return (
    <div className="signal-board">
      <div className="signal-board__top">
        <span className="signal-board__dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="signal-board__id">
          ASSRD <i>/</i> WATCH-01
        </span>
        <span className="signal-board__mode">
          <span className="signal-board__pip" aria-hidden="true" />
          QUASI-REALTIME
        </span>
      </div>

      <div className="signal-board__chart-wrap">
        <div className="signal-board__row">
          <span>FILE-OPS / 60 SEC</span>
          <span className="signal-board__tiny">SIMULATED TELEMETRY</span>
        </div>

        <svg
          className="signal-chart"
          viewBox="0 0 520 152"
          role="img"
          aria-label="Illustrative file-operation telemetry showing an encryption spike"
        >
          <defs>
            <linearGradient id={fillId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" className="signal-chart__stop-a" />
              <stop offset="100%" className="signal-chart__stop-b" />
            </linearGradient>
          </defs>

          <g className="signal-chart__grid" aria-hidden="true">
            {[26, 58, 90, 122].map((y) => (
              <line key={`h-${y}`} x1="0" x2="520" y1={y} y2={y} />
            ))}
            {[86, 172, 258, 344, 430].map((x) => (
              <line key={`v-${x}`} x1={x} x2={x} y1="8" y2="138" />
            ))}
          </g>

          <path
            className="signal-chart__area"
            d="M0 124 L40 116 L80 127 L120 106 L160 119 L200 110 L240 124 L280 113 L320 128 L360 88 L400 42 L440 24 L480 68 L520 58 L520 152 L0 152 Z"
            fill={`url(#${fillId})`}
            aria-hidden="true"
          />

          <path
            className="signal-chart__line"
            d="M0 124 L40 116 L80 127 L120 106 L160 119 L200 110 L240 124 L280 113 L320 128 L360 88 L400 42 L440 24 L480 68 L520 58"
            aria-hidden="true"
          />

          <line className="signal-chart__drop" x1="400" y1="16" x2="400" y2="138" aria-hidden="true" />
          <circle className="signal-chart__dot" cx="400" cy="42" r="4.5" aria-hidden="true" />
          <text className="signal-chart__axis" x="0" y="150">
            T−60
          </text>
          <text className="signal-chart__axis" x="245" y="150">
            T−30
          </text>
          <text className="signal-chart__axis" x="495" y="150" textAnchor="end">
            NOW
          </text>
        </svg>

        <div className="signal-board__alarm">
          <span>ENCRYPTION SPIKE</span>
          <strong>+214%</strong>
        </div>
      </div>

      <div className="signal-board__readout">
        <div className="signal-ring">
          <svg viewBox="0 0 100 100" aria-hidden="true">
            <circle className="signal-ring__track" cx="50" cy="50" r="42" pathLength="100" />
            <circle className="signal-ring__value" cx="50" cy="50" r="42" pathLength="100" />
          </svg>
          <div className="signal-ring__label">
            <strong>0.93</strong>
            <span>RISK SCORE</span>
          </div>
        </div>

        <dl className="signal-board__metrics">
          <div>
            <dt>FEATURES</dt>
            <dd>26</dd>
          </div>
          <div>
            <dt>MODELS</dt>
            <dd>05</dd>
          </div>
          <div>
            <dt>FLAGGED</dt>
            <dd className="is-alert">07</dd>
          </div>
        </dl>
      </div>

      <div className="signal-board__feed">
        <div className="signal-board__feed-head">
          <span>FILE-EVENT STREAM</span>
          <span>14:02:13</span>
        </div>
        <div className="signal-board__events">
          {telemetry.events.map((event) => (
            <div className="signal-event" key={event.file}>
              <span className="signal-event__time">{event.time}</span>
              <span className="signal-event__file">{event.file}</span>
              <span className={`signal-event__tag is-${event.tone}`}>{event.action}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="signal-board__foot">
        <span>FLUENT BIT</span>
        <i aria-hidden="true">→</i>
        <span>INFLUXDB</span>
        <i aria-hidden="true">→</i>
        <span>XGBOOST</span>
      </div>
    </div>
  );
}
