import { create } from 'zustand';
import api from '../services/api';

const useProjectStore = create((set) => ({
    projects: [],
    stats: null, // Nuevo estado para las métricas
    loading: false,

    fetchProjects: async () => {
        set({ loading: true });
        try {
            const response = await api.get('/projects/');
            set({ projects: response.data, loading: false });
        } catch (error) {
            console.error("Error al cargar proyectos:", error);
            set({ loading: false });
        }
    },

    // NUEVA FUNCIÓN: Obtener estadísticas
    fetchStats: async () => {
        try {
            const response = await api.get('/projects/stats');
            set({ stats: response.data });
        } catch (error) {
            console.error("Error al cargar estadísticas:", error);
        }
    },

    createProject: async (projectData) => {
        try {
            const response = await api.post('/projects/', projectData);
            set((state) => ({ 
                projects: [...state.projects, response.data.project] 
            }));
            return true;
        } catch (error) {
            console.error("Error al crear proyecto:", error);
            return false;
        }
    }
}));

export default useProjectStore;