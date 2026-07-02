import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { toast } from 'react-toastify';
import * as taskService from '../services/taskService';

const TaskContext = createContext();

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Filter / search / sort state lives here so Dashboard + filter bar stay in sync
  const [filters, setFilters] = useState({
    search: '',
    status: '',
    priority: '',
    sortBy: '',
  });

  const loadTasks = useCallback(async (activeFilters) => {
    setIsLoading(true);
    setError(null);
    try {
      const params = {};
      if (activeFilters.search) params.search = activeFilters.search;
      if (activeFilters.status) params.status = activeFilters.status;
      if (activeFilters.priority) params.priority = activeFilters.priority;
      if (activeFilters.sortBy) params.sortBy = activeFilters.sortBy;

      const res = await taskService.fetchTasks(params);
      setTasks(res.data);
    } catch (err) {
      setError(err.message);
      toast.error(err.message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Debounce refetch when filters change (especially search)
  useEffect(() => {
    const handle = setTimeout(() => {
      loadTasks(filters);
    }, 300);
    return () => clearTimeout(handle);
  }, [filters, loadTasks]);

  const addTask = async (payload) => {
    const res = await taskService.createTask(payload);
    toast.success('Task created');
    await loadTasks(filters);
    return res.data;
  };

  const editTask = async (id, payload) => {
    const res = await taskService.updateTask(id, payload);
    toast.success('Task updated');
    await loadTasks(filters);
    return res.data;
  };

  const removeTask = async (id) => {
    await taskService.deleteTask(id);
    toast.success('Task deleted');
    setTasks((prev) => prev.filter((t) => t._id !== id));
  };

  const updateFilters = (partial) => {
    setFilters((prev) => ({ ...prev, ...partial }));
  };

  const clearFilters = () => {
    setFilters({ search: '', status: '', priority: '', sortBy: '' });
  };

  const stats = useMemo(() => {
    return {
      total: tasks.length,
      pending: tasks.filter((t) => t.status === 'Pending').length,
      inProgress: tasks.filter((t) => t.status === 'In Progress').length,
      completed: tasks.filter((t) => t.status === 'Completed').length,
    };
  }, [tasks]);

  const value = {
    tasks,
    isLoading,
    error,
    filters,
    stats,
    updateFilters,
    clearFilters,
    addTask,
    editTask,
    removeTask,
    refetch: () => loadTasks(filters),
  };

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
};

export const useTaskContext = () => {
  const context = useContext(TaskContext);
  if (!context) throw new Error('useTaskContext must be used within a TaskProvider');
  return context;
};
