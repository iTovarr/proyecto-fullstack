import React from 'react';
import EstudiantesList from './EstudiantesList';
import CursosCRUD from './CursosCRUD'; // Importamos el Reto 2

function App() {
  return (
    <div className="min-vh-100 bg-light pb-5">
      <nav className="navbar navbar-dark bg-dark mb-4">
        <div className="container-fluid">
          <span className="navbar-brand mb-0 h1">Panel de Control Educativo</span>
        </div>
      </nav>

      {/* Reto 1 */}
      <EstudiantesList />
      
      {/* Línea divisoria */}
      <hr className="my-5 container" />

      {/* Reto 2 */}
      <CursosCRUD />
      
    </div>
  );
}

export default App;
