import { cn } from "../../utils/cn";

export const Button = ({ className, variant = "primary", ...props }) => {
  const variants = {
    primary: "bg-indigo-600 text-white hover:bg-indigo-700 dark:bg-brand-500 dark:hover:bg-brand-400",
    secondary:
      "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:border dark:border-slate-700 dark:bg-white/10 dark:text-slate-100 dark:hover:bg-white/15",
    ghost:
      "text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white",
    danger: "bg-rose-500 text-white hover:bg-rose-600 dark:hover:bg-rose-400"
  };

  return (
    <button
      className={cn(
        "inline-flex items-center justify-center rounded-2xl px-4 py-2 text-sm font-medium transition duration-200 disabled:cursor-not-allowed disabled:opacity-60",
        variants[variant],
        className
      )}
      {...props}
    />
  );
};
