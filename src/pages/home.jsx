import React, { useState, useEffect } from 'react'; // 1. AÑADIMOS useState y useEffect
import { useNavigate } from 'react-router-dom'; 
import '../assets/css/main.css';
import '../assets/css/forms.css';  
import'../assets/css/home.css';

function Home() {
  const navigate = useNavigate(); 
  
  // 2. VARIABLE PARA GUARDAR LAS HABILIDADES REALES
  const [habilidadesDestacadas, setHabilidadesDestacadas] = useState([]);

  // 3. DESCARGAMOS LOS DATOS AL CARGAR LA PÁGININA
  useEffect(() => {
    const cargarHabilidades = async () => {
      try {
        // Usar 127.0.0.1 suele ser más estable que 'localhost' en algunos sistemas
        const response = await fetch('http://127.0.0.1:3000/api/skills'); 
        if (response.ok) {
          const data = await response.json();
          setHabilidadesDestacadas(data);
        }
      } catch (error) {
        console.error("Error al cargar las habilidades:", error);
      }
    };

    cargarHabilidades();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    navigate('/resultados');
  };

  return (
    <main>
      <section className="hero" style={{ background: 'linear-gradient(135deg, #2c3e50, #3498db)', color: 'white', padding: '4rem 2rem', textAlign: 'center', display: 'flex', justifyContent: 'center' }}>
        <div className="hero-content" style={{ maxWidth: '600px' }}>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Aprende algo nuevo, enseña lo que sabes</h1>
          <p style={{ fontSize: '1.1rem', marginBottom: '2rem', color: '#e0e0e0' }}>
            Únete a nuestra comunidad para intercambiar idiomas, programación, música y mucho más.
          </p>
          
          <form onSubmit={handleSearch} className="search-bar" style={{ display: 'flex', gap: '0.5rem' }}>
            <input 
              type="text" 
              name="q" 
              placeholder="Ej. Aprender Python, Clases de guitarra..." 
              required 
              style={{ flex: 1, padding: '0.75rem 1rem', borderRadius: '4px', border: 'none', fontSize: '1rem' }}
            />
            <button type="submit" className="btn-search">Buscar</button>
          </form>
        </div>
      </section>

      <section className="skills-section" style={{ padding: '4rem 2rem', maxWidth: '1200px', margin: '0 auto' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '2rem', color: '#2c3e50' }}>Habilidades destacadas</h2>
        
        <div className="skills-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
          
          {/* 4. DIBUJAMOS LAS TARJETAS REALES DE LA BASE DE DATOS */}
          {habilidadesDestacadas.length === 0 ? (
            <p style={{ textAlign: 'center', width: '100%', color: '#7f8c8d' }}>Cargando habilidades increíbles...</p>
          ) : (
            // Usamos .slice(0, 3) para mostrar solo un máximo de 3 tarjetas en el Inicio
            habilidadesDestacadas.slice(0, 3).map((habilidad, index) => (
              <article className="skill-card" key={habilidad.id || index} style={{ border: '1px solid #ecf0f1', padding: '1.5rem', borderRadius: '8px', backgroundColor: 'white', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' }}>
                <div style={{ color: '#1abc9c', fontWeight: 'bold', marginBottom: '0.5rem', textTransform: 'uppercase', fontSize: '0.8rem' }}>
                  {habilidad.categoria}
                </div>
                <h3 style={{ marginTop: '0', color: '#2c3e50' }}>{habilidad.nombre}</h3>
                <p style={{ color: '#7f8c8d', fontSize: '0.95rem', height: '3rem', overflow: 'hidden' }}>
                  {habilidad.descripcion}
                </p>
                <button onClick={() => navigate('/resultados')} className="btn-outline" style={{ width: '100%', padding: '0.5rem', marginTop: '1rem', cursor: 'pointer' }}>
                  Ver más
                </button>
              </article>
            ))
          )}

        </div>
      </section>
    </main>
  );
}

export default Home;