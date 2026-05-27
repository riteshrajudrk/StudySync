export const Loader = ({ text = "Loading..." }) => (
  <div className="flex min-h-[240px] items-center justify-center">
    <div className="text-center">
      <div className="mx-auto h-10 w-10 animate-spin rounded-full border-2 border-slate-300 border-t-indigo-600 dark:border-brand-200/30 dark:border-t-brand-300" />
      <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">{text}</p>
    </div>
  </div>
);
