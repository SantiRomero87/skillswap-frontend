import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom'; 
import '../assets/css/main.css';
import '../assets/css/forms.css';

function Login({ setIsLogged }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate(); // <--- IMPORTANTE: Esto faltaba

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const response = await fetch('http://localhost:3000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (data.success) {
        // 1. Guardamos el usuario con su ROL
        localStorage.setItem('usuarioLogueado', JSON.stringify(data.user));
        setIsLogged(true);

        // 2. Redirección según rol
        if (data.user.rol === 'ADMIN') {
          navigate('/admin'); 
        } else {
          navigate('/dashboard');
        }
      } else {
        alert('Correo o contraseña incorrectos');
      }
    } catch (error) {
      console.error("Error en el login:", error);
      alert("Error al conectar con el servidor");
    }
  };

  return (
    <main className="container">
      <section className="auth-section">
        <h1>Bienvenido a SkillSwap</h1>
        <form onSubmit={handleSubmit} className="styled-form">
          <div className="form-group">
            <label>Correo Electrónico:</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>
          <div className="form-group">
            <label>Contraseña:</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>
          <button type="submit" className="btn-primary">Iniciar Sesión</button>
        </form>
        <p className="switch-auth">¿No tienes cuenta? <Link to="/registro">Regístrate</Link></p>
      </section>
    </main>
  );
}

export default Login;