'use client'

import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
);

export const options = {
    responsive: true,
    plugins: {
        legend: {
            position: 'top' as const,
        },
        title: {
            display: true,
            text: 'Vendas por Categoria',
        },
    },
    maintainAspectRatio: false,
};

// Mock data - in real app would come from props
const defaultData = {
    labels: ['Cama', 'Mesa', 'Banho'],
    datasets: [
        {
            label: 'Vendas',
            data: [12, 19, 3],
            backgroundColor: 'rgba(197, 160, 89, 0.5)', // Primary color opacity
            borderColor: '#C5A059',
            borderWidth: 1,
        },
    ],
};

interface ProductionChartProps {
    data?: any
}

export function ProductionChart({ data = defaultData }: ProductionChartProps) {
    return (
        <div className="h-[300px] w-full">
            <Bar options={options} data={data} />
        </div>
    );
}
