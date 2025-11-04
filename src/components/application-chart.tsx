
"use client";

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

const chartData = [
  { month: "জানুয়ারি", applications: 186 },
  { month: "ফেব্রুয়ারি", applications: 305 },
  { month: "মার্চ", applications: 237 },
  { month: "এপ্রিল", applications: 73 },
  { month: "মে", applications: 209 },
  { month: "জুন", applications: 214 },
];

const chartConfig = {
  applications: {
    label: "আবেদন",
    color: "hsl(var(--chart-1))",
  },
} satisfies ChartConfig;

export default function ApplicationChart() {
  return (
    <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
      <BarChart accessibilityLayer data={chartData}>
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="month"
          tickLine={false}
          tickMargin={10}
          axisLine={false}
          tickFormatter={(value) => value.slice(0, 3)}
        />
        <YAxis />
        <ChartTooltip
          cursor={false}
          content={<ChartTooltipContent indicator="dashed" />}
        />
        <Bar dataKey="applications" fill="var(--color-applications)" radius={4} />
      </BarChart>
    </ChartContainer>
  );
}
