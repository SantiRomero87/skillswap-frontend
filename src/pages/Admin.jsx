import React, { useState, useEffect } from 'react';
import '../assets/css/main.css';
import '../assets/css/admin.css';

function Admin() {
  const [usuarios, setUsuarios] = useState([]);
  
  // 1. NUEVOS ESTADOS: Para saber a quién hemos seleccionado y qué habilidades tiene
  const [usuarioSeleccionado, setUsuarioSeleccionado] = useState(null);
  const [habilidadesUsuario, setHabilidadesUsuario] = useState([]);

  useEffect(() => {
    fetch('http://localhost:3000/api/admin/users')
      .then(res => res.json())
      .then(data => setUsuarios(data));
  }, []);

  const eliminarUsuario = async (id) => {
    if (window.confirm("¿Seguro que quieres eliminar este usuario? (Se borrarán también sus habilidades)")) {
      const res = await fetch(`http://localhost:3000/api/admin/users/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setUsuarios(usuarios.filter(u => u.id !== id));
        // Si borramos al usuario que estamos viendo, cerramos su pestaña
        if (usuarioSeleccionado && usuarioSeleccionado.id === id) {
          setUsuarioSeleccionado(null);
        }
      }
    }
  };

  // 2. NUEVA FUNCIÓN: Pedir las habilidades del usuario seleccionado
  const verHabilidades = async (usuario) => {
    try {
      // Usamos la ruta que ya tienes en server.js para ver habilidades de un usuario
      const response = await fetch(`http://localhost:3000/api/skills/user/${usuario.id}`);
      if (response.ok) {
        const data = await response.json();
        setHabilidadesUsuario(data);
        setUsuarioSeleccionado(usuario);
        // Hacemos scroll suave hacia la tabla de abajo
        setTimeout(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' }), 100);
      }
    } catch (error) {
      console.error("Error al cargar habilidades:", error);
    }
  };

  // 3. NUEVA FUNCIÓN: Borrar una habilidad específica como administrador
  const eliminarHabilidadAdmin = async (idHabilidad) => {
    if (window.confirm("ADMIN: ¿Seguro que quieres borrar esta publicación?")) {
      try {
        // Usamos la ruta genérica de borrar habilidad
        const response = await fetch(`http://localhost:3000/api/skills/${idHabilidad}`, { method: 'DELETE' });
        if (response.ok) {
          // Quitamos la habilidad de la pantalla
          setHabilidadesUsuario(habilidadesUsuario.filter(h => h.id !== idHabilidad));
        }
      } catch (error) {
        alert("Error al eliminar la habilidad.");
      }
    }
  };

  return (
    <main className="dashboard-container">
      <header className="dashboard-header">
        <h1>Panel de Administración 🛠️</h1>
        <p>Gestión global de usuarios y moderación de contenido.</p>
      </header>

      <div className="admin-content">
        <section className="admin-section">
          <h2>Gestión de Usuarios</h2>
          <div className="table-responsive">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Nombre</th>
                  <th>Email</th>
                  <th>Rol</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {usuarios.map(u => (
                  <tr key={u.id}>
                    <td>{u.id}</td>
                    <td>{u.nombre}</td>
                    <td>{u.email}</td>
                    <td>
                      <span className={`badge ${u.rol === 'ADMIN' ? 'btn-warning' : 'badge-user'}`}>
                        {u.rol}
                      </span>
                    </td>
                    <td>
                      {/* BOTÓN NUEVO: Para abrir el detalle de habilidades */}
                      <button 
                        onClick={() => verHabilidades(u)} 
                        className="btn-small"
                        style={{ backgroundColor: '#3498db', marginRight: '8px' }}
                      >
                        Ver Habilidades
                      </button>
                      <button 
                        onClick={() => eliminarUsuario(u.id)} 
                        className="btn-small btn-danger"
                      >
                        Eliminar User
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 4. NUEVA SECCIÓN: Solo se muestra si has hecho clic en "Ver Habilidades" */}
        {usuarioSeleccionado && (
          <section className="admin-section" style={{ marginTop: '2rem', borderTop: '4px solid #3498db' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h2>Moderación: Habilidades de {usuarioSeleccionado.nombre}</h2>
              <button onClick={() => setUsuarioSeleccionado(null)} className="btn-small btn-warning">
                Ocultar
              </button>
            </div>

            {habilidadesUsuario.length === 0 ? (
              <p>Este usuario no tiene ninguna publicación activa.</p>
            ) : (
              <div className="table-responsive">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Categoría</th>
                      <th>Nombre de Habilidad</th>
                      <th>Descripción</th>
                      <th>Acción Admin</th>
                    </tr>
                  </thead>
                  <tbody>
                    {habilidadesUsuario.map(h => (
                      <tr key={h.id}>
                        <td><span className="badge badge-user">{h.categoria}</span></td>
                        <td><strong>{h.nombre}</strong></td>
                        <td style={{ fontSize: '0.9rem', color: '#666' }}>{h.descripcion}</td>
                        <td>
                          <button 
                            onClick={() => eliminarHabilidadAdmin(h.id)} 
                            className="btn-small btn-danger"
                          >
                            Borrar Publicación
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}

      </div>
    </main>
  );
}

export default Admin;