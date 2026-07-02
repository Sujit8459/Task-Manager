import { ClipboardList, SearchX } from 'lucide-react';

const EmptyState = ({ hasFilters, onClearFilters, onCreateClick }) => {
  if (hasFilters) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-slate-200 dark:border-slate-700 py-20 text-center animate-fadeIn">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800">
          <SearchX className="h-6 w-6 text-slate-400" />
        </div>
        <h3 className="font-display text-lg font-semibold text-slate-700 dark:text-slate-200">
          No matching tasks found.
        </h3>
        <p className="max-w-sm text-sm text-slate-500 dark:text-slate-400">
          Try a different search term or clear your filters to see everything again.
        </p>
        <button onClick={onClearFilters} className="btn-secondary mt-2">
          Clear filters
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-slate-200 dark:border-slate-700 py-20 text-center animate-fadeIn">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary-50 dark:bg-primary-900/40">
        <ClipboardList className="h-6 w-6 text-primary-500" />
      </div>
      <h3 className="font-display text-lg font-semibold text-slate-700 dark:text-slate-200">
        No tasks found. Create your first task.
      </h3>
      <p className="max-w-sm text-sm text-slate-500 dark:text-slate-400">
        Start organizing your work by creating your first task.
      </p>
      <button onClick={onCreateClick} className="btn-primary mt-2">
        Create a task
      </button>
    </div>
  );
};

export default EmptyState;
