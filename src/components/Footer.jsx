import { GitBranch, Link2, Mail } from 'lucide-react';
import { profile } from '../data';
import styles from './Footer.module.css';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <p className={styles.copy}>
          © {year} <span>{profile.name}</span>. Built with React + Vite.
        </p>
        <div className={styles.socials}>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <Link2 size={16} />
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
            <GitBranch size={16} />
          </a>
          <a href={`mailto:${profile.email}`} aria-label="Email">
            <Mail size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}
