import React from 'react';

function FilaDesembarque({ lote, esPrioritario, onToggle }) {
  return (
    <tr style={{ backgroundColor: esPrioritario ? '#fff3cd' : 'transparent' }}>
      <td>{lote.id}</td>
      {/* Saneamiento automático de React al renderizar texto plano */}
      <td>{lote.especie}</td>
      <td>{lote.embarcacion}</td>
      <td>{lote.fecha}</td>
      <td>{lote.kilos.toLocaleString('es-CL')} kg</td>
      <td>
        <span className={`estado-${lote.estado}`}>
          {lote.estado}
        </span>
      </td>
      <td>
        <button onClick={() => onToggle(lote.id)}>
          {esPrioritario ? '⭐ Quitar Prioridad' : '☆ Marcar Prioritario'}
        </button>
      </td>
    </tr>
  );
}

export default FilaDesembarque;