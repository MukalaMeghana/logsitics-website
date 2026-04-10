import api from './api';

const authService = {
    login: async (username, password) => {
        const response = await api.post('token/', { username, password });
        if (response.data.access) {
            localStorage.setItem('token', response.data.access);
            localStorage.setItem('refresh', response.data.refresh);
        }
        return response.data;
    },
    register: async (userData) => {
        const response = await api.post('users/', userData);
        return response.data;
    },
    getCurrentUser: async () => {
        // We'll need an endpoint for this or decode the JWT
        // For now, let's assume we fetch from /api/users/me/ or similar
        // Actually, let's just use the decoded JWT for role if needed
        return null;
    },
    logout: () => {
        localStorage.removeItem('token');
        localStorage.removeItem('refresh');
    }
};

export default authService;
