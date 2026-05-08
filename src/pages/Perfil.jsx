import React from 'react';
import { Link } from 'react-router-dom';
import '../assets/css/main.css';

function Perfil() {
  const usuario = JSON.parse(localStorage.getItem('usuarioLogueado'));

  if (!usuario) return <div className="container"><p>No has iniciado sesión.</p></div>;

  return (
    <main className="dashboard-container">
      <header className="dashboard-header">
        <h1>Mi Perfil</h1>
        <p>Gestiona tu información personal y cuenta.</p>
      </header>

      <section className="skill-card" style={{ maxWidth: '600px', margin: '0 auto', padding: '2rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            {/* Foto de perfil por defecto */}
            <img 
                src="https://via.placeholder.com/150" 
                alt="Foto de perfil" 
                style={{ width: '150px', height: '150px', borderRadius: '50%', objectFit: 'cover', border: '4px solid #f1f1f1' }}
            />
            <h2 style={{ margin: '15px 0 5px 0', fontSize: '2rem' }}>{usuario.nombre}</h2>
            {/* HEMOS QUITADO LA ETIQUETA DE ROL (CLIENT/ADMIN) AQUÍ */}
        </div>

        <div style={{ borderTop: '1px solid #eee', paddingTop: '1.5rem', marginTop: '1.5rem' }}>
          <p style={{ fontSize: '1.1rem', margin: '10px 0' }}><strong>Email:</strong> {usuario.email}</p>
          <p style={{ fontSize: '1.1rem', margin: '10px 0' }}><strong>Miembro desde:</strong> {new Date(usuario.fecha_creacion).toLocaleDateString()}</p>
        </div>

        <Link to="/editar-perfil" className="btn-dashboard" style={{ display: 'block', textAlign: 'center', marginTop: '2.5rem', textDecoration: 'none' }}>
          Editar Datos del Perfil
        </Link>
      </section>
    </main>
  );
}

export default Perfil;