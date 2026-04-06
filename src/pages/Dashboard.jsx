import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import useAuthStore from '../store/authStore';
import useProjectStore from '../store/projectStore';

const Dashboard = () => {
    const { user, logout } = useAuthStore();
    const { projects, stats, fetchProjects, fetchStats, createProject, loading } = useProjectStore();
    const navigate = useNavigate();
    
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');

    useEffect(() => {
        fetchProjects();
        fetchStats(); // Llamamos a las estadísticas al montar el componente
    }, [fetchProjects, fetchStats]);

    const handleCreateProject = async (e) => {
        e.preventDefault();
        const success = await createProject({ title, description });
        if (success) {
            setTitle('');
            setDescription('');
            fetchStats(); // Actualizar métricas al crear un proyecto nuevo
        }
    };

    // Componente visual para las tarjetas de estadísticas
    const StatCard = ({ title, value, color }) => (
        <div style={{ flex: 1, background: 'white', padding: '20px', borderRadius: '8px', borderLeft: `5px solid ${color}`, boxShadow: '0 2px 4px rgba(0,0,0,0.1)', textAlign: 'center' }}>
            <h4 style={{ margin: '0 0 10px', color: '#6c757d' }}>{title}</h4>
            <h2 style={{ margin: 0, color: '#343a40', fontSize: '2rem' }}>{value || 0}</h2>
        </div>
    );

    return (
        <div style={{ maxWidth: '900px', margin: '0 auto', padding: '20px' }}>
            <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #ccc', paddingBottom: '10px' }}>
                <h1>Dashboard General</h1>
                <div>
                    <span style={{ marginRight: '15px' }}>Hola, <strong>{user?.first_name}</strong></span>
                    <button onClick={logout} style={{ padding: '8px 15px', background: '#dc3545', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                        Cerrar Sesión
                    </button>
                </div>
            </header>

            {/* SECCIÓN DE ESTADÍSTICAS */}
            {stats && (
                <section style={{ display: 'flex', gap: '15px', marginTop: '20px' }}>
                    <StatCard title="Proyectos" value={stats.total_projects} color="#6c757d" />
                    <StatCard title="Por Hacer" value={stats.to_do} color="#ffc107" />
                    <StatCard title="En Progreso" value={stats.in_progress} color="#007bff" />
                    <StatCard title="Completadas" value={stats.done} color="#28a745" />
                </section>
            )}

            <section style={{ marginTop: '30px', padding: '20px', background: '#f8f9fa', borderRadius: '8px' }}>
                <h3>Crear Nuevo Proyecto</h3>
                <form onSubmit={handleCreateProject} style={{ display: 'flex', gap: '10px' }}>
                    <input 
                        type="text" 
                        placeholder="Título del proyecto" 
                        value={title} 
                        onChange={(e) => setTitle(e.target.value)} 
                        required 
                        style={{ flex: 1, padding: '10px', borderRadius: '4px', border: '1px solid #ccc' }}
                    />
                    <input 
                        type="text" 
                        placeholder="Descripción opcional" 
                        value={description} 
                        onChange={(e) => setDescription(e.target.value)} 
                        style={{ flex: 2, padding: '10px', borderRadius: '4px', border: '1px solid #ccc' }}
                    />
                    <button type="submit" style={{ padding: '10px 20px', background: '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                        Crear
                    </button>
                </form>
            </section>

            <section style={{ marginTop: '30px' }}>
                <h3>Lista de Proyectos</h3>
                {loading ? (
                    <p>Cargando información...</p>
                ) : projects.length === 0 ? (
                    <p>No tienes proyectos aún. ¡Empieza creando uno!</p>
                ) : (
                    <ul style={{ listStyle: 'none', padding: 0, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                        {projects.map(project => (
                            <li key={project.id} style={{ padding: '20px', background: 'white', border: '1px solid #e9ecef', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
                                <h4 style={{ margin: '0 0 10px' }}>{project.title}</h4>
                                <p style={{ margin: '0 0 15px', color: '#6c757d', fontSize: '0.9rem' }}>{project.description || 'Sin descripción'}</p>
                                <button 
                                    onClick={() => navigate(`/projects/${project.id}`)}
                                    style={{ width: '100%', padding: '10px', background: '#17a2b8', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                                >
                                    Abrir Tablero de Tareas
                                </button>
                            </li>
                        ))}
                    </ul>
                )}
            </section>
        </div>
    );
};

export default Dashboard;