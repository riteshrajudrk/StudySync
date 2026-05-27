import { cn } from "../../utils/cn";

export const Button = ({ className, variant = "primary", ...props }) => {
  const variants = {
    primary: "bg-indigo-600 text-white hover:bg-indigo-700 dark:bg-gradient-to-r dark:from-indigo-500 dark:to-sky-500 dark:text-slate-950 dark:shadow-[0_16px_36px_rgba(56,189,248,0.18)] dark:hover:from-indigo-400 dark:hover:to-sky-400",
    secondary:
      "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:border dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-slate-700 dark:hover:bg-slate-800",
    ghost:
      "text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white",
    danger: "bg-rose-500 text-white hover:bg-rose-600 dark:bg-gradient-to-r dark:from-rose-500 dark:to-pink-500 dark:text-white dark:shadow-[0_14px_32px_rgba(244,63,94,0.2)] dark:hover:from-rose-400 dark:hover:to-pink-400"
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
