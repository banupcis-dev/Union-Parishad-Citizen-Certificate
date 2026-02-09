
"use client";

import { useEffect, useState } from "react";
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis } from "recharts";
import { getMonthlyApplicationCounts } from "@/lib/firebase/services";

interface ApplicationChartProps {
    certificateType?: string;
}

export default function ApplicationChart({ certificateType }: ApplicationChartProps) {
    const [data, setData] = useState<{ name: string; total: number }[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchData() {
            setLoading(true);
            try {
                const chartData = await getMonthlyApplicationCounts(certificateType);
                if (chartData) {
                    setData(chartData);
                }
            } catch (error) {
                console.error("Error fetching chart data: ", error);
            } finally {
                setLoading(false);
            }
        }
        fetchData();
    }, [certificateType]);
    
    if (loading) {
        return <div className="h-[350px] w-full flex items-center justify-center"><p>চার্ট লোড হচ্ছে...</p></div>
    }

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
    );
}
