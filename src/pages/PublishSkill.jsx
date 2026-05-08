import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../assets/css/main.css';
import '../assets/css/forms.css';

function PublishSkill() {
  // Estados para capturar lo que escribe el usuario
  const [titulo, setTitulo] = useState('');
  const [categoria, setCategoria] = useState('');
  const [descripcion, setDescripcion] = useState('');
  
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    // 1. Recuperamos el usuario logueado del localStorage para saber su ID
    const userString = localStorage.getItem('usuarioLogueado');
    
    if (!userString) {
      alert("Debes estar iniciado sesión para publicar una habilidad.");
      navigate('/login');
      return;
    }

    const user = JSON.parse(userString);

    // 2. Enviamos los datos al servidor
    try {
      const response = await fetch('http://localhost:3000/api/skills', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          nombre: titulo,      // IMPORTANTE: Tu server.js espera "nombre"
          descripcion: descripcion,
          categoria: categoria,
          id_dueno: user.id    // IMPORTANTE: Tu server.js espera "id_dueno"
        }),
      });

      const data = await response.json();

      if (response.ok) {
        alert('¡Habilidad publicada con éxito!');
        // Redirigimos al Dashboard para ver la nueva habilidad en la lista
        navigate('/dashboard');
      } else {
        alert('Error al publicar: ' + (data.error || 'Error desconocido'));
      }
    } catch (error) {
      console.error("Error de conexión:", error);
      alert('No se pudo conectar con el servidor. Asegúrate de que el backend esté corriendo.');
    }
  };

  return (
    <main className="container" style={{ maxWidth: '800px', width: '100%', margin: '0 auto', padding: '2rem' }}>
      <section className="auth-section" style={{ maxWidth: '100%', backgroundColor: 'white', padding: '2rem', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
        <h1 style={{ color: '#2c3e50', marginBottom: '1rem' }}>Ofrece tus conocimientos</h1>
        <p style={{ color: '#7f8c8d', marginBottom: '2rem' }}>Comparte lo que sabes y ayuda a otros a crecer.</p>

        <form onSubmit={handleSubmit} className="styled-form">
          <div className="form-group" style={{ marginBottom: '1.5rem' }}>
            <label htmlFor="titulo" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Título de la habilidad:</label>
            <input 
              type="text" 
              id="titulo" 
              value={titulo}
              onChange={(e) => setTitulo(e.target.value)}
              required 
              placeholder="Ej. Clases de conversación en inglés" 
              style={{ width: '100%', padding: '0.75rem', borderRadius: '4px', border: '1px solid #ddd' }}
            />
          </div>

          <div className="form-group" style={{ marginBottom: '1.5rem' }}>
            <label htmlFor="categoria" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Categoría:</label>
            <select 
              id="categoria" 
              value={categoria}
              onChange={(e) => setCategoria(e.target.value)} 
              required
              style={{ width: '100%', padding: '0.75rem', borderRadius: '4px', border: '1px solid #ddd' }}
            >
              <option value="" disabled>Selecciona una categoría...</option>
              <option value="idiomas">Idiomas</option>
              <option value="programacion">Programación</option>
              <option value="deporte">Deporte</option>
              <option value="musica">Música</option>
              <option value="otros">Otros</option>
            </select>
          </div>

          <div className="form-group" style={{ marginBottom: '1.5rem' }}>
            <label htmlFor="descripcion" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Descripción detallada:</label>
            <textarea 
              id="descripcion" 
              value={descripcion}
              onChange={(e) => setDescripcion(e.target.value)}
              required 
              placeholder="Explica tu nivel, metodología, qué buscas intercambiar..."
              style={{ width: '100%', padding: '0.75rem', border: '1px solid #ddd', borderRadius: '4px', minHeight: '120px', fontFamily: 'inherit' }}
            />
          </div>

          <button type="submit" className="btn-primary" style={{ width: '100%', padding: '1rem', backgroundColor: '#1abc9c', color: 'white', border: 'none', borderRadius: '4px', fontSize: '1rem', cursor: 'pointer', fontWeight: 'bold' }}>
            Publicar Habilidad Ahora
          </button>
        </form>
      </section>
    </main>
  );
}

export default PublishSkill;