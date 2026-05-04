import React from 'react';
import styles from './Button.module.css';

export default function Button({ children, variant = 'primary', className = '', ...props }) {
  const btnClass = `${styles.button} ${styles[variant]} ${className}`;
  return (
    <button className={btnClass} {...props}>
      {children}
    </button>
  );
}
