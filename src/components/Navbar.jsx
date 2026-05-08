import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Navbar({ isLogged, setIsLogged }) {
  const navigate = useNavigate();

  // Función para cerrar sesión
  const handleLogout = () => {
    localStorage.removeItem('usuarioLogueado'); // Borramos la memoria
    setIsLogged(false); // Le decimos a React que ya no estamos logueados
    navigate('/login'); // Echamos al usuario a la pantalla de login
  };

  return (
    <nav style={styles.navbar}>
      <div className="navbar-logo">
        <Link to={isLogged ? "/dashboard" : "/"} style={styles.logo}>
          SkillSwap
        </Link>
      </div>

      <ul style={styles.linksList}>
        {/* Enlaces que ve todo el mundo */}
        <li><Link to="/" style={styles.link}>Inicio</Link></li>
        <li><Link to="/resultados" style={styles.link}>Buscador</Link></li>

        {/* Enlaces dinámicos según si estás logueado o no */}
        {isLogged ? (
          <>
            <li><Link to="/dashboard" style={styles.link}>Mi Panel</Link></li>
            
            {/* AQUÍ AÑADIMOS EL BOTÓN DE PERFIL */}
            <li><Link to="/perfil" style={styles.link}>Mi Perfil</Link></li>
            
            <li>
              <button onClick={handleLogout} style={styles.logoutBtn}>
                Cerrar Sesión
              </button>
            </li>
          </>
        ) : (
          <>
            <li>
                <Link to="/login" style={styles.link}>Iniciar Sesión
                </Link></li>
            <li>
              <Link to="/registro" style={styles.registerBtn}>
                Regístrate
              </Link>
            </li>
        
          </>
        )}
      </ul>
    </nav>
  );
}

// Usamos estilos rápidos integrados para que se vea bien desde el minuto cero
const styles = {
  navbar: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '1rem 2rem',
    backgroundColor: '#2c3e50',
    color: 'white',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
  },
  logo: {
    color: '#1abc9c',
    textDecoration: 'none',
    fontSize: '1.5rem',
    fontWeight: 'bold'
  },
  linksList: {
    display: 'flex',
    listStyle: 'none',
    gap: '1.5rem',
    margin: 0,
    alignItems: 'center'
  },
  link: {
    color: 'white',
    textDecoration: 'none',
    fontWeight: '500'
  },
  logoutBtn: {
    backgroundColor: '#e74c3c',
    color: 'white',
    border: 'none',
    padding: '0.5rem 1rem',
    borderRadius: '4px',
    cursor: 'pointer',
    fontWeight: 'bold'
  },
  registerBtn: {
    backgroundColor: '#1abc9c',
    color: 'white',
    textDecoration: 'none',
    padding: '0.5rem 1rem',
    borderRadius: '4px',
    fontWeight: 'bold'
  }
};

export default Navbar;