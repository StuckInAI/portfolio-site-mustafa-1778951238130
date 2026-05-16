import { useState } from 'react';
import { Briefcase, ChevronRight } from 'lucide-react';
import clsx from 'clsx';
import { experiences } from '@/lib/data';
import type { Experience } from '@/types';
import styles from '@/components/sections/ExperienceSection.module.css';

export default function ExperienceSection() {
  const [activeId, setActiveId] = useState<number>(experiences[0].id);
  const active = experiences.find((e) => e.id === activeId) as Experience;

  return (
    <section id="experience" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.sectionTag}>Experience</span>
          <h2 className={styles.title}>Work <span className={styles.gradient}>History</span></h2>
          <p className={styles.subtitle}>Where I've worked and what I've built</p>
        </div>

        <div className={styles.content}>
          <div className={styles.tabs}>
            {experiences.map((exp) => (
              <button
                key={exp.id}
                className={clsx(styles.tab, activeId === exp.id && styles.tabActive)}
                onClick={() => setActiveId(exp.id)}
              >
                <div className={styles.tabCompany}>{exp.company}</div>
                <div className={styles.tabPeriod}>{exp.period}</div>
                {activeId === exp.id && <ChevronRight className={styles.tabArrow} size={16} />}
              </button>
            ))}
          </div>

          <div className={styles.detail}>
            <div className={styles.detailHeader}>
              <div className={styles.detailIcon}>
                <Briefcase size={20} />
              </div>
              <div>
                <h3 className={styles.detailRole}>{active.role}</h3>
                <div className={styles.detailMeta}>
                  <span className={styles.detailCompany}>{active.company}</span>
                  <span className={styles.detailPeriod}>{active.period}</span>
                </div>
              </div>
            </div>

            <p className={styles.detailDesc}>{active.description}</p>

            <div className={styles.skillTags}>
              {active.skills.map((skill) => (
                <span key={skill} className={styles.skillTag}>{skill}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
