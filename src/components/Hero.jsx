import { GitBranch, Link2, Mail, Phone, MapPin, ArrowDown } from 'lucide-react';
import { profile } from '../data';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.bg}>
        <div className={styles.blob1} />
        <div className={styles.blob2} />
        <div className={styles.grid} />
      </div>

      <div className={styles.inner}>
        <div className={styles.badge}>
          <span className={styles.dot} />
          Available for opportunities
        </div>

        <h1 className={styles.name}>
          {profile.name.split(' ').map((word, i) => (
            <span key={i} className={i === 1 ? styles.accent : ''}>
              {word}{' '}
            </span>
          ))}
        </h1>

        <p className={styles.title}>{profile.title}</p>
        <p className={styles.tagline}>{profile.tagline}</p>

        <div className={styles.meta}>
          <span className={styles.metaItem}>
            <MapPin size={14} />
            {profile.location}
          </span>
          <span className={styles.metaItem}>
            <Mail size={14} />
            {profile.email}
          </span>
        </div>

        <div className={styles.actions}>
          <a href="#contact" className={styles.btnPrimary}>
            Get in Touch
          </a>
          <a href="#experience" className={styles.btnSecondary}>
            View Work
            <ArrowDown size={16} />
          </a>
        </div>

        <div className={styles.socials}>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className={styles.social} aria-label="LinkedIn">
            <Link2 size={18} />
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer" className={styles.social} aria-label="GitHub">
            <GitBranch size={18} />
          </a>
          <a href={`mailto:${profile.email}`} className={styles.social} aria-label="Email">
            <Mail size={18} />
          </a>
          <a href={`tel:${profile.phone}`} className={styles.social} aria-label="Phone">
            <Phone size={18} />
          </a>
        </div>
      </div>

      <a href="#about" className={styles.scroll}>
        <ArrowDown size={16} />
        scroll
      </a>
    </section>
  );
}
