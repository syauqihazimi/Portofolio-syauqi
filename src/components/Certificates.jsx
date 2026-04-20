import { Award, ExternalLink } from 'lucide-react';
import { certificates } from '../data';
import styles from './Certificates.module.css';

export default function Certificates() {
  return (
    <section id="certificates" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.label}>Certificates</span>
          <h2 className={styles.heading}>Achievements & Certifications</h2>
        </div>

        <div className={styles.grid}>
          {certificates.map((cert, i) => (
            <div key={i} className={styles.card}>
              <div className={styles.cardTop}>
                <div className={styles.iconWrap}>
                  <Award size={18} />
                </div>
                <span className={styles.year}>{cert.year}</span>
              </div>
              <h3 className={styles.title}>{cert.title}</h3>
              <p className={styles.issuer}>{cert.issuer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
