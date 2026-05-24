import React, { useState, useEffect } from 'react';
import axios from 'axios';

const EstudiantesList = () => {
    const [estudiantes, setEstudiantes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const API_URL = 'http://161.132.49.139:8000/api/estudiantes/';

    useEffect(() => {
        obtenerEstudiantes();
    }, []);

    const obtenerEstudiantes = async () => {
        try {
            setLoading(true);
            const response = await axios.get(API_URL);
            setEstudiantes(response.data);
            setError(null);
        } catch (err) {
            console.error("Error consumiendo la API de Django:", err);
            setError("No se pudo conectar con la API de Django. Verifica que el backend esté corriendo y configurado con CORS.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container mt-5">
            <div className="card shadow">
                <div className="card-header bg-primary text-white d-flex justify-content-between align-items-center">
                    <h3 className="mb-0">Lista de Estudiantes (Reto 1)</h3>
                    <button className="btn btn-light btn-sm" onClick={obtenerEstudiantes}>
                        🔄 Actualizar
                    </button>
                </div>
                <div className="card-body">
                    
                    {error && (
                        <div className="alert alert-danger" role="alert">
                            {error}
                        </div>
                    )}

                    {loading ? (
                        <div className="text-center my-4">
                            <div className="spinner-border text-primary" role="status">
                                <span className="visually-hidden">Cargando...</span>
                            </div>
                        </div>
                    ) : (
                        <div className="table-responsive">
                            <table className="table table-striped table-hover table-bordered align-middle mb-0">
                                <thead className="table-dark">
                                    <tr>
                                        <th>ID</th>
                                        <th>Nombre</th>
                                        <th>Carrera</th>
                                        <th>Estado</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {estudiantes.length > 0 ? (
                                        estudiantes.map((estudiante) => (
                                            <tr key={estudiante.id}>
                                                <td><strong>{estudiante.id}</strong></td>
                                                <td>{estudiante.nombre}</td>
                                                <td>{estudiante.carrera}</td>
                                                <td>
                                                    <span className="badge bg-success">Activo</span>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="4" className="text-center text-muted py-3">
                                                No se encontraron registros de estudiantes.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
                <div className="card-footer text-muted text-end">
                    Total: {estudiantes.length} estudiantes encontrados
                </div>
            </div>
        </div>
    );
};

export default EstudiantesList;
