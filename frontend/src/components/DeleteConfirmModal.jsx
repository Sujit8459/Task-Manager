import { useState } from 'react';
import { AlertTriangle } from 'lucide-react';

const DeleteConfirmModal = ({ isOpen, onClose, onConfirm, taskTitle }) => {
  const [isDeleting, setIsDeleting] = useState(false);

  if (!isOpen) return null;

  const handleConfirm = async () => {
    setIsDeleting(true);
    try {
      await onConfirm();
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4 animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-labelledby="delete-modal-title"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-sm rounded-xl2 bg-white dark:bg-surface-dark shadow-cardHover animate-scaleIn p-6"
      >
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-rose-50 dark:bg-rose-950">
          <AlertTriangle className="h-5 w-5 text-rose-500" />
        </div>

        <h2
          id="delete-modal-title"
          className="mt-4 font-display text-lg font-semibold text-slate-800 dark:text-white"
        >
          Delete this task?
        </h2>
        <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">
          <span className="font-medium text-slate-700 dark:text-slate-300">"{taskTitle}"</span>{' '}
          will be permanently removed. This can't be undone.
        </p>

        <div className="mt-6 flex items-center justify-end gap-3">
          <button onClick={onClose} className="btn-secondary" disabled={isDeleting}>
            Cancel
          </button>
          <button onClick={handleConfirm} className="btn-danger" disabled={isDeleting}>
            {isDeleting ? 'Deleting…' : 'Delete task'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteConfirmModal;
