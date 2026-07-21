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
    label: 'Part 2: Core Advanced',
    path: '/docs/java/core-java-advanced',
    to: '/docs/java/core-java-advanced/collections/collections-overview',
  },
  {
    label: 'Part 3: Modern Java',
    path: '/docs/java/java-internals-and-modern-features',
    to: '/docs/java/java-internals-and-modern-features/java8/lambda-expressions',
  },
  {
    label: 'Part 4: Database & Frameworks',
    path: '/docs/java/enterprise-java-and-frameworks',
    to: '/docs/java/enterprise-java-and-frameworks/jdbc/jdbc-intro',
  },
  {
    label: 'Part 5: Architecture',
    path: '/docs/java/architecture-and-design',
    to: '/docs/java/architecture-and-design/design-patterns/intro-design-patterns',
  },
  {
    label: 'Part 6: Practice',
    path: '/docs/java/practice-and-resources',
    to: '/docs/java/practice-and-resources/interview/java-interview-guide',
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
