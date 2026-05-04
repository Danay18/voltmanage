import React from 'react';
import Card from '@/components/ui/Card';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';

export default function ConciergePage() {
  return (
    <div>
      <h1 style={{ marginBottom: 'var(--spacing-lg)' }}>Registro de Consumo - Conserje</h1>
      <Card title="Ingresar Lectura">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-md)', maxWidth: '400px' }}>
          <Input label="Número de Casa" placeholder="Ej. Casa #12" />
          <Input label="Lectura (kWh)" type="number" placeholder="0.00" />
          <Button>Guardar Lectura</Button>
        </div>
      </Card>
    </div>
  );
}
