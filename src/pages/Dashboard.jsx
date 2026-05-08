import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../assets/css/main.css';
import '../assets/css/dashboard.css';

function Dashboard() {
  const [misHabilidades, setMisHabilidades] = useState([]);
  const [misMensajes, setMisMensajes] = useState([]);
  const [usuario, setUsuario] = useState(null);

  useEffect(() => {
    const datosGuardados = localStorage.getItem('usuarioLogueado');
    if (datosGuardados) {
      const user = JSON.parse(datosGuardados);
      setUsuario(user);
      cargarDatos(user.id);
    }
  }, []);

  const cargarDatos = (userId) => {
    fetch(`http://localhost:3000/api/skills/user/${userId}`)
      .then(res => res.json())
      .then(data => setMisHabilidades(data));

    fetch(`http://localhost:3000/api/mensajes/user/${userId}`)
      .then(res => res.json())
      .then(data => setMisMensajes(data));
  };

  // FUNCIÓN PARA BORRAR
  const handleDelete = async (id) => {
    if (window.confirm("¿Seguro que quieres eliminar esta habilidad?")) {
      try {
        const res = await fetch(`http://localhost:3000/api/skills/${id}`, { method: 'DELETE' });
        if (res.ok) {
          setMisHabilidades(misHabilidades.filter(h => h.id !== id));
        }
      } catch (error) { alert("Error al borrar"); }
    }
  };

  // FUNCIÓN PARA EDITAR
  const handleEdit = async (hab) => {
    const nuevoNombre = prompt("Nuevo título:", hab.nombre);
    if (!nuevoNombre) return;
    const nuevaDesc = prompt("Nueva descripción:", hab.descripcion);
    
    try {
      const res = await fetch(`http://localhost:3000/api/skills/${hab.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          nombre: nuevoNombre, 
          descripcion: nuevaDesc || hab.descripcion, 
          categoria: hab.categoria 
        })
      });
      if (res.ok) {
        // Refrescamos los datos
        cargarDatos(usuario.id);
      }
    } catch (error) { alert("Error al editar"); }
  };

  return (
    <main className="dashboard-container">
      <header className="dashboard-header">
        <h1>Bienvenido/a, <span className="highlight">{usuario ? usuario.nombre : 'Santiago'}</span> 👋</h1>
        <p>Gestiona tus conocimientos e intercambios desde aquí.</p>
      </header>
      
      <div className="dashboard-grid">
        <section className="dashboard-column">
          <div className="column-header">
            <h2>Mis Publicaciones</h2>
            <Link to="/publicar-habilidad" className="btn-dashboard">+ Nueva Habilidad</Link>
          </div>

          <div className="column-list">
            {misHabilidades.length > 0 ? (
              misHabilidades.map(hab => (
                <div key={hab.id} className="skill-card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <h3>{hab.nombre}</h3>
                      <span className="category-tag">{hab.categoria}</span>
                    </div>
                    <div style={{ display: 'flex', gap: '10px' }}>
                      <button onClick={() => handleEdit(hab)} style={{ cursor: 'pointer', background: 'none', border: 'none', fontSize: '1.2rem' }}>✏️</button>
                      <button onClick={() => handleDelete(hab.id)} style={{ cursor: 'pointer', background: 'none', border: 'none', fontSize: '1.2rem' }}>🗑️</button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="empty-state"><p>Aún no has publicado nada.</p></div>
            )}
          </div>
        </section>

        <section className="dashboard-column">
          <div className="column-header"><h2>Buzón de Propuestas</h2></div>
          <div className="column-list">
            {misMensajes.length > 0 ? (
              misMensajes.map(msg => (
                <div key={msg.id} className="message-card">
                  <div className="message-info">
                    <span className="message-sender">De: {msg.nombre_emisor}</span>
                    <span className="message-date">{new Date(msg.fecha).toLocaleDateString()}</span>
                  </div>
                  <p className="message-text">"{msg.texto}"</p>
                  <div className="message-footer">Interés en: <strong>{msg.nombre_habilidad}</strong></div>
                </div>
              ))
            ) : (
              <div className="empty-state"><span className="empty-icon">📩</span><h4>Sin mensajes todavía</h4></div>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}

export default Dashboard;