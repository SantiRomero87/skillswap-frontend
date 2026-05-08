import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../assets/css/main.css';
import '../assets/css/forms.css';
import '../assets/css/busqueda.css'; // <--- Importamos el nuevo CSS

function ResultadoBusqueda() {
  const [busqueda, setBusqueda] = useState('');
  const [habilidades, setHabilidades] = useState([]); 
  const [habilidadesFiltradas, setHabilidadesFiltradas] = useState([]); 
  
  const navigate = useNavigate();

  useEffect(() => {
    const cargarHabilidades = async () => {
      try {
        const response = await fetch('http://localhost:3000/api/skills');
        if (response.ok) {
          const data = await response.json();
          setHabilidades(data);
          setHabilidadesFiltradas(data); 
        }
      } catch (error) {
        console.error("Error al cargar las habilidades:", error);
      }
    };
    cargarHabilidades();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault(); 
    const resultados = habilidades.filter(hab => 
      hab.nombre.toLowerCase().includes(busqueda.toLowerCase()) || 
      hab.categoria.toLowerCase().includes(busqueda.toLowerCase())
    );
    setHabilidadesFiltradas(resultados);
  };

  const handleProponerIntercambio = async (habilidad) => {
    const usuarioLogueado = JSON.parse(localStorage.getItem('usuarioLogueado'));

    if (!usuarioLogueado) {
      alert("Debes iniciar sesión para proponer un intercambio");
      navigate('/login');
      return;
    }

    if (usuarioLogueado.id === habilidad.id_dueno) {
      alert("No puedes proponerte un intercambio a ti mismo.");
      return;
    }

    const textoPropuesta = prompt(`Escribe tu propuesta para: ${habilidad.nombre}`);
    
    if (textoPropuesta && textoPropuesta.trim() !== "") {
      try {
        const response = await fetch('http://localhost:3000/api/messages', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            emisor_id: usuarioLogueado.id,
            receptor_id: habilidad.id_dueno,
            habilidad_id: habilidad.id,
            texto: textoPropuesta
          })
        });

        if (response.ok) {
          alert("¡Propuesta enviada con éxito!");
        }
      } catch (error) {
        console.error("Error:", error);
        alert("No se pudo enviar la propuesta.");
      }
    }
  };

  return (
    <main className="dashboard-container">
      <header className="dashboard-header" style={{ textAlign: 'center' }}>
        <h1>Buscador de Habilidades</h1>
        <form onSubmit={handleSearch} className="styled-form" style={{ maxWidth: '600px', margin: '2rem auto', display: 'flex', gap: '10px' }}>
          <input 
            type="text" 
            placeholder="¿Qué quieres aprender hoy?" 
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />
          <button type="submit" className="btn-primary" style={{ width: 'auto', marginTop: 0 }}>Buscar</button>
        </form>
      </header>

      <section className="results-grid">
        {habilidadesFiltradas.length === 0 ? (
          <p style={{ textAlign: 'center', gridColumn: '1/-1' }}>No se encontraron resultados.</p>
        ) : (
          habilidadesFiltradas.map((habilidad) => (
            <article className="skill-card-result" key={habilidad.id}>
              <div>
                <div className="skill-category">{habilidad.categoria}</div>
                <h3 className="skill-title">{habilidad.nombre}</h3>
                <p className="skill-description">{habilidad.descripcion}</p>
                <p className="skill-owner">👤 {habilidad.nombre_dueno || 'Usuario'}</p>
              </div>
              
              <button 
                onClick={() => handleProponerIntercambio(habilidad)}
                className="btn-propose"
              >
                Proponer Intercambio
              </button>
            </article>
          ))
        )}
      </section>
    </main>
  );
}

export default ResultadoBusqueda;