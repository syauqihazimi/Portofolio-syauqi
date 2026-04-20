import { Mail, Phone, MapPin, Link2, GitBranch, Send } from 'lucide-react';
import { profile } from '../data';
import styles from './Contact.module.css';

const contactItems = [
  { icon: Mail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  { icon: Phone, label: 'Phone', value: profile.phone, href: `tel:${profile.phone}` },
  { icon: MapPin, label: 'Location', value: profile.location, href: null },
  { icon: Link2, label: 'LinkedIn', value: 'muhammad-syauqi-hazimi', href: profile.linkedin },
  { icon: GitBranch, label: 'GitHub', value: 'syauqihazimi', href: profile.github },
];

export default function Contact() {
  return (
    <section id="contact" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.label}>Contact</span>
          <h2 className={styles.heading}>Get In Touch</h2>
          <p className={styles.sub}>
            Open to new opportunities in QA, IT Risk Management, and Business Continuity.
            Feel free to reach out!
          </p>
        </div>

        <div className={styles.grid}>
          <div className={styles.left}>
            <p className={styles.desc}>
              Whether you have a project in mind, a job opportunity, or just want to say hello — 
              my inbox is always open. I'll try my best to get back to you!
            </p>
            <div className={styles.items}>
              {contactItems.map(({ icon: Icon, label, value, href }) => (
                <div key={label} className={styles.item}>
                  <div className={styles.iconWrap}>
                    <Icon size={16} />
                  </div>
                  <div>
                    <p className={styles.itemLabel}>{label}</p>
                    {href ? (
                      <a href={href} target="_blank" rel="noreferrer" className={styles.itemValue}>
                        {value}
                      </a>
                    ) : (
                      <p className={styles.itemValue}>{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <form
            className={styles.form}
            onSubmit={(e) => {
              e.preventDefault();
              window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(e.target.subject.value)}&body=${encodeURIComponent(e.target.message.value)}`;
            }}
          >
            <div className={styles.row}>
              <div className={styles.field}>
                <label className={styles.fieldLabel}>Name</label>
                <input name="name" type="text" required placeholder="Your name" className={styles.input} />
              </div>
              <div className={styles.field}>
                <label className={styles.fieldLabel}>Email</label>
                <input name="email" type="email" required placeholder="your@email.com" className={styles.input} />
              </div>
            </div>
            <div className={styles.field}>
              <label className={styles.fieldLabel}>Subject</label>
              <input name="subject" type="text" required placeholder="Subject" className={styles.input} />
            </div>
            <div className={styles.field}>
              <label className={styles.fieldLabel}>Message</label>
              <textarea name="message" required rows={5} placeholder="Your message..." className={styles.textarea} />
            </div>
            <button type="submit" className={styles.btn}>
              <Send size={16} />
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
