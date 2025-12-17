import React from 'react';
import Link from '@docusaurus/Link';
import clsx from 'clsx';
import styles from './styles.module.css';

export default function FuturisticRobotCard({ title, description, icon, link, linkText = "Learn More", color = "primary" }) {
  const colorClasses = {
    primary: styles.cardPrimary,
    secondary: styles.cardSecondary,
    accent: styles.cardAccent
  };

  return (
    <div className={clsx(styles.robotCard, styles.cardGlass, colorClasses[color] || colorClasses.primary)}>
      <div className={styles.cardIcon}>{icon}</div>
      <h3 className={styles.cardTitle}>{title}</h3>
      <p className={styles.cardDescription}>{description}</p>
      {link && (
        <Link to={link} className={styles.cardButton}>
          {linkText} →
        </Link>
      )}
    </div>
  );
}