import React from 'react';
import RiskBadge from './RiskBadge';

const ResultsCard = ({ report }) => {
  if (!report) return null;

  const {
    imageURL,
    annotatedImageURL,
    totalCells,
    leukemicCells,
    leukemiaRatio,
    riskLevel,
    detected,
    createdAt,
  } = report;

  const normalCells  = (totalCells || 0) - (leukemicCells || 0);
  const ratioPercent = ((leukemiaRatio || 0) * 100).toFixed(1);

  const stats = [
    { icon: '🔬', label: 'Total WBC',      value: totalCells    ?? '—', color: 'text-cyan-400'   },
    { icon: '⚠️', label: 'Leukemic Cells', value: leukemicCells ?? '—', color: 'text-red-400'    },
    { icon: '📊', label: 'Leukemia Ratio', value: `${ratioPercent}%`,  color: 'text-orange-400' },
    { icon: '✅', label: 'Normal Cells',   value: normalCells   ?? '—', color: 'text-green-400'  },
  ];

  return (
    <div className="space-y-6 animate-slide-up">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-heading font-bold text-white">Analysis Results</h2>
          {createdAt && (
            <p className="text-slate-500 text-sm mt-1">
              Analyzed on {new Date(createdAt).toLocaleString()}
            </p>
          )}
        </div>
        <RiskBadge riskLevel={riskLevel} size="lg" />
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <div key={i} className="stat-pill">
            <span className="text-2xl mb-1">{stat.icon}</span>
            <p className="text-slate-400 text-xs uppercase tracking-wider">{stat.label}</p>
            <p className={`text-3xl font-heading font-bold ${stat.color}`}>{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Images: Original + Annotated side-by-side */}
      {/* Images section */}
      <div className="space-y-4">
        {/* Original + Annotated layout */}
        {annotatedImageURL ? (
          <>
            {/* Original — compact header row */}
            {imageURL && (
              <div className="card overflow-hidden">
                <div className="px-4 py-2.5 border-b border-white/5 flex items-center justify-between">
                  <p className="text-slate-400 text-xs font-medium uppercase tracking-wider">Original Image</p>
                </div>
                <div className="p-3 flex justify-center bg-black/20">
                  <img
                    src={imageURL}
                    alt="Uploaded blood smear"
                    className="max-h-40 rounded-lg object-contain border border-white/10"
                    onError={(e) => { e.target.style.display = 'none'; }}
                  />
                </div>
              </div>
            )}

            {/* AI annotated — full width, large */}
            <div className="card overflow-hidden border-cyan-500/15">
              <div className="px-4 py-2.5 border-b border-cyan-500/10 bg-cyan-500/5 flex items-center gap-2">
                <p className="text-cyan-400 text-xs font-medium uppercase tracking-wider">
                  AI Annotated — Cell Detection
                </p>
                <span className="ml-auto text-[10px] text-slate-500">YOLO bounding boxes</span>
              </div>
              <div className="p-4 flex justify-center bg-black/30">
                <img
                  src={annotatedImageURL}
                  alt="AI annotated blood smear with cell detection boxes"
                  className="w-full max-h-[480px] rounded-xl object-contain border border-cyan-500/20"
                  onError={(e) => { e.target.style.display = 'none'; }}
                />
              </div>
            </div>
          </>
        ) : (
          /* No annotated image — just show original */
          imageURL && (
            <div className="card overflow-hidden">
              <div className="px-4 py-2.5 border-b border-white/5">
                <p className="text-slate-400 text-xs font-medium uppercase tracking-wider">Original Image</p>
              </div>
              <div className="p-4 flex justify-center bg-black/20">
                <img
                  src={imageURL}
                  alt="Uploaded blood smear"
                  className="max-h-64 rounded-lg object-contain border border-white/10"
                  onError={(e) => { e.target.style.display = 'none'; }}
                />
              </div>
            </div>
          )
        )}
      </div>

      {/* Detection status banner */}
      <div className={`flex items-center gap-3 p-4 rounded-xl border ${
        detected
          ? 'bg-red-500/5 border-red-500/20'
          : 'bg-green-500/5 border-green-500/20'
      }`}>
        <span className="text-2xl">{detected ? '🚨' : '✅'}</span>
        <div>
          <p className={`font-semibold ${detected ? 'text-red-400' : 'text-green-400'}`}>
            {detected ? 'Leukemia Indicators Detected' : 'No Leukemia Indicators Detected'}
          </p>
          <p className="text-slate-500 text-sm">
            {detected
              ? 'Abnormal white blood cells were identified. Please consult a medical professional.'
              : 'The sample appears within normal parameters.'}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ResultsCard;
