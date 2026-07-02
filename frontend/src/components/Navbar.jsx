import { CheckCheck, Moon, Sun } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useTaskContext } from '../context/TaskContext';

const Navbar = () => {
  const { isDark, toggleTheme } = useTheme();
  const { stats } = useTaskContext();

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/70 dark:border-slate-800 bg-canvas-light/80 dark:bg-canvas-dark/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-500 text-white shadow-sm">
            <CheckCheck className="h-5 w-5" />
          </div>
          <div>
            <h1 className="font-display text-lg font-bold leading-none text-slate-800 dark:text-white">
              Task Tracker
            </h1>
            <p className="text-xs text-slate-400">
              {stats.completed}/{stats.total} completed
            </p>
          </div>
        </div>

        <button
          onClick={toggleTheme}
          aria-label="Toggle dark mode"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-surface-dark text-slate-500 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
        >
          {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>
      </div>
    </header>
  );
};

export default Navbar;
