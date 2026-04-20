import { Shield, Code2, Award } from 'lucide-react';
import { profile } from '../data';
import styles from './About.module.css';

const highlights = [
  { icon: Code2, label: "QA Engineer", desc: "3+ years in software testing" },
  { icon: Shield, label: "IT Risk & BCM", desc: "ISO 22301 certified practitioner" },
  { icon: Award, label: "QRMO Certified", desc: "BNSP qualified, TOEFL 566" },
];

export default function About() {
  return (
    <section id="about" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.label}>About Me</span>
          <h2 className={styles.heading}>Who I Am</h2>
        </div>

        <div className={styles.grid}>
          <div className={styles.text}>
            <p className={styles.lead}>
              Hi, I'm <strong>Syauqi</strong> — a QA Engineer with a growing passion for IT Risk Management and Business Continuity.
            </p>
            <p className={styles.body}>
              I started my career ensuring software quality through rigorous testing, API validation, and integration testing. Over time, I expanded my expertise into IT risk management, business continuity planning, and compliance frameworks like ISO 22301 and COBIT 5.
            </p>
            <p className={styles.body}>
              Currently at PT. Permodalan Nasional Madani, I help protect organizational operations through risk analysis, business impact assessment, and continuity planning — bridging technical expertise with strategic risk thinking.
            </p>
          </div>

          <div className={styles.cards}>
            {highlights.map(({ icon: Icon, label, desc }) => (
              <div key={label} className={styles.card}>
                <div className={styles.iconWrap}>
                  <Icon size={20} />
                </div>
                <div>
                  <p className={styles.cardLabel}>{label}</p>
                  <p className={styles.cardDesc}>{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
