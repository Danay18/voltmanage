import React from 'react';
import styles from './Input.module.css';

export default function Input({ label, id, className = '', ...props }) {
  return (
    <div className={`${styles.container} ${className}`}>
      {label && <label htmlFor={id} className={styles.label}>{label}</label>}
      <input id={id} className={styles.input} {...props} />
    </div>
  );
}
