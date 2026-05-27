import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Card } from "../common/Card";

export const ActivityChart = ({ title, data, xKey = "label", yKey = "minutes" }) => (
  <Card className="overflow-hidden">
    <div className="mb-4">
      <h3 className="text-lg font-semibold text-apptext">{title}</h3>
      <p className="text-sm text-appsecondary">Track how your consistency builds over time.</p>
    </div>
    <div className="-mx-2 h-64 sm:mx-0 sm:h-72">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <defs>
            <linearGradient id="activityGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#71f4c8" stopOpacity={0.8} />
              <stop offset="95%" stopColor="#71f4c8" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.24)" />
          <XAxis dataKey={xKey} stroke="#64748b" tick={{ fontSize: 11 }} />
          <YAxis stroke="#64748b" tick={{ fontSize: 11 }} width={32} />
          <Tooltip />
          <Area type="monotone" dataKey={yKey} stroke="#71f4c8" fill="url(#activityGradient)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  </Card>
);
