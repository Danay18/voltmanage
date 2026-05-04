import React from 'react';
import Link from 'next/link';
import styles from './login.module.css';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';

export default function LoginPage() {
  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h1 className={styles.title}>VoltManage Pro</h1>
        <p className={styles.subtitle}>Inicio de Sesión</p>
        
        <form className={styles.form}>
          <Input id="email" type="email" label="Correo Electrónico" placeholder="admin@smartgrid.com" required />
          <Input id="password" type="password" label="Contraseña" placeholder="••••••••" required />
          <Link href="/dashboard" passHref legacyBehavior>
            <Button type="button" className={styles.submitBtn} style={{ width: '100%' }}>Ingresar</Button>
          </Link>
        </form>
      </div>
    </div>
  );
}
