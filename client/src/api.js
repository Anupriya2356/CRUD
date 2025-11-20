import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const todoAPI = {
    // Get all todos
    getAll: () => api.get('/todos'),

    // Get single todo
    getById: (id) => api.get(`/todos/${id}`),

    // Create new todo
    create: (data) => api.post('/todos', data),

    // Update todo
    update: (id, data) => api.put(`/todos/${id}`, data),

    // Delete todo
    delete: (id) => api.delete(`/todos/${id}`),
};

export default api;
