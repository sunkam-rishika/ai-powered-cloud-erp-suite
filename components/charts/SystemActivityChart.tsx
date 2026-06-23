"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";

const data = [
  { month: "Jan", value: 1200 },
  { month: "Feb", value: 1000 },
  { month: "Mar", value: 3200 },
  { month: "Apr", value: 5200 },
  { month: "May", value: 4800 },
  { month: "Jun", value: 2100 },
];

export default function SystemActivityChart() {

  return (

    <ResponsiveContainer width="100%" height={300}>

      <AreaChart data={data}>

        <XAxis dataKey="month" />

        <YAxis />

        <Tooltip />

        <Area
          type="monotone"
          dataKey="value"
          stroke="#2563eb"
          fill="#bfdbfe"
        />

      </AreaChart>

    </ResponsiveContainer>

  );
}