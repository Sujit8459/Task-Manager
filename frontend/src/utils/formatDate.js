import { format, isPast, isToday, formatDistanceToNow } from 'date-fns';

export const formatDate = (date) => {
  if (!date) return 'No due date';
  return format(new Date(date), 'MMM d, yyyy');
};

export const formatDateTime = (date) => {
  if (!date) return '—';
  return format(new Date(date), 'MMM d, yyyy, h:mm a');
};

export const getDueDateMeta = (date, status) => {
  if (!date) return { label: 'No due date', tone: 'neutral' };

  const d = new Date(date);

  if (status === 'Completed') {
    return { label: format(d, 'MMM d, yyyy'), tone: 'neutral' };
  }

  if (isPast(d) && !isToday(d)) {
    return { label: `Overdue \u00b7 ${formatDistanceToNow(d)} ago`, tone: 'overdue' };
  }

  if (isToday(d)) {
    return { label: 'Due today', tone: 'today' };
  }

  return { label: `Due ${format(d, 'MMM d, yyyy')}`, tone: 'upcoming' };
};
