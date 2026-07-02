import api from './api';

// All functions return response.data directly (already unwrapped { success, data })

export const fetchTasks = async (params = {}) => {
  const { data } = await api.get('/tasks', { params });
  return data;
};

export const fetchTaskById = async (id) => {
  const { data } = await api.get(`/tasks/${id}`);
  return data;
};

export const createTask = async (taskPayload) => {
  const { data } = await api.post('/tasks', taskPayload);
  return data;
};

export const updateTask = async (id, taskPayload) => {
  const { data } = await api.put(`/tasks/${id}`, taskPayload);
  return data;
};

export const deleteTask = async (id) => {
  const { data } = await api.delete(`/tasks/${id}`);
  return data;
};
