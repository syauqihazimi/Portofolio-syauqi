import { skills } from '../data';
import styles from './Skills.module.css';

const categoryIcons = {
  "Quality Assurance": "🧪",
  "IT Risk & BCM": "🛡️",
  "Tools": "🔧",
  "Frameworks": "📐",
  "Soft Skills": "💡",
};

export default function Skills() {
  return (
    <section id="skills" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.label}>Skills</span>
          <h2 className={styles.heading}>Technical Expertise</h2>
        </div>

        <div className={styles.grid}>
          {Object.entries(skills).map(([category, items]) => (
            <div key={category} className={styles.card}>
              <div className={styles.cardHeader}>
                <span className={styles.emoji}>{categoryIcons[category]}</span>
                <h3 className={styles.category}>{category}</h3>
              </div>
              <div className={styles.tags}>
                {items.map(skill => (
                  <span key={skill} className={styles.tag}>{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
