import { useState, useEffect } from 'react';
import ListaDesembarques from './components/ListaDesembarques';

function App() {
  const [desembarques, setDesembarques] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filtro, setFiltro] = useState('');

  const [prioritarios, setPrioritarios] = useState(() => {
    const guardados = localStorage.getItem('lotes_prioritarios');
    return guardados ? JSON.parse(guardados) : [];
  });

  useEffect(() => {
    const cargarDatos = async () => {
      try {
        setLoading(true);
        const url = import.meta.env.VITE_API_URL; 
        
        const respuesta = await fetch(url);
        if (!respuesta.ok) {
          throw new Error('No se pudo conectar con el servicio de datos.');
        }
        
        const datos = await respuesta.json();
        setDesembarques(datos.desembarques || datos); 
        setError(null);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    cargarDatos();
  }, []);

  useEffect(() => {
    localStorage.setItem('lotes_prioritarios', JSON.stringify(prioritarios));
  }, [prioritarios]);

  const togglePrioritario = (id) => {
    if (prioritarios.includes(id)) {
      setPrioritarios(prioritarios.filter(pId => pId !== id));
    } else {
      setPrioritarios([...prioritarios, id]);
    }
  };

  const manejarCambioFiltro = (e) => {
    const valorOriginal = e.target.value;
    const valorSaneado = valorOriginal.replace(/[<>/]/g, ''); 
    setFiltro(valorSaneado);
  };

  const registrosFiltrados = desembarques.filter(item => {
    const termino = filtro.toLowerCase().trim();
    return (
      item.especie.toLowerCase().includes(termino) ||
      item.estado.toLowerCase().includes(termino)
    );
  });

  if (loading) return <div style={{ padding: '20px' }}>Cargando datos de la pesquera...</div>;
  if (error) return <div style={{ padding: '20px', color: 'red' }}>⚠️ Error: {error}</div>;

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <header>
        <h1>Pesquera Talcahuano Sur SpA</h1>
        <h2>Panel de Control de Desembarques Diarios</h2>
      </header>

      <div style={{ margin: '20px 0', padding: '10px', background: '#f9f9f9', borderRadius: '4px' }}>
        <label htmlFor="buscador" style={{ fontWeight: 'bold', marginRight: '10px' }}>
          Filtrar por Especie o Estado:
        </label>
        <input
          id="buscador"
          type="text"
          value={filtro}
          onChange={manejarCambioFiltro}
          placeholder="Ej: Jurel, Merluza, pendiente, rechazado..."
          style={{ width: '300px', padding: '5px' }}
        />
      </div>

      <ListaDesembarques 
        datos={registrosFiltrados} 
        prioritarios={prioritarios}
        onTogglePrioritario={togglePrioritario}
      />
    </div>
  );
}

export default App;