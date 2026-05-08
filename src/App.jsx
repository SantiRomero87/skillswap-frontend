import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// Importaciones de Páginas
import Login from "./pages/Login";
import Registro from "./pages/Registro";
import Dashboard from "./pages/Dashboard";
import PublishSkill from "./pages/publishSkill";
import Perfil from "./pages/Perfil";
import Offers from "./pages/Offers";
import Skills from "./pages/Skills";
import EditarPerfil from "./pages/editarPerfil";
import ResultadoBusqueda from "./pages/resultadoBusqueda";
import Home from "./pages/home";
import Admin from "./pages/Admin";

// Importaciones de Componentes
import Navbar from "./components/Navbar";

function App() {
  // Estado de autenticación que persiste al recargar la página (F5)
  const [isLogged, setIsLogged] = useState(() => {
    const usuarioGuardado = localStorage.getItem('usuarioLogueado');
    return usuarioGuardado !== null;
  });

  // Función para obtener el rol del usuario actual desde localStorage
  const getUsuarioRol = () => {
    const user = JSON.parse(localStorage.getItem('usuarioLogueado'));
    return user ? user.rol : null;
  };

  return (
    <BrowserRouter>
      {/* El Navbar siempre visible */}
      <Navbar isLogged={isLogged} setIsLogged={setIsLogged} />

      <Routes>
        {/* ==============================
            RUTAS PÚBLICAS 
            ============================== */}
        
        <Route path="/" element={<Home />} />
        
        <Route path="/resultados" element={<ResultadoBusqueda />} />

        {/* Lógica de redirección en Login: Si ya está logueado, lo manda a su sitio según rol */}
        <Route 
          path="/login" 
          element={
            isLogged ? (
              getUsuarioRol() === 'ADMIN' 
                ? <Navigate to="/admin" /> 
                : <Navigate to="/dashboard" />
            ) : (
              <Login setIsLogged={setIsLogged} />
            )
          } 
        />
        
        <Route path="/registro" element={<Registro setIsLogged={setIsLogged} />} />
        
        {/* ==============================
            RUTAS PRIVADAS (Requieren isLogged)
            ============================== */}
        
        {/* Dashboard de Usuario */}
        <Route 
          path="/dashboard" 
          element={isLogged ? <Dashboard /> : <Navigate to="/login" />} 
        />
        
        <Route 
          path="/perfil" 
          element={isLogged ? <Perfil /> : <Navigate to="/login" />} 
        />
        
        <Route 
          path="/editar-perfil" 
          element={isLogged ? <EditarPerfil /> : <Navigate to="/login" />} 
        />
        
        <Route 
          path="/publicar-habilidad" 
          element={isLogged ? <PublishSkill /> : <Navigate to="/login" />} 
        />

        <Route 
          path="/ofertas" 
          element={isLogged ? <Offers /> : <Navigate to="/login" />} 
        />

        <Route 
          path="/habilidades" 
          element={isLogged ? <Skills /> : <Navigate to="/login" />} 
        />

        {/* Panel de Administrador (Protegido por Logueo y por Rol) */}
        <Route 
          path="/admin" 
          element={
            isLogged && getUsuarioRol() === 'ADMIN' 
              ? <Admin /> 
              : <Navigate to="/login" />
          } 
        />

        {/* ==============================
            MANEJO DE ERRORES / 404
            ============================== */}
        
        {/* Si la ruta no existe o hay error, vuelve a la Home */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;