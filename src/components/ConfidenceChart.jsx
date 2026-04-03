import React from 'react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

const ConfidenceChart = ({ cells }) => {
  if (!cells || cells.length === 0) {
    return (
      <div className="card p-6 flex items-center justify-center h-48">
        <p className="text-slate-500 text-sm">No cell confidence data available</p>
      </div>
    );
  }

  // Sort by cell_id for consistent display; limit to 20 for readability
  const displayCells = [...cells]
    .sort((a, b) => (a.cell_id || 0) - (b.cell_id || 0))
    .slice(0, 20);

  const labels = displayCells.map((c) => `Cell ${c.cell_id ?? '?'}`);
  const confidences = displayCells.map((c) => parseFloat((c.confidence || 0).toFixed(3)));
  const colors = displayCells.map((c) =>
    c.label === 'leukemic'
      ? 'rgba(239, 68, 68, 0.8)'
      : 'rgba(34, 211, 238, 0.8)'
  );
  const borderColors = displayCells.map((c) =>
    c.label === 'leukemic'
      ? 'rgba(239, 68, 68, 1)'
      : 'rgba(34, 211, 238, 1)'
  );

  const data = {
    labels,
    datasets: [
      {
        label: 'Confidence Score',
        data: confidences,
        backgroundColor: colors,
        borderColor: borderColors,
        borderWidth: 1,
        borderRadius: 4,
      },
    ],
  };

  const options = {
    indexAxis: 'y',
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: (ctx) => {
            const cell = displayCells[ctx.dataIndex];
            return [
              ` Confidence: ${(ctx.parsed.x * 100).toFixed(1)}%`,
              ` Label: ${cell?.label || 'unknown'}`,
            ];
          },
        },
        backgroundColor: 'rgba(10, 22, 40, 0.95)',
        titleColor: '#e2e8f0',
        bodyColor: '#94a3b8',
        borderColor: 'rgba(255,255,255,0.1)',
        borderWidth: 1,
      },
    },
    scales: {
      x: {
        min: 0,
        max: 1,
        ticks: {
          color: '#64748b',
          callback: (v) => `${(v * 100).toFixed(0)}%`,
        },
        grid: { color: 'rgba(255,255,255,0.04)' },
      },
      y: {
        ticks: { color: '#64748b', font: { size: 11 } },
        grid: { display: false },
      },
    },
  };

  const chartHeight = Math.max(200, displayCells.length * 26);

  return (
    <div className="card p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-heading font-semibold text-white">Cell Confidence Scores</h3>
        <div className="flex items-center gap-4 text-xs text-slate-400">
          <span className="flex items-center gap-1">
            <span className="w-3 h-3 rounded-sm bg-cyan-400 inline-block"></span> Normal
          </span>
          <span className="flex items-center gap-1">
            <span className="w-3 h-3 rounded-sm bg-red-400 inline-block"></span> Leukemic
          </span>
        </div>
      </div>
      <div style={{ height: `${chartHeight}px`, overflowY: 'auto' }}>
        <Bar data={data} options={options} />
      </div>
    </div>
  );
};

export default ConfidenceChart;
