import { useState } from 'react';
import { ExternalLink, Github, Star } from 'lucide-react';
import clsx from 'clsx';
import { projects } from '@/lib/data';
import styles from '@/components/sections/ProjectsSection.module.css';

const PROJECT_COLORS: Record<string, string> = {
  nebula: 'linear-gradient(135deg, #1a1040 0%, #2d1b69 50%, #1a1040 100%)',
  artisan: 'linear-gradient(135deg, #1a0a0f 0%, #4a1428 50%, #1a0a0f 100%)',
  mindful: 'linear-gradient(135deg, #0a1a2a 0%, #1a3a4a 50%, #0a1a2a 100%)',
  codecollab: 'linear-gradient(135deg, #0f1a0f 0%, #1a3a1a 50%, #0f1a0f 100%)',
  finance: 'linear-gradient(135deg, #1a1500 0%, #3a2e00 50%, #1a1500 100%)',
  devblog: 'linear-gradient(135deg, #0f0f1a 0%, #1e1e3a 50%, #0f0f1a 100%)',
};

export default function ProjectsSection() {
  const [showAll, setShowAll] = useState(false);
  const displayed = showAll ? projects : projects.filter((p) => p.featured);

  return (
    <section id="projects" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.sectionTag}>Projects</span>
          <h2 className={styles.title}>Featured <span className={styles.gradient}>Work</span></h2>
          <p className={styles.subtitle}>A selection of projects I've built with passion and purpose</p>
        </div>

        <div className={styles.grid}>
          {displayed.map((project, i) => (
            <div
              key={project.id}
              className={clsx(styles.card, project.featured && i === 0 && styles.cardFeatured)}
            >
              <div
                className={styles.cardImage}
                style={{ background: PROJECT_COLORS[project.image] || PROJECT_COLORS['nebula'] }}
              >
                {project.featured && (
                  <div className={styles.featuredBadge}>
                    <Star size={12} fill="currentColor" />
                    Featured
                  </div>
                )}
                <div className={styles.cardImageInner}>
                  <span className={styles.projectInitial}>{project.title.charAt(0)}</span>
                </div>
              </div>

              <div className={styles.cardBody}>
                <h3 className={styles.projectTitle}>{project.title}</h3>
                <p className={styles.projectDesc}>{project.description}</p>

                <div className={styles.tags}>
                  {project.tags.map((tag) => (
                    <span key={tag} className={styles.tag}>{tag}</span>
                  ))}
                </div>

                <div className={styles.cardActions}>
                  <a href={project.liveUrl} className={styles.btnLive}>
                    <ExternalLink size={14} />
                    Live Demo
                  </a>
                  <a href={project.repoUrl} className={styles.btnRepo}>
                    <Github size={14} />
                    Source
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.showMoreWrap}>
          <button className={styles.showMoreBtn} onClick={() => setShowAll((v) => !v)}>
            {showAll ? 'Show Less' : `Show All Projects (${projects.length})`}
          </button>
        </div>
      </div>
    </section>
  );
}
