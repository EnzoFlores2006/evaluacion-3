import React from 'react';
import FilaDesembarque from './FilaDesembarque';

function ListaDesembarques({ datos, prioritarios, onTogglePrioritario }) {
  if (datos.length === 0) {
    return <p>No se encontraron registros que coincidan con la búsqueda.</p>;
  }

  return (
    <table border="1" style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px' }}>
      <thead>
        <tr style={{ backgroundColor: '#f2f2f2' }}>
          <th>ID</th>
          <th>Especie</th>
          <th>Embarcación</th>
          <th>Fecha</th>
          <th>Kilos</th>
          <th>Estado</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        {datos.map((lote) => (
          <FilaDesembarque 
            key={lote.id} 
            lote={lote} 
            esPrioritario={prioritarios.includes(lote.id)}
            onToggle={onTogglePrioritario}
          />
        ))}
      </tbody>
    </table>
  );
}

export default ListaDesembarques;