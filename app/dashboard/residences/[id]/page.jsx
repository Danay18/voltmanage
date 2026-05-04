import React from 'react';
import Card from '@/components/ui/Card';

export default function ResidenceDetailPage({ params }) {
  // En Next.js 15+ los params se acceden de forma asíncrona, pero para este placeholder podemos usar un fallback
  // Aquí asumo Next.js 14 o uso básico temporal
  const { id } = params || { id: 'Desconocido' };
  
  return (
    <div>
      <h1 style={{ marginBottom: 'var(--spacing-lg)' }}>Detalle de Residencia - Casa #{id}</h1>
      <Card title={`Consumo Histórico Casa #${id}`}>
        <p>Gráficos específicos de la casa.</p>
      </Card>
    </div>
  );
}
