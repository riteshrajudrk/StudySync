export const Input = ({ label, ...props }) => (
  <label className="grid gap-2 text-sm text-slate-600 dark:text-slate-300">
    <span>{label}</span>
    <input
      className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500 dark:!border-slate-800 dark:!bg-slate-900 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-indigo-400 dark:focus:ring-indigo-400"
      {...props}
    />
  </label>
);
