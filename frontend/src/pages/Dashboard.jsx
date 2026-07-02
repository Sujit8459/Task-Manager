import { useState } from 'react';
import { toast } from 'react-toastify';
import { useTaskContext } from '../context/TaskContext';
import Navbar from '../components/Navbar';
import FilterBar from '../components/FilterBar';
import TaskCard from '../components/TaskCard';
import TaskModal from '../components/TaskModal';
import DeleteConfirmModal from '../components/DeleteConfirmModal';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';

const Dashboard = () => {
  const {
    tasks,
    isLoading,
    filters,
    updateFilters,
    clearFilters,
    addTask,
    editTask,
    removeTask,
  } = useTaskContext();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [deletingTask, setDeletingTask] = useState(null);

  const hasActiveFilters = Boolean(
    filters.search || filters.status || filters.priority || filters.sortBy
  );

  const openCreateModal = () => {
    setEditingTask(null);
    setIsModalOpen(true);
  };

  const openEditModal = (task) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingTask(null);
  };

  const handleSubmit = async (payload) => {
    try {
      if (editingTask) {
        await editTask(editingTask._id, payload);
      } else {
        await addTask(payload);
      }
      closeModal();
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleDeleteConfirm = async () => {
    try {
      await removeTask(deletingTask._id);
      setDeletingTask(null);
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div className="min-h-screen bg-canvas-light dark:bg-canvas-dark">
      <Navbar />

      <main className="mx-auto max-w-6xl px-5 py-6 sm:px-8">
        <div className="mb-6">
          <h2 className="font-display text-2xl font-bold text-slate-800 dark:text-white">
            Your board
          </h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Search, filter, and manage every task in one place.
          </p>
        </div>

        <FilterBar
          filters={filters}
          onChange={updateFilters}
          onClear={clearFilters}
          onCreateClick={openCreateModal}
        />

        <div className="mt-6">
          {isLoading ? (
            <LoadingSpinner />
          ) : tasks.length === 0 ? (
            <EmptyState
              hasFilters={hasActiveFilters}
              onClearFilters={clearFilters}
              onCreateClick={openCreateModal}
            />
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {tasks.map((task) => (
                <TaskCard
                  key={task._id}
                  task={task}
                  onEdit={openEditModal}
                  onDelete={setDeletingTask}
                />
              ))}
            </div>
          )}
        </div>
      </main>

      <TaskModal
        isOpen={isModalOpen}
        onClose={closeModal}
        onSubmit={handleSubmit}
        initialData={editingTask}
      />

      <DeleteConfirmModal
        isOpen={Boolean(deletingTask)}
        onClose={() => setDeletingTask(null)}
        onConfirm={handleDeleteConfirm}
        taskTitle={deletingTask?.title}
      />
    </div>
  );
};

export default Dashboard;
