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
      className="viz-card viz-packet"
      role="img"
      aria-label="Illustrative network capture: animated packet tracks for TCP, DNS, HTTPS and ICMP, a port exposure table, and protocol distribution."
    >
      <div className="viz-top">
        <span className="viz-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="viz-id">
          NETWORK <i>/</i> ETH0
        </span>
        <span className="viz-live">
          <span aria-hidden="true" /> LIVE TRACE
        </span>
      </div>

      <div className="viz-packet__trace">
        <div className="viz-row">
          <span>PACKET TRACE</span>
          <span className="viz-muted">FRAME / 0442</span>
        </div>

        <div className="viz-tracks">
          {TRACKS.map((track) => (
            <div className="viz-track" key={track.protocol}>
              <span className="viz-track__proto">{track.protocol}</span>
              <span className="viz-track__line">
                <span
                  className={`viz-track__packet viz-track__packet--${track.protocol.toLowerCase()}`}
                  style={{ '--packet-duration': track.duration, '--packet-delay': track.delay }}
                  aria-hidden="true"
                />
              </span>
              <span className="viz-track__detail">{track.detail}</span>
            </div>
          ))}
        </div>

        <div className="viz-hex" aria-hidden="true">
          <span>0000</span> 45 00 00 3c 1c 46 40 00 40 06
          <span className="viz-hex__muted">.. .. .. .. .. .. .. .. .. ..</span>
        </div>
      </div>

      <div className="viz-packet__bottom">
        <div className="viz-ports">
          <div className="viz-row">
            <span>PORT SURFACE</span>
            <span className="viz-muted">TOP 05</span>
          </div>
          <div className="viz-ports__rows">
            {telemetry.ports.map((row) => (
              <div className="viz-port" key={row.port}>
                <span className="viz-port__port">{row.port}</span>
                <span className="viz-port__service">{row.service}</span>
                <span className={`viz-port__state is-${row.tone}`}>{row.state}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="viz-mix">
          <div className="viz-row">
            <span>PROTOCOL MIX</span>
            <span className="viz-muted">100%</span>
          </div>
          <div className="viz-bars">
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

      <div className="viz-foot">
        <span>WIRESHARK</span>
        <i aria-hidden="true">→</i>
        <span>SURICATA</span>
        <i aria-hidden="true">→</i>
        <span>OPENVAS</span>
      </div>
    </div>
  );
}
