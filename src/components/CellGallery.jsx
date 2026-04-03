import React from 'react';

// Label is "Leukemic" (capital) from the new API
const getLabelStyle = (label = '') => {
  const l = label.toLowerCase();
  if (l === 'leukemic') return 'bg-red-500/20 border border-red-500/40 text-red-400';
  if (l === 'normal')   return 'bg-cyan-500/20 border border-cyan-500/40 text-cyan-400';
  return 'bg-slate-500/20 border border-slate-500/40 text-slate-400';
};

/** Format bbox [x1,y1,x2,y2] to readable dimensions */
const bboxToSize = (bbox) => {
  if (!bbox || bbox.length < 4) return null;
  const w = Math.abs(bbox[2] - bbox[0]);
  const h = Math.abs(bbox[3] - bbox[1]);
  return `${w}×${h}px`;
};

const CellGallery = ({ cells }) => {
  if (!cells || cells.length === 0) return null;

  // Split into leukemic + normal for summary
  const leukemicCount = cells.filter((c) => c.label?.toLowerCase() === 'leukemic').length;
  const normalCount   = cells.length - leukemicCount;

  return (
    <div>
      {/* Section header */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <h3 className="text-lg font-heading font-semibold text-white">
          Cell Detection Results
          <span className="ml-2 text-sm text-slate-400 font-normal">({cells.length} cells)</span>
        </h3>
        <div className="flex gap-3 text-xs font-medium">
          <span className="px-2.5 py-1 rounded-full bg-red-500/15 border border-red-500/30 text-red-400">
            {leukemicCount} Leukemic
          </span>
          <span className="px-2.5 py-1 rounded-full bg-cyan-500/15 border border-cyan-500/30 text-cyan-400">
            {normalCount} Normal
          </span>
        </div>
      </div>

      {/* Cell cards grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
        {cells.map((cell, idx) => {
          const labelClass    = getLabelStyle(cell.label);
          const confidencePct = cell.confidence != null
            ? `${(cell.confidence * 100).toFixed(1)}%`
            : 'N/A';
          const size = bboxToSize(cell.bbox);

          return (
            <div
              key={cell.cell_id ?? idx}
              className="bg-white/[0.03] border border-white/8 rounded-xl overflow-hidden
                         hover:border-cyan-500/25 transition-all duration-200 group"
            >
              {/* Visual: crop image OR bbox placeholder */}
              <div className="aspect-square bg-black/20 flex items-center justify-center overflow-hidden relative">
                {cell.crop_url ? (
                  <img
                    src={cell.crop_url}
                    alt={`Cell ${cell.cell_id}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    onError={(e) => { e.target.style.display = 'none'; }}
                  />
                ) : (
                  /* No crop — show a stylised cell icon with bbox dimensions */
                  <div className="flex flex-col items-center justify-center gap-1 px-2">
                    <svg
                      className={`w-10 h-10 ${cell.label?.toLowerCase() === 'leukemic' ? 'text-red-400/60' : 'text-cyan-400/50'}`}
                      fill="none" viewBox="0 0 24 24" stroke="currentColor"
                    >
                      <circle cx="12" cy="12" r="9" strokeWidth="1.5" />
                      <circle cx="12" cy="12" r="4" strokeWidth="1.5" />
                    </svg>
                    {size && (
                      <span className="text-[9px] text-slate-600 font-mono">{size}</span>
                    )}
                  </div>
                )}

                {/* Confidence overlay badge */}
                <div className="absolute top-1 right-1 text-[9px] font-bold bg-black/60
                                text-white rounded px-1 py-0.5 backdrop-blur-sm">
                  {confidencePct}
                </div>
              </div>

              {/* Info */}
              <div className="p-2 space-y-1.5">
                <p className="text-slate-500 text-[10px] text-center">
                  #{cell.cell_id ?? idx + 1}
                </p>
                <div className={`rounded-md px-2 py-0.5 text-center text-xs font-medium ${labelClass}`}>
                  {cell.label || 'Unknown'}
                </div>

                {/* BBox coords if available */}
                {cell.bbox && cell.bbox.length === 4 && (
                  <p className="text-[9px] text-slate-600 text-center font-mono leading-tight">
                    [{cell.bbox[0]},{cell.bbox[1]}]<br />
                    [{cell.bbox[2]},{cell.bbox[3]}]
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CellGallery;
