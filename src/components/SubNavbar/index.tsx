import React from 'react';
import Link from '@docusaurus/Link';
import { useLocation } from '@docusaurus/router';
import styles from './styles.module.css';

const navItems = [
  {
    label: 'Part 1: Core Basics',
    path: '/docs/java/core-java-basics',
    to: '/docs/java/core-java-basics/fundamentals/what-is-java',
  },
  {
    label: 'Part 2: Advanced Core',
    path: '/docs/java/advanced-java-and-internals',
    to: '/docs/java/advanced-java-and-internals/collections/collections-overview',
  },
  {
    label: 'Part 3: Modern & Enterprise',
    path: '/docs/java/modern-java-and-enterprise',
    to: '/docs/java/modern-java-and-enterprise/java8/lambda-expressions',
  },
  {
    label: 'Part 4: Design & Practice',
    path: '/docs/java/design-practice-prep',
    to: '/docs/java/design-practice-prep/design-patterns/intro-design-patterns',
  },
];

export default function SubNavbar() {
  const location = useLocation();

  // Only show the sub-navbar when in the java docs
  if (!location.pathname.startsWith('/docs/java/')) {
    return null;
  }

  return (
    <div className={styles.subNavbarContainer}>
      <nav className={styles.subNavbar}>
        <ul className={styles.subNavbarList}>
          {navItems.map((item) => {
            const isActive = location.pathname.startsWith(item.path);
            return (
              <li key={item.path} className={styles.subNavbarItem}>
                <Link
                  to={item.to}
                  className={`${styles.subNavbarLink} ${isActive ? styles.active : ''}`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
