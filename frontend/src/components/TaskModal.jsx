import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { X } from 'lucide-react';
import { PRIORITIES, STATUSES } from '../utils/constants';

const toDateInputValue = (date) => {
  if (!date) return '';
  const d = new Date(date);
  const offset = d.getTimezoneOffset();
  const localDate = new Date(d.getTime() - offset * 60 * 1000);
  return localDate.toISOString().slice(0, 16);
};

const getMinDateTimeValue = () => {
  const now = new Date();
  now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
  return now.toISOString().slice(0, 16);
};

const TaskModal = ({ isOpen, onClose, onSubmit, initialData }) => {
  const isEditMode = Boolean(initialData);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      title: '',
      description: '',
      priority: 'Medium',
      status: 'Pending',
      dueDate: '',
    },
  });

  useEffect(() => {
    if (isOpen) {
      reset({
        title: initialData?.title || '',
        description: initialData?.description || '',
        priority: initialData?.priority || 'Medium',
        status: initialData?.status || 'Pending',
        dueDate: toDateInputValue(initialData?.dueDate),
      });
    }
  }, [isOpen, initialData, reset]);

  if (!isOpen) return null;

  const submitHandler = async (formData) => {
    const normalizedTitle = (formData.title || '').trim();
    const normalizedDescription = (formData.description || '').trim();
    const selectedDate = formData.dueDate ? formData.dueDate : '';

    if (!normalizedTitle) {
      toast.error('Title cannot be empty.');
      return;
    }

    if (!selectedDate) {
      toast.error('Please select a due date.');
      return;
    }

    const dueDateValue = new Date(selectedDate);
    const now = new Date();

    if (dueDateValue < now) {
      toast.error('Due date cannot be in the past.');
      return;
    }

    if (isEditMode) {
      const currentValues = {
        title: initialData?.title?.trim() || '',
        description: initialData?.description?.trim() || '',
        priority: initialData?.priority || 'Medium',
        status: initialData?.status || 'Pending',
        dueDate: toDateInputValue(initialData?.dueDate),
      };

      const nextValues = {
        title: normalizedTitle,
        description: normalizedDescription,
        priority: formData.priority,
        status: formData.status,
        dueDate: selectedDate,
      };

      const hasChanges = Object.keys(nextValues).some((key) => nextValues[key] !== currentValues[key]);
      if (!hasChanges) {
        toast.info('No changes were made.');
        return;
      }
    }

    const payload = {
      ...formData,
      title: normalizedTitle,
      description: normalizedDescription,
      dueDate: selectedDate || null,
    };
    await onSubmit(payload);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4 animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-labelledby="task-modal-title"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg rounded-xl2 bg-white dark:bg-surface-dark shadow-cardHover animate-scaleIn max-h-[90vh] overflow-y-auto"
      >
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 px-6 py-4">
          <h2
            id="task-modal-title"
            className="font-display text-lg font-semibold text-slate-800 dark:text-white"
          >
            {isEditMode ? 'Edit task' : 'Create a new task'}
          </h2>
          <button
            onClick={onClose}
            aria-label="Close"
            className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit(submitHandler)} className="flex flex-col gap-4 px-6 py-5">
          <div>
            <label className="label-text" htmlFor="title">
              Title
            </label>
            <input
              id="title"
              type="text"
              placeholder="e.g. Prepare project presentation"
              className={`input-field ${errors.title ? 'input-error' : ''}`}
              {...register('title', {
                required: 'Title is required',
                validate: (value) => value.trim().length > 0 || 'Title cannot be empty',
                maxLength: { value: 100, message: 'Title cannot exceed 100 characters' },
              })}
            />
            {errors.title && (
              <p className="mt-1 text-xs font-medium text-rose-500">{errors.title.message}</p>
            )}
          </div>

          <div>
            <label className="label-text" htmlFor="description">
              Description
            </label>
            <textarea
              id="description"
              rows={3}
              placeholder="Add more detail (optional)"
              className={`input-field resize-none ${errors.description ? 'input-error' : ''}`}
              {...register('description', {
                maxLength: { value: 500, message: 'Description cannot exceed 500 characters' },
              })}
            />
            {errors.description && (
              <p className="mt-1 text-xs font-medium text-rose-500">
                {errors.description.message}
              </p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label-text" htmlFor="priority">
                Priority
              </label>
              <select id="priority" className="input-field" {...register('priority')}>
                {PRIORITIES.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="label-text" htmlFor="status">
                Status
              </label>
              <select id="status" className="input-field" {...register('status')}>
                {STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
  <label className="label-text" htmlFor="dueDate">
    Due date
  </label>

  <input
    id="dueDate"
    type="datetime-local"
    min={getMinDateTimeValue()}
    className={`input-field ${errors.dueDate ? 'input-error' : ''}`}
    {...register('dueDate', {
      required: 'Please select a due date',
      validate: (value) => {
        if (!value) return 'Please select a due date';
        const selected = new Date(value);
        const now = new Date();
        return selected >= now || 'Due date cannot be in the past';
      },
    })}
  />

  {errors.dueDate && (
    <p className="mt-1 text-xs font-medium text-rose-500">
      {errors.dueDate.message}
    </p>
  )}
</div>

          <div className="mt-2 flex items-center justify-end gap-3">
            <button type="button" onClick={onClose} className="btn-secondary">
              Cancel
            </button>
            <button type="submit" disabled={isSubmitting} className="btn-primary">
              {isSubmitting ? 'Saving…' : isEditMode ? 'Save changes' : 'Create task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskModal;
