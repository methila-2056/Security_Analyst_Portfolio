import { telemetry } from '../data/portfolio';

const TRACKS = [
  { protocol: 'TCP', detail: '10.0.4.12:53144 → 10.0.4.1:443', duration: '4.4s', delay: '0s' },
  { protocol: 'DNS', detail: '10.0.4.12 → 10.0.4.2:53', duration: '5.6s', delay: '-1.4s' },
  { protocol: 'HTTPS', detail: 'TLS 1.3 / 1,204 bytes', duration: '3.8s', delay: '-2.1s' },
  { protocol: 'ICMP', detail: 'echo request / 64 bytes', duration: '6.1s', delay: '-0.8s' },
];

export default function PacketPanel() {
  return (
    <div
      className="packet-panel"
      role="img"
      aria-label="Illustrative network capture: animated packet tracks for TCP, DNS, HTTPS and ICMP, a port exposure table, and protocol distribution."
    >
      <div className="monitor-top">
        <span className="monitor-top__id">
          NETWORK <i>/</i> ETH0
        </span>
        <span className="monitor-top__live">
          <span aria-hidden="true" /> LIVE TRACE
        </span>
      </div>

      <div className="packet-panel__trace">
        <div className="monitor-row">
          <span>PACKET TRACE</span>
          <span className="monitor-row__muted">FRAME / 0442</span>
        </div>

        <div className="packet-tracks">
          {TRACKS.map((track) => (
            <div className="packet-track" key={track.protocol}>
              <span className="packet-track__protocol">{track.protocol}</span>
              <span className="packet-track__line">
                <span
                  className="packet-track__packet"
                  style={{ '--packet-duration': track.duration, '--packet-delay': track.delay }}
                  aria-hidden="true"
                />
              </span>
              <span className="packet-track__detail">{track.detail}</span>
            </div>
          ))}
        </div>

        <div className="packet-panel__hex" aria-hidden="true">
          <span>0000</span> 45 00 00 3c 1c 46 40 00 40 06
          <span className="packet-panel__hex-muted">.. .. .. .. .. .. .. .. .. ..</span>
        </div>
      </div>

      <div className="packet-panel__bottom">
        <div className="port-table">
          <div className="monitor-row">
            <span>PORT SURFACE</span>
            <span className="monitor-row__muted">TOP 05</span>
          </div>
          <div className="port-table__rows">
            {telemetry.ports.map((row) => (
              <div className="port-row" key={row.port}>
                <span className="port-row__port">{row.port}</span>
                <span className="port-row__service">{row.service}</span>
                <span className={`port-row__state is-${row.tone}`}>{row.state}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="protocol-chart">
          <div className="monitor-row">
            <span>PROTOCOL MIX</span>
            <span className="monitor-row__muted">100%</span>
          </div>
          <div className="protocol-chart__bars">
            <div>
              <span>TCP</span>
              <i>
                <b style={{ width: '62%' }} />
              </i>
              <em>62</em>
            </div>
            <div>
              <span>DNS</span>
              <i>
                <b style={{ width: '21%' }} />
              </i>
              <em>21</em>
            </div>
            <div>
              <span>HTTPS</span>
              <i>
                <b style={{ width: '17%' }} />
              </i>
              <em>17</em>
            </div>
          </div>
        </div>
      </div>

      <div className="monitor-foot">
        <span>WIRESHARK</span>
        <i aria-hidden="true">→</i>
        <span>SURICATA</span>
        <i aria-hidden="true">→</i>
        <span>OPENVAS</span>
      </div>
    </div>
  );
}
