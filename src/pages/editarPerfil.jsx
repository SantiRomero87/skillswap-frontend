import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../assets/css/main.css';
import '../assets/css/forms.css';
import '../assets/css/editar-perfil.css'; // Asegúrate de que el nombre coincida

function EditarPerfil() {
  const usuario = JSON.parse(localStorage.getItem('usuarioLogueado'));
  const navigate = useNavigate();

  const [nombre, setNombre] = useState(usuario?.nombre || '');
  const [email, setEmail] = useState(usuario?.email || '');
  const [password, setPassword] = useState(''); // Estado para la contraseña
  const [foto, setFoto] = useState("https://cdn-icons-png.flaticon.com/512/3135/3135715.png");

  const handleSubmit = (e) => {
    e.preventDefault();
    const usuarioActualizado = { ...usuario, nombre, email };
    localStorage.setItem('usuarioLogueado', JSON.stringify(usuarioActualizado));
    alert("Cambios guardados correctamente");
    navigate('/perfil');
  };

  if (!usuario) return <p>Cargando...</p>;

  return (
    <main className="seccion-editar-perfil">
      <header className="dashboard-header">
        <h1>Editar Perfil</h1>
      </header>

      <section className="tarjeta-edicion">
        <form onSubmit={handleSubmit} className="styled-form">
          
          <div className="contenedor-foto-perfil">
            <img src={foto} alt="Perfil" className="foto-vista-previa" />
            <button type="button" className="boton-cambiar-foto" onClick={() => alert("Función para cambiar foto")}>
              Cambiar Imagen
            </button>
          </div>

          <div className="form-group">
            <label>Nombre Completo:</label>
            <input type="text" value={nombre} onChange={(e) => setNombre(e.target.value)} required />
          </div>

          <div className="form-group">
            <label>Correo Electrónico:</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>

          {/* CAMPO DE CONTRASEÑA RECUPERADO */}
          <div className="form-group">
            <label>Nueva Contraseña (dejar en blanco para mantener actual):</label>
            <input 
              type="password" 
              placeholder="••••••••" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
            />
          </div>

          <div className="fila-botones-perfil">
            <button type="submit" className="btn-guardar-perfil">Guardar</button>
            <button type="button" className="btn-cancelar-perfil" onClick={() => navigate('/perfil')}>Cancelar</button>
          </div>
        </form>
      </section>
    </main>
  );
}

export default EditarPerfil;