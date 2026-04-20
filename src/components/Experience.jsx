import { useState } from 'react';
import { MapPin, Calendar, ChevronDown, ChevronUp } from 'lucide-react';
import { experiences } from '../data';
import styles from './Experience.module.css';

function ExpCard({ exp, index }) {
  const [open, setOpen] = useState(index === 0);

  return (
    <div className={`${styles.card} ${open ? styles.active : ''}`}>
      <button className={styles.header} onClick={() => setOpen(o => !o)}>
        <div className={styles.dot}>
          <span className={styles.dotInner} />
        </div>
        <div className={styles.info}>
          <div className={styles.top}>
            <div>
              <h3 className={styles.role}>{exp.role}</h3>
              <p className={styles.company}>{exp.company}</p>
            </div>
            <span className={`${styles.type} ${styles[exp.type.toLowerCase().replace('-', '')]}`}>
              {exp.type}
            </span>
          </div>
          <div className={styles.meta}>
            <span><MapPin size={12} /> {exp.location}</span>
            <span><Calendar size={12} /> {exp.period}</span>
          </div>
        </div>
        <span className={styles.toggle}>
          {open ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </span>
      </button>

      {open && (
        <div className={styles.body}>
          <div className={styles.tags}>
            {exp.tags.map(t => (
              <span key={t} className={styles.tag}>{t}</span>
            ))}
          </div>
          <ul className={styles.bullets}>
            {exp.bullets.map((b, i) => (
              <li key={i}>{b}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default function Experience() {
  return (
    <section id="experience" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.label}>Experience</span>
          <h2 className={styles.heading}>Work History</h2>
        </div>

        <div className={styles.timeline}>
          {experiences.map((exp, i) => (
            <ExpCard key={i} exp={exp} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
