import { Github, Twitter, Linkedin, Mail } from 'lucide-react';
import styles from '@/components/layout/Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <p className={styles.copy}>
          © {new Date().getFullYear()} Alex Morgan. Crafted with care.
        </p>
        <div className={styles.socials}>
          <a href="#" aria-label="GitHub" className={styles.social}><Github size={18} /></a>
          <a href="#" aria-label="Twitter" className={styles.social}><Twitter size={18} /></a>
          <a href="#" aria-label="LinkedIn" className={styles.social}><Linkedin size={18} /></a>
          <a href="#" aria-label="Email" className={styles.social}><Mail size={18} /></a>
        </div>
      </div>
    </footer>
  );
}
