import { GraduationCap, Calendar, MapPin, Star } from 'lucide-react';
import { education } from '../data';
import styles from './Education.module.css';

export default function Education() {
  return (
    <section id="education" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.label}>Education</span>
          <h2 className={styles.heading}>Academic Background</h2>
        </div>

        {education.map((edu, i) => (
          <div key={i} className={styles.card}>
            <div className={styles.left}>
              <div className={styles.iconWrap}>
                <GraduationCap size={24} />
              </div>
            </div>
            <div className={styles.right}>
              <div className={styles.top}>
                <div>
                  <h3 className={styles.degree}>{edu.degree}</h3>
                  <p className={styles.institution}>{edu.institution}</p>
                </div>
                <div className={styles.gpaWrap}>
                  <Star size={14} />
                  <span>GPA {edu.gpa}</span>
                </div>
              </div>
              <div className={styles.meta}>
                <span><Calendar size={12} /> {edu.period}</span>
                <span><MapPin size={12} /> {edu.location}</span>
              </div>
              <ul className={styles.highlights}>
                {edu.highlights.map((h, j) => (
                  <li key={j}>{h}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
