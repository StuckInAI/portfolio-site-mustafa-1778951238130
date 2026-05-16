import { useState } from 'react';
import clsx from 'clsx';
import { skills } from '@/lib/data';
import type { Skill } from '@/types';
import styles from '@/components/sections/SkillsSection.module.css';

type Category = 'all' | Skill['category'];

const categories: { label: string; value: Category }[] = [
  { label: 'All', value: 'all' },
  { label: 'Frontend', value: 'frontend' },
  { label: 'Backend', value: 'backend' },
  { label: 'Design', value: 'design' },
  { label: 'Tools', value: 'tools' },
];

export default function SkillsSection() {
  const [active, setActive] = useState<Category>('all');

  const filtered = active === 'all' ? skills : skills.filter((s) => s.category === active);

  return (
    <section id="skills" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.sectionTag}>Skills</span>
          <h2 className={styles.title}>My <span className={styles.gradient}>Expertise</span></h2>
          <p className={styles.subtitle}>Technologies and tools I work with to build great products</p>
        </div>

        <div className={styles.filters}>
          {categories.map((cat) => (
            <button
              key={cat.value}
              className={clsx(styles.filterBtn, active === cat.value && styles.filterActive)}
              onClick={() => setActive(cat.value)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className={styles.grid}>
          {filtered.map((skill) => (
            <SkillCard key={skill.name} skill={skill} />
          ))}
        </div>
      </div>
    </section>
  );
}

function SkillCard({ skill }: { skill: Skill }) {
  return (
    <div className={styles.card}>
      <div className={styles.cardHeader}>
        <span className={styles.skillName}>{skill.name}</span>
        <span className={styles.skillLevel}>{skill.level}%</span>
      </div>
      <div className={styles.barTrack}>
        <div
          className={styles.barFill}
          style={{ width: `${skill.level}%` }}
        />
      </div>
      <span className={clsx(styles.categoryBadge, styles[skill.category])}>
        {skill.category}
      </span>
    </div>
  );
}
