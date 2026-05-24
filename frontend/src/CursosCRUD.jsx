import React, { useState } from 'react';

const CursosCRUD = () => {
    // 1. ESTADO INICIAL: Simulamos nuestra "Base de Datos" local
    const [cursos, setCursos] = useState([
        { id: 1, nombre: 'React JS', docente: 'Juan Perez', creditos: 4, estado: 'Activo' }
    ]);

    // 2. ESTADO DEL FORMULARIO: Controla los inputs
    const [formData, setFormData] = useState({
        nombre: '', docente: '', creditos: '', estado: 'Activo'
    });

    // 3. ESTADOS DE UI: Para saber si estamos editando y mostrar mensajes
    const [editandoId, setEditandoId] = useState(null);
    const [mensaje, setMensaje] = useState({ texto: '', tipo: '' });

    // Maneja los cambios en los inputs
    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    // Agregar o Actualizar curso
    const handleSubmit = (e) => {
        e.preventDefault();
        
        if (!formData.nombre || !formData.docente || !formData.creditos) {
            setMensaje({ texto: 'Por favor completa todos los campos requeridos.', tipo: 'danger' });
            return;
        }

        if (editandoId) {
            // Lógica para EDITAR
            const cursosActualizados = cursos.map(curso => 
                curso.id === editandoId ? { ...formData, id: editandoId } : curso
            );
            setCursos(cursosActualizados);
            setMensaje({ texto: 'Curso actualizado con éxito.', tipo: 'success' });
            setEditandoId(null);
        } else {
            // Lógica para AGREGAR
            const nuevoCurso = { ...formData, id: Date.now() }; // Generamos un ID temporal
            setCursos([...cursos, nuevoCurso]);
            setMensaje({ texto: 'Curso agregado con éxito.', tipo: 'success' });
        }

        // Limpiar el formulario
        setFormData({ nombre: '', docente: '', creditos: '', estado: 'Activo' });
        
        // Desaparecer mensaje después de 3 segundos
        setTimeout(() => setMensaje({ texto: '', tipo: '' }), 3000);
    };

    // Preparar formulario para editar
    const handleEditar = (curso) => {
        setFormData({ nombre: curso.nombre, docente: curso.docente, creditos: curso.creditos, estado: curso.estado });
        setEditandoId(curso.id);
    };

    // Eliminar con confirmación
    const handleEliminar = (id) => {
        if (window.confirm("¿Estás completamente seguro de eliminar este curso?")) {
            const cursosFiltrados = cursos.filter(curso => curso.id !== id);
            setCursos(cursosFiltrados);
            setMensaje({ texto: 'Curso eliminado correctamente.', tipo: 'warning' });
            setTimeout(() => setMensaje({ texto: '', tipo: '' }), 3000);
        }
    };

    return (
        <div className="container mt-5">
            <h2 className="text-center mb-4">Administración de Cursos (Reto 2)</h2>

            {/* Mensajes de Éxito o Error */}
            {mensaje.texto && (
                <div className={`alert alert-${mensaje.tipo}`} role="alert">
                    {mensaje.texto}
                </div>
            )}

            <div className="row">
                {/* Lado Izquierdo: Formulario en tarjeta Bootstrap */}
                <div className="col-md-4">
                    <div className="card shadow">
                        <div className="card-header bg-dark text-white">
                            <h5 className="mb-0">{editandoId ? '✏️ Editar Curso' : '➕ Nuevo Curso'}</h5>
                        </div>
                        <div className="card-body">
                            <form onSubmit={handleSubmit}>
                                <div className="mb-3">
                                    <label className="form-label">Nombre del curso</label>
                                    <input type="text" className="form-control" name="nombre" value={formData.nombre} onChange={handleChange} />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">Docente</label>
                                    <input type="text" className="form-control" name="docente" value={formData.docente} onChange={handleChange} />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">Créditos</label>
                                    <input type="number" className="form-control" name="creditos" value={formData.creditos} onChange={handleChange} />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">Estado</label>
                                    <select className="form-select" name="estado" value={formData.estado} onChange={handleChange}>
                                        <option value="Activo">Activo</option>
                                        <option value="Inactivo">Inactivo</option>
                                    </select>
                                </div>
                                <button type="submit" className={`btn w-100 ${editandoId ? 'btn-warning' : 'btn-success'}`}>
                                    {editandoId ? 'Actualizar Curso' : 'Guardar Curso'}
                                </button>
                                {editandoId && (
                                    <button type="button" className="btn btn-secondary w-100 mt-2" onClick={() => {setEditandoId(null); setFormData({ nombre: '', docente: '', creditos: '', estado: 'Activo' })}}>
                                        Cancelar
                                    </button>
                                )}
                            </form>
                        </div>
                    </div>
                </div>

                {/* Lado Derecho: Tabla Responsive */}
                <div className="col-md-8">
                    <div className="card shadow">
                        <div className="card-body table-responsive">
                            <table className="table table-hover align-middle">
                                <thead className="table-light">
                                    <tr>
                                        <th>ID</th>
                                        <th>Curso</th>
                                        <th>Docente</th>
                                        <th>Créditos</th>
                                        <th>Estado</th>
                                        <th>Acciones</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {cursos.length === 0 ? (
                                        <tr><td colSpan="6" className="text-center">No hay cursos registrados</td></tr>
                                    ) : (
                                        cursos.map(curso => (
                                            <tr key={curso.id}>
                                                <td>{curso.id}</td>
                                                <td><strong>{curso.nombre}</strong></td>
                                                <td>{curso.docente}</td>
                                                <td>{curso.creditos}</td>
                                                <td>
                                                    <span className={`badge ${curso.estado === 'Activo' ? 'bg-primary' : 'bg-secondary'}`}>
                                                        {curso.estado}
                                                    </span>
                                                </td>
                                                <td>
                                                    {/* Botones diferenciados por color */}
                                                    <button className="btn btn-warning btn-sm me-2" onClick={() => handleEditar(curso)}>
                                                        Editar
                                                    </button>
                                                    <button className="btn btn-danger btn-sm" onClick={() => handleEliminar(curso.id)}>
                                                        Eliminar
                                                    </button>
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CursosCRUD;
