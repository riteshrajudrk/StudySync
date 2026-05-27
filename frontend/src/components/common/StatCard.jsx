import { Card } from "./Card";

export const StatCard = ({ label, value, hint, icon: Icon, accent = "text-indigo-600 dark:text-mint" }) => (
  <Card className="relative overflow-hidden">
    <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent dark:via-white/50" />
    <div className="flex items-start justify-between gap-4">
      <div>
        <p className="text-sm text-slate-600 dark:text-slate-400">{label}</p>
        <p className="mt-3 text-3xl font-semibold text-slate-900 dark:text-white">{value}</p>
        <p className="mt-2 text-sm text-slate-400 dark:text-slate-500">{hint}</p>
      </div>
      <div className={`rounded-2xl bg-slate-100 p-3 dark:bg-white/10 ${accent}`}>
        <Icon className="h-6 w-6" />
      </div>
    </div>
  </Card>
);
