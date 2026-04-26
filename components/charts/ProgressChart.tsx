"use client";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ReferenceLine,
} from "recharts";

interface Point {
  ts: number;
  weight: number;
  reps: number;
  oneRM: number;
}

const MONTHS = ["Jan","Fev","Mar","Abr","Mai","Jun","Jul","Ago","Set","Out","Nov","Dez"];

export function ProgressChart({ data }: { data: Point[] }) {
  const formatTick = (ts: number) => {
    const d = new Date(ts);
    return `${d.getDate()} ${MONTHS[d.getMonth()]}`;
  };
  return (
    <div className="h-64 w-full bg-ink-800 border border-ink-500 p-3">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 8, right: 12, left: -10, bottom: 0 }}>
          <CartesianGrid stroke="#262626" strokeDasharray="2 4" vertical={false} />
          <XAxis
            dataKey="ts"
            type="number"
            domain={["dataMin", "dataMax"]}
            tickFormatter={formatTick}
            stroke="#8a8a8a"
            tick={{ fontFamily: "var(--font-mono)", fontSize: 10 }}
            tickLine={false}
            axisLine={{ stroke: "#262626" }}
          />
          <YAxis
            stroke="#8a8a8a"
            tick={{ fontFamily: "var(--font-mono)", fontSize: 10 }}
            tickLine={false}
            axisLine={{ stroke: "#262626" }}
            width={36}
          />
          <Tooltip
            contentStyle={{
              background: "#0a0a0a",
              border: "1px solid #d4ff00",
              borderRadius: 0,
              fontFamily: "var(--font-mono)",
              fontSize: 12,
              color: "#f5f3ee",
            }}
            labelFormatter={(v) => formatTick(v as number)}
            formatter={(value: unknown, name) => {
              if (name === "oneRM") return [`${value} kg`, "1RM est."];
              if (name === "weight") return [`${value} kg`, "Carga top"];
              return [String(value), String(name)];
            }}
          />
          <ReferenceLine y={0} stroke="#262626" />
          <Line
            type="monotone"
            dataKey="weight"
            stroke="#5a5a5a"
            strokeDasharray="4 4"
            strokeWidth={1.5}
            dot={false}
          />
          <Line
            type="monotone"
            dataKey="oneRM"
            stroke="#d4ff00"
            strokeWidth={2.5}
            dot={{ fill: "#d4ff00", r: 3, stroke: "#0a0a0a", strokeWidth: 1 }}
            activeDot={{ r: 5 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
