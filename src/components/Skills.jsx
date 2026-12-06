import { skillGroups } from '../data/portfolio';
import { ArrowUpRight } from './Icons';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

const signatureTools = [
  { name: 'Wireshark', role: 'Traffic analysis' },
  { name: 'Nmap', role: 'Recon & enumeration' },
  { name: 'Burp Suite', role: 'Web app testing' },
  { name: 'Splunk', role: 'SIEM & log review' },
  { name: 'Wazuh', role: 'Endpoint monitoring' },
  { name: 'Kali Linux', role: 'Security tooling' },
];

const workingLoop = [
  { step: 'Capture', detail: 'Collect the evidence' },
  { step: 'Triage', detail: 'Separate signal from noise' },
  { step: 'Assess', detail: 'Weigh the exposure' },
  { step: 'Report', detail: 'Leave a clear next step' },
];

export default function Skills() {
  return (
    <section id="skills" className="section section--skills">
      <span className="skills__ghost" aria-hidden="true">
        INDEX
      </span>

      <div className="frame">
        <Reveal>
          <SectionHeading
            index="04"
            label="CAPABILITY INDEX"
            title="Fluent in"
            accent="the fine print."
            meta="INDEX / 07"
            description="A working vocabulary across defence, networks, operating systems, and the frameworks that keep analysis honest."
          />
        </Reveal>

        <div className="skills-layout">
          <Reveal className="skills-ledger">
            <div className="skills-ledger__head">
              <span className="micro-label">SIGNATURE STACK</span>
              <span className="skills-ledger__count">06</span>
            </div>

            <ol className="skills-stack">
              {signatureTools.map((tool, index) => (
                <li key={tool.name}>
                  <span className="skills-stack__index">{String(index + 1).padStart(2, '0')}</span>
                  <span className="skills-stack__name">{tool.name}</span>
                  <span className="skills-stack__role">{tool.role}</span>
                </li>
              ))}
            </ol>

            <div className="skills-loop">
              <span className="micro-label">WORKING LOOP</span>
              <ol>
                {workingLoop.map((item) => (
                  <li key={item.step}>
                    <strong>{item.step}</strong>
                    <span>{item.detail}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="skills-ledger__foot">
              <p>Tools change. The method travels.</p>
              <a href="#projects">
                See it applied <ArrowUpRight size={13} />
              </a>
            </div>
          </Reveal>

          <div className="skills-list">
            {skillGroups.map((group, index) => (
              <Reveal key={group.title} delay={Math.min(index * 45, 180)} className="skill-row">
                <div className="skill-row__head">
                  <span className="skill-row__num">{String(index + 1).padStart(2, '0')}</span>
                  <h3>{group.title}</h3>
                  <span className="skill-row__count">{String(group.items.length).padStart(2, '0')}</span>
                </div>
                <ul className="skill-row__items">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
