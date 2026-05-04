import React from 'react';
import Card from '@/components/ui/Card';

export default function AlertsSettingsPage() {
  return (
    <div>
      <h1 style={{ marginBottom: 'var(--spacing-lg)' }}>Configuración de Alertas</h1>
      <Card title="Reglas de Alerta">
        <p>Configuraciones de notificaciones.</p>
      </Card>
    </div>
  );
}
