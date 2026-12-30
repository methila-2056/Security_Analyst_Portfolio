import { useEffect, useRef } from 'react';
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

const rowTones = ['butter', 'lilac', 'mint', 'blush', 'sky', 'peach', 'butter'];

export default function Skills() {
  const sectionRef = useRef(null);

  // Floating chips snap back when hovered. Because a chip can drift outside
  // its resting box, plain :hover flickers at the edges — keep a chip settled
  // while the cursor is anywhere inside its float envelope.
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    let active = null;

    const settle = (chip) => {
      if (chip === active) return;
      active?.classList.remove('is-settled');
      active = chip;
      active?.classList.add('is-settled');
    };

    const onPointerMove = (event) => {
      if (event.pointerType === 'touch') return;

      const chip = event.target.closest?.('.skill-row__items > li');
      if (chip && section.contains(chip)) {
        settle(chip);
        return;
      }

      if (!active) return;

      const rect = active.getBoundingClientRect();
      const inside =
        event.clientX > rect.left - 10 &&
        event.clientX < rect.right + 10 &&
        event.clientY > rect.top - 20 &&
        event.clientY < rect.bottom + 6;

      if (!inside) settle(null);
    };

    const onPointerLeave = () => settle(null);

    section.addEventListener('pointermove', onPointerMove);
    section.addEventListener('pointerleave', onPointerLeave);

    return () => {
      section.removeEventListener('pointermove', onPointerMove);
      section.removeEventListener('pointerleave', onPointerLeave);
      active?.classList.remove('is-settled');
    };
  }, []);

  return (
    <section id="skills" className="section section--skills" ref={sectionRef}>
      <div className="frame">
        <Reveal>
          <SectionHeading
            index="04"
            label="CAPABILITY INDEX"
            title="Fluent in"
            accent="the fine print."
            meta="INDEX / 07"
            tone="butter"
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
              <a className="chip-link chip-link--arrow" href="#projects">
                See it applied <ArrowUpRight size={13} />
              </a>
            </div>
          </Reveal>

          <div className="skills-list">
            {skillGroups.map((group, index) => (
              <Reveal
                key={group.title}
                delay={Math.min(index * 45, 180)}
                className={`skill-row tone-${rowTones[index % rowTones.length]}`}
              >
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
