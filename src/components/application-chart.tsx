"use client"

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis } from "recharts"

const data = [
  {
    name: "জানুয়ারি",
    total: Math.floor(Math.random() * 500) + 200,
  },
  {
    name: "ফেব্রুয়ারি",
    total: Math.floor(Math.random() * 500) + 200,
  },
  {
    name: "মার্চ",
    total: Math.floor(Math.random() * 500) + 200,
  },
  {
    name: "এপ্রিল",
    total: Math.floor(Math.random() * 500) + 200,
  },
  {
    name: "মে",
    total: Math.floor(Math.random() * 500) + 200,
  },
  {
    name: "জুন",
    total: Math.floor(Math.random() * 500) + 200,
  },
]

export default function ApplicationChart() {
  return (
    <ResponsiveContainer width="100%" height={350}>
      <BarChart data={data}>
        <XAxis
          dataKey="name"
          stroke="#888888"
          fontSize={12}
          tickLine={false}
          axisLine={false}
        />
        <YAxis
          stroke="#888888"
          fontSize={12}
          tickLine={false}
          axisLine={false}
          tickFormatter={(value) => `${value}`}
        />
        <Bar dataKey="total" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  )
}
