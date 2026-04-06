import { create } from 'zustand';
import api from '../services/api';

const useAuthStore = create((set) => ({
    user: null,
    token: localStorage.getItem('token') || null,
    isAuthenticated: !!localStorage.getItem('token'),
    error: null,

    login: async (email, password) => {
        try {
            const response = await api.post('/auth/login', { email, password });
            const { access_token, user } = response.data;
            
            localStorage.setItem('token', access_token);
            set({ user, token: access_token, isAuthenticated: true, error: null });
            return true;
        } catch (error) {
            set({ error: error.response?.data?.msg || 'Error al iniciar sesión' });
            return false;
        }
    },

    // NUEVA FUNCIÓN: Registro de usuario
    register: async (userData) => {
        try {
            await api.post('/auth/register', userData);
            set({ error: null });
            return true; // Retornamos true para saber que fue exitoso
        } catch (error) {
            set({ error: error.response?.data?.msg || 'Error al registrar usuario' });
            return false;
        }
    },

    logout: () => {
        localStorage.removeItem('token');
        set({ user: null, token: null, isAuthenticated: false });
    }
}));

export default useAuthStore;