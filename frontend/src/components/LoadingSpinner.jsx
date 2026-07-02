const LoadingSpinner = ({ label = 'Loading tasks…' }) => {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-24 text-slate-400">
      <div className="relative h-10 w-10">
        <div className="absolute inset-0 rounded-full border-2 border-primary-100 dark:border-primary-900" />
        <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-primary-500 animate-spin" />
      </div>
      <p className="text-sm font-medium">{label}</p>
    </div>
  );
};

export default LoadingSpinner;
