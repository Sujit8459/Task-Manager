export const PRIORITIES = ['Low', 'Medium', 'High'];
export const STATUSES = ['Pending', 'In Progress', 'Completed'];

export const PRIORITY_STYLES = {
  Low: {
    dot: 'bg-priorityLow',
    text: 'text-priorityLow',
    bg: 'bg-teal-50 dark:bg-teal-950',
    border: 'border-l-priorityLow',
  },
  Medium: {
    dot: 'bg-priorityMedium',
    text: 'text-priorityMedium',
    bg: 'bg-amber-50 dark:bg-amber-950',
    border: 'border-l-priorityMedium',
  },
  High: {
    dot: 'bg-priorityHigh',
    text: 'text-priorityHigh',
    bg: 'bg-rose-50 dark:bg-rose-950',
    border: 'border-l-priorityHigh',
  },
};

export const STATUS_STYLES = {
  Pending: {
    bg: 'bg-slate-100 dark:bg-slate-800',
    text: 'text-slate-600 dark:text-slate-300',
    dot: 'bg-statusPending',
  },
  'In Progress': {
    bg: 'bg-blue-50 dark:bg-blue-950',
    text: 'text-blue-600 dark:text-blue-300',
    dot: 'bg-statusProgress',
  },
  Completed: {
    bg: 'bg-emerald-50 dark:bg-emerald-950',
    text: 'text-emerald-600 dark:text-emerald-300',
    dot: 'bg-statusCompleted',
  },
};
