import { create } from 'zustand';
import api from '../services/api';

const useTaskStore = create((set) => ({
    tasks: [],
    loading: false,

    fetchTasks: async (projectId) => {
        set({ loading: true });
        try {
            const response = await api.get(`/tasks/project/${projectId}`);
            set({ tasks: response.data, loading: false });
        } catch (error) {
            console.error("Error al cargar tareas:", error);
            set({ loading: false });
        }
    },

    createTask: async (projectId, taskData) => {
        try {
            const response = await api.post(`/tasks/${projectId}`, taskData);
            set((state) => ({ 
                tasks: [...state.tasks, response.data.task] 
            }));
            return true;
        } catch (error) {
            console.error("Error al crear tarea:", error);
            return false;
        }
    },

    // NUEVA FUNCIÓN: Actualizar tarea (especialmente el status)
    updateTask: async (taskId, updateData) => {
        try {
            await api.put(`/tasks/${taskId}`, updateData);
            // Actualizamos el estado local para que la UI se mueva instantáneamente
            set((state) => ({
                tasks: state.tasks.map(t => t.id === taskId ? { ...t, ...updateData } : t)
            }));
            return true;
        } catch (error) {
            console.error("Error al actualizar tarea:", error);
            return false;
        }
    }
}));

export default useTaskStore;