import React from 'react';
import Link from 'next/link';
import styles from './layout.module.css';

export default function DashboardLayout({ children }) {
  return (
    <div className={styles.layout}>
      <aside className={styles.sidebar}>
        <div className={styles.logo}>VoltManage Pro</div>
        <nav className={styles.nav}>
          <Link href="/dashboard" className={styles.navLink}>Visión General</Link>
          <Link href="/dashboard/analytics" className={styles.navLink}>Análisis Avanzado</Link>
          <Link href="/dashboard/efficiency" className={styles.navLink}>Eficiencia Energética</Link>
          <Link href="/dashboard/concierge" className={styles.navLink}>Registro Conserje</Link>
          <Link href="/dashboard/settings/alerts" className={styles.navLink}>Alertas</Link>
        </nav>
        <div className={styles.footer}>
          <Link href="/login" className={styles.logoutLink}>Cerrar Sesión</Link>
        </div>
      </aside>
      <main className={styles.main}>
        {children}
      </main>
    </div>
  );
}
