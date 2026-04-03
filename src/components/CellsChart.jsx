import React from 'react';
import { Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

const CellsChart = ({ totalCells, leukemicCells }) => {
  const normalCells = Math.max(0, (totalCells || 0) - (leukemicCells || 0));

  if (!totalCells || totalCells === 0) {
    return (
      <div className="card p-6 flex items-center justify-center h-48">
        <p className="text-slate-500 text-sm">No cell data available</p>
      </div>
    );
  }

  const data = {
    labels: ['Normal Cells', 'Leukemic Cells'],
    datasets: [
      {
        data: [normalCells, leukemicCells || 0],
        backgroundColor: ['rgba(34, 211, 238, 0.85)', 'rgba(239, 68, 68, 0.85)'],
        borderColor: ['rgba(34, 211, 238, 1)', 'rgba(239, 68, 68, 1)'],
        borderWidth: 2,
        hoverOffset: 6,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          color: '#94a3b8',
          font: { family: 'Inter', size: 12 },
          padding: 16,
          usePointStyle: true,
        },
      },
      tooltip: {
        callbacks: {
          label: (ctx) => {
            const pct = ((ctx.parsed / totalCells) * 100).toFixed(1);
            return ` ${ctx.label}: ${ctx.parsed} (${pct}%)`;
          },
        },
        backgroundColor: 'rgba(10, 22, 40, 0.95)',
        titleColor: '#e2e8f0',
        bodyColor: '#94a3b8',
        borderColor: 'rgba(255,255,255,0.1)',
        borderWidth: 1,
      },
    },
    cutout: '65%',
  };

  return (
    <div className="card p-6">
      <h3 className="text-lg font-heading font-semibold text-white mb-4">Cell Distribution</h3>
      {/* Center label */}
      <div className="relative" style={{ height: '220px' }}>
        <Doughnut data={data} options={options} />
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <span className="text-3xl font-heading font-bold text-white">{totalCells}</span>
          <span className="text-slate-400 text-xs">total cells</span>
        </div>
      </div>
    </div>
  );
};

export default CellsChart;
