import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Card } from "../common/Card";

export const ActivityChart = ({ title, data, xKey = "label", yKey = "minutes" }) => (
  <Card className="overflow-hidden dark:!bg-slate-950">
    <div className="mb-4">
      <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{title}</h3>
      <p className="text-sm text-slate-600 dark:text-slate-400">Track how your consistency builds over time.</p>
    </div>
    <div className="-mx-2 h-64 sm:mx-0 sm:h-72">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <defs>
            <linearGradient id="activityGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#818cf8" stopOpacity={0.58} />
              <stop offset="95%" stopColor="#38bdf8" stopOpacity={0.04} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.18)" />
          <XAxis dataKey={xKey} stroke="#64748b" tick={{ fontSize: 11 }} />
          <YAxis stroke="#64748b" tick={{ fontSize: 11 }} width={32} />
          <Tooltip
            contentStyle={{
              background: "rgba(15, 23, 42, 0.92)",
              border: "1px solid rgba(71, 85, 105, 0.7)",
              borderRadius: "16px",
              color: "#f8fafc",
              boxShadow: "0 18px 44px rgba(2,6,23,0.4)"
            }}
            itemStyle={{ color: "#cbd5e1" }}
            labelStyle={{ color: "#f8fafc" }}
          />
          <Area type="monotone" dataKey={yKey} stroke="#818cf8" fill="url(#activityGradient)" strokeWidth={2.5} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  </Card>
);
