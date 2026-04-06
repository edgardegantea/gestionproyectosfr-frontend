import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import useTaskStore from '../store/taskStore';

const ProjectDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { tasks, fetchTasks, createTask, updateTask, loading } = useTaskStore();
    const [title, setTitle] = useState('');

    useEffect(() => {
        if (id) fetchTasks(id);
    }, [id, fetchTasks]);

    const handleCreateTask = async (e) => {
        e.preventDefault();
        const success = await createTask(id, { title });
        if (success) setTitle('');
    };

    const moveTask = (taskId, newStatus) => {
        updateTask(taskId, { status: newStatus });
    };

    // Helper para renderizar una columna
    const TaskColumn = ({ status, label, color }) => (
        <div style={{ flex: 1, background: '#f4f5f7', borderRadius: '8px', padding: '10px', minHeight: '400px' }}>
            <h4 style={{ borderBottom: `3px solid ${color}`, paddingBottom: '5px' }}>{label}</h4>
            {tasks.filter(t => t.status === status).map(task => (
                <div key={task.id} style={{ background: 'white', padding: '10px', marginBottom: '10px', borderRadius: '4px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
                    <strong>{task.title}</strong>
                    <div style={{ marginTop: '10px', display: 'flex', gap: '5px' }}>
                        {status !== 'TO_DO' && (
                            <button onClick={() => moveTask(task.id, 'TO_DO')} style={{ fontSize: '10px' }}>To Do</button>
                        )}
                        {status !== 'IN_PROGRESS' && (
                            <button onClick={() => moveTask(task.id, 'IN_PROGRESS')} style={{ fontSize: '10px' }}>In Progress</button>
                        )}
                        {status !== 'DONE' && (
                            <button onClick={() => moveTask(task.id, 'DONE')} style={{ fontSize: '10px' }}>Done</button>
                        )}
                    </div>
                </div>
            ))}
        </div>
    );

    return (
        <div style={{ padding: '20px' }}>
            <button onClick={() => navigate('/dashboard')}>← Volver</button>
            <h2>Tablero del Proyecto #{id}</h2>

            <form onSubmit={handleCreateTask} style={{ marginBottom: '20px' }}>
                <input 
                    type="text" 
                    placeholder="Nueva tarea..." 
                    value={title} 
                    onChange={(e) => setTitle(e.target.value)} 
                    required 
                />
                <button type="submit">Añadir</button>
            </form>

            {loading ? <p>Cargando...</p> : (
                <div style={{ display: 'flex', gap: '20px', alignItems: 'flex-start' }}>
                    <TaskColumn status="TO_DO" label="Por Hacer" color="#ffc107" />
                    <TaskColumn status="IN_PROGRESS" label="En Progreso" color="#007bff" />
                    <TaskColumn status="DONE" label="Finalizado" color="#28a745" />
                </div>
            )}
        </div>
    );
};

export default ProjectDetails;