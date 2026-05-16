import { Github, Linkedin, ArrowDown, Sparkles } from 'lucide-react';
import styles from '@/components/sections/HeroSection.module.css';

export default function HeroSection() {
  function scrollToAbout() {
    const el = document.getElementById('about');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <section className={styles.hero}>
      <div className={styles.bgGrid} aria-hidden="true" />
      <div className={styles.bgGlow1} aria-hidden="true" />
      <div className={styles.bgGlow2} aria-hidden="true" />

      <div className={styles.container}>
        <div className={styles.badge}>
          <Sparkles size={14} />
          <span>Available for new opportunities</span>
        </div>

        <h1 className={styles.title}>
          Hi, I'm <span className={styles.gradient}>Alex Morgan</span>
        </h1>

        <p className={styles.subtitle}>
          Full-Stack Developer &amp; UI Designer
        </p>

        <p className={styles.description}>
          I craft beautiful, performant digital experiences that users love.
          Specializing in React ecosystems, modern design systems, and scalable backend architectures.
        </p>

        <div className={styles.actions}>
          <button
            className={styles.btnPrimary}
            onClick={() => {
              const el = document.getElementById('projects');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            View My Work
          </button>
          <button
            className={styles.btnSecondary}
            onClick={() => {
              const el = document.getElementById('contact');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            Get In Touch
          </button>
        </div>

        <div className={styles.socials}>
          <a href="#" className={styles.socialLink} aria-label="GitHub">
            <Github size={20} />
          </a>
          <a href="#" className={styles.socialLink} aria-label="LinkedIn">
            <Linkedin size={20} />
          </a>
        </div>

        <div className={styles.stats}>
          <div className={styles.stat}>
            <span className={styles.statValue}>5+</span>
            <span className={styles.statLabel}>Years Exp.</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.stat}>
            <span className={styles.statValue}>40+</span>
            <span className={styles.statLabel}>Projects Done</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.stat}>
            <span className={styles.statValue}>20+</span>
            <span className={styles.statLabel}>Happy Clients</span>
          </div>
        </div>
      </div>

      <button className={styles.scrollDown} onClick={scrollToAbout} aria-label="Scroll down">
        <ArrowDown size={18} />
      </button>
    </section>
  );
}
