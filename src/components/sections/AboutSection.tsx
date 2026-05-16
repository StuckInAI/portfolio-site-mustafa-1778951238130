import { Code2, Palette, Server, Coffee } from 'lucide-react';
import styles from '@/components/sections/AboutSection.module.css';

export default function AboutSection() {
  return (
    <section id="about" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.left}>
            <span className={styles.sectionTag}>About Me</span>
            <h2 className={styles.title}>Passionate about building<br /><span className={styles.gradient}>great experiences</span></h2>
            <p className={styles.text}>
              I'm a full-stack developer with 5+ years of experience building web applications
              that are both visually stunning and highly functional. I bridge the gap between
              design and engineering, caring deeply about every pixel and every line of code.
            </p>
            <p className={styles.text}>
              When I'm not coding, you'll find me exploring new design trends, contributing to
              open-source projects, or brewing the perfect cup of coffee. I believe the best
              software is crafted with equal parts logic and creativity.
            </p>

            <div className={styles.highlights}>
              <div className={styles.highlight}>
                <div className={styles.highlightIcon}><Code2 size={18} /></div>
                <div>
                  <div className={styles.highlightTitle}>Clean Code</div>
                  <div className={styles.highlightDesc}>Readable, maintainable, well-tested</div>
                </div>
              </div>
              <div className={styles.highlight}>
                <div className={styles.highlightIcon}><Palette size={18} /></div>
                <div>
                  <div className={styles.highlightTitle}>Design-Minded</div>
                  <div className={styles.highlightDesc}>Pixel-perfect UIs with great UX</div>
                </div>
              </div>
              <div className={styles.highlight}>
                <div className={styles.highlightIcon}><Server size={18} /></div>
                <div>
                  <div className={styles.highlightTitle}>Full-Stack</div>
                  <div className={styles.highlightDesc}>Frontend to backend, top to bottom</div>
                </div>
              </div>
              <div className={styles.highlight}>
                <div className={styles.highlightIcon}><Coffee size={18} /></div>
                <div>
                  <div className={styles.highlightTitle}>Always Learning</div>
                  <div className={styles.highlightDesc}>Keeping up with modern tech</div>
                </div>
              </div>
            </div>
          </div>

          <div className={styles.right}>
            <div className={styles.avatarWrap}>
              <div className={styles.avatarGlow} aria-hidden="true" />
              <div className={styles.avatar}>
                <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className={styles.avatarSvg}>
                  <defs>
                    <linearGradient id="avatarGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#6c63ff" />
                      <stop offset="100%" stopColor="#ff6584" />
                    </linearGradient>
                  </defs>
                  <circle cx="100" cy="100" r="100" fill="#16161f" />
                  <circle cx="100" cy="82" r="36" fill="url(#avatarGrad)" opacity="0.9" />
                  <ellipse cx="100" cy="168" rx="56" ry="44" fill="url(#avatarGrad)" opacity="0.7" />
                </svg>
              </div>
              <div className={styles.badge1}>React Expert</div>
              <div className={styles.badge2}>UI/UX Design</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
