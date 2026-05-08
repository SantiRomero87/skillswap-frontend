import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../assets/css/main.css';
import '../assets/css/forms.css';

function Registro({ setIsLogged }) {
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('Las contraseñas no coinciden.');
      return;
    }

    try {
      const response = await fetch('http://localhost:3000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nombre, email, password })
      });

      const data = await response.json();

      if (response.ok) {
        alert('¡Registro exitoso! Ya puedes iniciar sesión.');
        // Limpiamos el formulario
        setNombre(''); setEmail(''); setPassword(''); setConfirmPassword('');
      } else {
        setError(data.error || 'Error al registrar.');
      }
    } catch (err) {
      setError('Error de conexión con el servidor.');
    }
  };

  return (
    <main className="container">
      <section className="auth-section">
        <h1>Crea tu cuenta</h1>
        <p>Únete a la comunidad y empieza a intercambiar.</p>

        <form onSubmit={handleSubmit} className="styled-form">
          <div className="form-group">
            <label htmlFor="nombre">Nombre Completo:</label>
            <input 
              type="text" id="nombre" value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              required placeholder="Ej. Ana García" 
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Correo Electrónico:</label>
            <input 
              type="email" id="email" value={email}
              onChange={(e) => setEmail(e.target.value)}
              required placeholder="tu@email.com" 
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="password">Contraseña:</label>
            <input 
              type="password" id="password" value={password}
              onChange={(e) => setPassword(e.target.value)}
              required minLength="6" placeholder="Mínimo 6 caracteres" 
            />
          </div>

          <div className="form-group">
            <label htmlFor="confirm_password">Confirmar Contraseña:</label>
            <input 
              type="password" id="confirm_password" value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required placeholder="Repite tu contraseña" 
            />
          </div>

          {/* Mostrar error si lo hay */}
          {error && <div style={{ color: '#e74c3c', marginBottom: '1rem', fontSize: '0.9rem' }}>{error}</div>}

          <button type="submit" className="btn-primary">Registrarme</button>
        </form>
        
        {/* Aquí está el Link arreglado que lleva al Login */}
        <p className="switch-auth">
          ¿Ya tienes cuenta? <Link to="/login">Inicia sesión aquí</Link>
        </p>
      </section>
    </main>
  );
}

export default Registro;