"use client";

import { useEffect, useState } from "react";
import {
    BarChart,
    Bar,
    LineChart,
    Line,
    PieChart,
    Pie,
    Cell,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
} from "recharts";

interface Props {
    year: string;
    chartType: string;
    minSales: number;
}

interface SalesItem {
    month: string;
    sales: number;
    [key: string]: string | number;
}

const COLORS = ["#8884d8", "#82ca9d", "#ffc658", "#ff8042", "#8dd1e1", "#d0ed57"];

export default function SalesChart({ year, chartType, minSales }: Props) {
    const [rawData, setRawData] = useState<SalesItem[]>([]);
    const [filteredData, setFilteredData] = useState<SalesItem[]>([]);

    useEffect(() => {
        fetch(`/api/sales?year=${year}`)
            .then((res) => res.json())
            .then((result) => {
                setRawData(result);
            });
    }, [year]);

    useEffect(() => {
        const filtered = rawData.filter((item) => item.sales >= minSales);
        setFilteredData(filtered);
    }, [rawData, minSales]);

    return (
        <div className="w-full h-[400px]">
            <ResponsiveContainer>
                {chartType === "Bar" && (
                    <BarChart data={filteredData}>
                        <XAxis dataKey="month" />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="sales" fill="#8884d8" />
                    </BarChart>
                )}

                {chartType === "Line" && (
                    <LineChart data={filteredData}>
                        <XAxis dataKey="month" />
                        <YAxis />
                        <Tooltip />
                        <Line type="monotone" dataKey="sales" stroke="#82ca9d" />
                    </LineChart>
                )}

                {chartType === "Pie" && (
                    <PieChart>
                        <Tooltip />
                        <Pie
                            data={filteredData}
                            dataKey="sales"
                            nameKey="month"
                            outerRadius={140}
                            label
                        >
                            {filteredData.map((_, index) => (
                                <Cell key={index} fill={COLORS[index % COLORS.length]} />
                            ))}
                        </Pie>
                    </PieChart>
                )}
            </ResponsiveContainer>
        </div>
    );
}
