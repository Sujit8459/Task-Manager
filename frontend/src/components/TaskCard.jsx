import { Calendar, Clock3, Pencil, Trash2 } from 'lucide-react';
import PriorityBadge from './PriorityBadge';
import StatusBadge from './StatusBadge';
import { PRIORITY_STYLES } from '../utils/constants';
import { getDueDateMeta, formatDateTime } from '../utils/formatDate';

const DUE_DATE_TONE_CLASSES = {
  overdue: 'text-rose-500 font-semibold',
  today: 'text-amber-500 font-semibold',
  upcoming: 'text-slate-500 dark:text-slate-400',
  neutral: 'text-slate-400 dark:text-slate-500',
};

const TaskCard = ({ task, onEdit, onDelete }) => {
  const priorityStyle = PRIORITY_STYLES[task.priority] || PRIORITY_STYLES.Medium;
  const dueMeta = getDueDateMeta(task.dueDate, task.status);

  return (
    <div
      className={`group relative flex flex-col gap-3 rounded-xl2 border-l-4 ${priorityStyle.border} bg-white dark:bg-surface-dark p-5 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:shadow-cardHover animate-fadeIn`}
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-display text-base font-semibold text-slate-800 dark:text-white line-clamp-2">
          {task.title}
        </h3>
        <div className="flex shrink-0 items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100 focus-within:opacity-100">
          <button
            onClick={() => onEdit(task)}
            aria-label={`Edit ${task.title}`}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-primary-50 hover:text-primary-500 dark:hover:bg-primary-900/40"
          >
            <Pencil className="h-3.5 w-3.5" />
          </button>
          <button
            onClick={() => onDelete(task)}
            aria-label={`Delete ${task.title}`}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-rose-50 hover:text-rose-500 dark:hover:bg-rose-900/40"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {task.description && (
        <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-2">
          {task.description}
        </p>
      )}

      <div className="flex flex-wrap items-center gap-2">
        <PriorityBadge priority={task.priority} />
        <StatusBadge status={task.status} />
      </div>

      <div className="mt-1 space-y-2 border-t border-slate-100 pt-3 text-xs dark:border-slate-800">
        <div className="flex items-center gap-1.5">
          <Calendar className="h-3.5 w-3.5 text-slate-400" />
          <span className={DUE_DATE_TONE_CLASSES[dueMeta.tone]}>{dueMeta.label}</span>
        </div>
        <div className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
          <Clock3 className="h-3.5 w-3.5 text-slate-400" />
          <span>Created {formatDateTime(task.createdAt)}</span>
        </div>
        <div className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
          <Clock3 className="h-3.5 w-3.5 text-slate-400" />
          <span>Updated {formatDateTime(task.updatedAt)}</span>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
