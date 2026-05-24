import { useEffect, useState } from 'react';

function App() {

  const [datos, setDatos] = useState([]);

  useEffect(() => {

    fetch('http://IP_VPS:8000/api/estudiantes/')
      .then(res => res.json())
      .then(data => setDatos(data));

  }, []);

  return (
    <div className="container mt-5">

      <h1 className="mb-4">
        Lista de Estudiantes
      </h1>

      <table className="table table-bordered table-hover">

        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Carrera</th>
          </tr>
        </thead>

        <tbody>
          {datos.map(item => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.nombre}</td>
              <td>{item.carrera}</td>
            </tr>
          ))}
        </tbody>

      </table>

    </div>
  );
}

export default App;
