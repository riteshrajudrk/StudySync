export const Card = ({ className = "", children }) => (
  <div className={`light-panel rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:shadow-panel dark:backdrop-blur-xl ${className}`}>{children}</div>
);
