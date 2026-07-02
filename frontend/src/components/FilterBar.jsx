import { Fragment } from 'react';
import {
  ArrowDownUp,
  Check,
  ChevronDown,
  Plus,
  Search,
  X,
} from 'lucide-react';
import { Listbox, Transition } from '@headlessui/react';
import { PRIORITIES, STATUSES } from '../utils/constants';

const statusOptions = [
  { label: 'All statuses', value: '' },
  ...STATUSES.map((s) => ({ label: s, value: s })),
];

const priorityOptions = [
  { label: 'All priorities', value: '' },
  ...PRIORITIES.map((p) => ({ label: p, value: p })),
];

const sortOptions = [
  { label: 'Newest', value: '' },
  { label: 'Due Date ↑', value: 'dueDateAsc' },
  { label: 'Due Date ↓', value: 'dueDateDesc' },
];

function CustomSelect({
  value,
  options,
  onChange,
  icon = null,
  width = '',
}) {
  const selected =
    options.find((o) => o.value === value) || options[0];

  return (
    <Listbox value={value} onChange={onChange}>
      <div className={`relative ${width}`}>
        <Listbox.Button className="input-field flex items-center justify-between pr-3 cursor-pointer">
          <div className="flex items-center gap-2 overflow-hidden">
            {icon}
            <span className="truncate">{selected.label}</span>
          </div>

          <ChevronDown className="h-4 w-4 text-slate-400" />
        </Listbox.Button>

        <Transition
          as={Fragment}
          leave="transition duration-100"
          leaveFrom="opacity-100 scale-100"
          leaveTo="opacity-0 scale-95"
        >
          <Listbox.Options className="absolute z-50 mt-2 max-h-64 w-full overflow-auto rounded-xl border border-slate-200 bg-white shadow-xl dark:border-slate-700 dark:bg-surface-dark focus:outline-none">
            {options.map((option) => (
              <Listbox.Option
                key={option.value}
                value={option.value}
                className={({ active }) =>
                  `relative cursor-pointer select-none py-2.5 pl-10 pr-4 transition-colors ${
                    active
                      ? 'bg-primary-500 text-white'
                      : 'text-slate-700 dark:text-slate-200'
                  }`
                }
              >
                {({ selected }) => (
                  <>
                    {selected && (
                      <Check className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2" />
                    )}

                    <span
                      className={`block truncate ${
                        selected ? 'font-semibold' : ''
                      }`}
                    >
                      {option.label}
                    </span>
                  </>
                )}
              </Listbox.Option>
            ))}
          </Listbox.Options>
        </Transition>
      </div>
    </Listbox>
  );
}

const FilterBar = ({
  filters,
  onChange,
  onClear,
  onCreateClick,
}) => {
  const hasActiveFilters =
    filters.search ||
    filters.status ||
    filters.priority ||
    filters.sortBy;

  return (
    <div className="flex flex-col gap-3 rounded-xl2 bg-white dark:bg-surface-dark p-4 shadow-card sm:flex-row sm:items-center">

      <div className="relative flex-1">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

        <input
          type="text"
          placeholder="Search tasks..."
          value={filters.search}
          onChange={(e) => onChange({ search: e.target.value })}
          className="input-field pl-9"
        />
      </div>

      <CustomSelect
        width="sm:w-44"
        value={filters.status}
        options={statusOptions}
        onChange={(value) => onChange({ status: value })}
      />

      <CustomSelect
        width="sm:w-40"
        value={filters.priority}
        options={priorityOptions}
        onChange={(value) => onChange({ priority: value })}
      />

      <CustomSelect
        width="sm:w-44"
        value={filters.sortBy}
        icon={<ArrowDownUp className="h-4 w-4 text-slate-400" />}
        options={sortOptions}
        onChange={(value) => onChange({ sortBy: value })}
      />

      {hasActiveFilters && (
        <button
          onClick={onClear}
          className="flex items-center gap-1 self-start text-xs font-semibold text-slate-400 hover:text-rose-500 sm:self-center"
        >
          <X className="h-3.5 w-3.5" />
          Clear
        </button>
      )}

      <button
        onClick={onCreateClick}
        className="btn-primary shrink-0"
      >
        <Plus className="h-4 w-4" />
        New Task
      </button>
    </div>
  );
};

export default FilterBar;