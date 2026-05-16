import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import clsx from 'clsx';
import { navLinks } from '@/lib/data';
import { useScrollSpy } from '@/hooks/useScrollSpy';
import styles from '@/components/layout/Header.module.css';

const sectionIds = ['about', 'skills', 'projects', 'experience', 'contact'];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const activeId = useScrollSpy(sectionIds);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 40);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  function handleNavClick(href: string) {
    setMenuOpen(false);
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <header className={clsx(styles.header, scrolled && styles.scrolled)}>
      <div className={styles.inner}>
        <button className={styles.logo} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <span className={styles.logoMark}>AM</span>
          <span className={styles.logoText}>Alex Morgan</span>
        </button>

        <nav className={styles.nav}>
          {navLinks.map((link) => (
            <button
              key={link.href}
              className={clsx(styles.navLink, activeId === link.href.replace('#', '') && styles.active)}
              onClick={() => handleNavClick(link.href)}
            >
              {link.label}
            </button>
          ))}
        </nav>

        <button
          className={styles.cta}
          onClick={() => handleNavClick('#contact')}
        >
          Hire Me
        </button>

        <button
          className={styles.menuBtn}
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {menuOpen && (
        <div className={styles.mobileMenu}>
          {navLinks.map((link) => (
            <button
              key={link.href}
              className={clsx(styles.mobileLink, activeId === link.href.replace('#', '') && styles.active)}
              onClick={() => handleNavClick(link.href)}
            >
              {link.label}
            </button>
          ))}
          <button
            className={styles.mobileCta}
            onClick={() => handleNavClick('#contact')}
          >
            Hire Me
          </button>
        </div>
      )}
    </header>
  );
}
