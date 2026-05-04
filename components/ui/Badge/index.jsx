import React from 'react';
import styles from './Badge.module.css';

export default function Badge({ children, status = 'active', className = '' }) {
  const badgeClass = `${styles.badge} ${styles[status]} ${className}`;
  return (
    <span className={badgeClass}>
      {children}
    </span>
  );
}
