"use client";

import { useEffect, useState } from "react";
import Select from "@/components/atoms/Select";
import Input from "@/components/atoms/Input";
import DashboardHeader from "@/components/organisms/DashboardHeader";
import SalesSummary from "@/components/organisms/SalesSummary";
import SalesChart from "@/components/organisms/SalesChart";

const years = ["2022", "2023", "2024"];
const chartTypes = ["Bar", "Line", "Pie"];

interface SalesItem {
    month: string;
    sales: number;
}

export default function DashboardPage() {
    const [year, setYear] = useState("2024");
    const [chartType, setChartType] = useState("Bar");
    const [minSales, setMinSales] = useState(0);
    const [totalSales, setTotalSales] = useState(0);

    useEffect(() => {
        fetch(`/api/sales?year=${year}`)
            .then((res) => res.json())
            .then((data: SalesItem[]) => {
                const total = data.reduce((sum, item) => sum + item.sales, 0);
                setTotalSales(total);
            });
    }, [year]);

    return (
        <div className="min-h-screen bg-[#FFF1E6] p-6">
            <DashboardHeader />

            <div className="flex gap-4 mb-6">
                <div>
                    <label>Select Year</label>
                    <Select value={year} options={years} onChange={setYear} />
                </div>

                <div>
                    <label>Chart Type</label>
                    <Select
                        value={chartType}
                        options={chartTypes}
                        onChange={setChartType}
                    />
                </div>

                <div>
                    <label>Min Sales Filter</label>
                    <Input value={minSales} onChange={setMinSales} />
                </div>
            </div>

            <SalesSummary total={totalSales} />

            <div className="bg-white mt-6 p-4 rounded shadow">
                <SalesChart
                    year={year}
                    chartType={chartType}
                    minSales={minSales}
                />
            </div>
        </div>
    );
}
