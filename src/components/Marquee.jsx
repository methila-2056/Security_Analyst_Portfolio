const items = [
  'Security Operations',
  'Threat Detection',
  'Vulnerability Assessment',
  'Incident Response',
  'SIEM Monitoring',
  'MITRE ATT&CK',
  'Network Defense',
  'OWASP Top 10',
  'Log Analysis',
];

export default function Marquee() {
  return (
    <div className="marquee-wrap" aria-hidden="true">
      <div className="marquee-band">
        <div className="marquee-band__track">
          {[0, 1].map((copy) => (
            <div className="marquee-band__set" key={copy}>
              {items.map((item) => (
                <span className="marquee-band__item" key={`${copy}-${item}`}>
                  {item}
                  <i>✦</i>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
