import { Card } from "./Card";

export const StatCard = ({ label, value, hint, icon: Icon, accent = "text-indigo-600 dark:text-sky-300" }) => (
  <Card className="relative overflow-hidden dark:!bg-slate-950">
    <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent dark:via-indigo-400/45" />
    <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-indigo-500/10 blur-3xl dark:block" />
    <div className="flex items-start justify-between gap-4">
      <div>
        <p className="text-sm text-slate-600 dark:text-slate-400">{label}</p>
        <p className="mt-3 text-3xl font-semibold text-slate-900 dark:text-white">{value}</p>
        <p className="mt-2 text-sm text-slate-400 dark:text-slate-500">{hint}</p>
      </div>
      <div className={`rounded-2xl bg-slate-100 p-3 dark:!border dark:!border-slate-800 dark:!bg-slate-900 ${accent}`}>
        <Icon className="h-6 w-6" />
      </div>
    </div>
  </Card>
);
