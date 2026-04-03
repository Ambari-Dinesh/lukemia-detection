import React, { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { getReports, deleteReport } from '../services/reportService';
import RiskBadge from '../components/RiskBadge';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorAlert from '../components/ErrorAlert';

const HistoryPage = () => {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [deletingId, setDeletingId] = useState(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);
  const limit = 10;

  const fetchReports = useCallback(async (pageNum = 1) => {
    setLoading(true);
    setError('');
    try {
      const data = await getReports(pageNum, limit);
      setReports(data.reports);
      setTotalPages(data.totalPages);
      setTotalCount(data.totalCount);
      setPage(pageNum);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load reports.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchReports(1); }, [fetchReports]);

  const handleDelete = async (id) => {
    setDeletingId(id);
    try {
      await deleteReport(id);
      setConfirmDeleteId(null);
      const newTotal = totalCount - 1;
      const newTotalPages = Math.max(1, Math.ceil(newTotal / limit));
      await fetchReports(page > newTotalPages ? newTotalPages : page);
    } catch (err) {
      setError(err.response?.data?.message || 'Delete failed.');
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] py-10 px-4 relative">
      {/* Background glow */}
      <div className="absolute top-0 right-1/4 w-80 h-80 bg-teal-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8 animate-fade-in">
          <div>
            <div className="badge-ai mb-2 w-fit">Your Records</div>
            <h1 className="text-3xl sm:text-4xl font-heading font-bold text-white">
              Analysis <span className="gradient-text">History</span>
            </h1>
            {!loading && (
              <p className="text-slate-500 text-sm mt-1">
                {totalCount} report{totalCount !== 1 ? 's' : ''} on file
              </p>
            )}
          </div>
          <Link to="/analyze" className="btn-primary text-sm">
            🔬 New Analysis
          </Link>
        </div>

        {error && <ErrorAlert message={error} onDismiss={() => setError('')} />}

        {loading ? (
          <LoadingSpinner message="Fetching your reports..." />
        ) : reports.length === 0 ? (
          /* ── Empty state ── */
          <div className="card-glow p-16 text-center animate-fade-in">
            <div className="relative inline-block mb-6">
              <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-navy-800 to-navy-900
                              border border-white/8 flex items-center justify-center mx-auto">
                <svg className="w-12 h-12 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                    d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
            </div>
            <h3 className="text-2xl font-heading font-bold text-white mb-2">No Reports Yet</h3>
            <p className="text-slate-400 mb-8 max-w-xs mx-auto">Upload your first blood smear image to start building your diagnostic history.</p>
            <Link to="/analyze" className="btn-primary inline-flex">
              🔬 Start First Analysis
            </Link>
          </div>
        ) : (
          <>
            {/* ── Reports List ── */}
            <div className="space-y-3">
              {reports.map((report, idx) => (
                <div
                  key={report._id}
                  className="card hover:border-cyan-500/20 hover:shadow-[0_0_30px_rgba(34,211,238,0.06)]
                             transition-all duration-300 animate-slide-up p-4 sm:p-5"
                  style={{ animationDelay: `${idx * 40}ms` }}
                >
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                    {/* Thumbnail */}
                    <div className="flex-shrink-0 relative">
                      {report.imageURL ? (
                        <img
                          src={report.imageURL}
                          alt="Blood smear"
                          className="w-16 h-16 rounded-xl object-cover border border-white/10
                                     shadow-lg shadow-black/30"
                          onError={(e) => { e.target.style.display = 'none'; }}
                        />
                      ) : (
                        <div className="w-16 h-16 rounded-xl bg-navy-800 flex items-center justify-center border border-white/8">
                          <svg className="w-7 h-7 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                              d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                        </div>
                      )}
                    </div>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-3 mb-2">
                        <RiskBadge riskLevel={report.riskLevel} />
                        <span className="text-slate-600 text-xs">
                          {new Date(report.createdAt).toLocaleDateString('en-US', {
                            year: 'numeric', month: 'short', day: 'numeric',
                            hour: '2-digit', minute: '2-digit',
                          })}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-5">
                        <div>
                          <p className="text-slate-600 text-[10px] uppercase tracking-wider">Total</p>
                          <p className="text-white font-semibold text-sm">{report.totalCells ?? '—'}</p>
                        </div>
                        <div>
                          <p className="text-slate-600 text-[10px] uppercase tracking-wider">Leukemic</p>
                          <p className="text-red-400 font-semibold text-sm">{report.leukemicCells ?? '—'}</p>
                        </div>
                        <div>
                          <p className="text-slate-600 text-[10px] uppercase tracking-wider">Ratio</p>
                          <p className="text-orange-400 font-semibold text-sm">
                            {report.leukemiaRatio != null ? `${(report.leukemiaRatio * 100).toFixed(1)}%` : '—'}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <Link
                        to={`/results/${report._id}`}
                        className="btn-secondary text-xs py-2 px-4"
                      >
                        View →
                      </Link>

                      {confirmDeleteId === report._id ? (
                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() => handleDelete(report._id)}
                            disabled={!!deletingId}
                            className="px-3 py-1.5 text-xs font-semibold bg-red-500 text-white rounded-lg
                                       hover:bg-red-600 transition-colors disabled:opacity-50 shadow-lg shadow-red-500/30"
                          >
                            {deletingId === report._id ? '…' : 'Confirm'}
                          </button>
                          <button
                            onClick={() => setConfirmDeleteId(null)}
                            className="px-2 py-1.5 text-xs text-slate-500 hover:text-white transition-colors rounded-lg hover:bg-white/5"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => setConfirmDeleteId(report._id)}
                          className="btn-danger text-xs py-2 px-3"
                        >
                          🗑
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* ── Pagination ── */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-4 mt-8">
                <button
                  onClick={() => fetchReports(page - 1)}
                  disabled={page === 1 || loading}
                  className="btn-secondary text-sm py-2.5 px-5 disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  ← Prev
                </button>
                <div className="flex items-center gap-2">
                  {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
                    const p = i + 1;
                    return (
                      <button
                        key={p}
                        onClick={() => fetchReports(p)}
                        className={`w-9 h-9 rounded-xl text-sm font-medium transition-all duration-200 ${
                          page === p
                            ? 'bg-gradient-to-br from-cyan-500 to-teal-500 text-white shadow-lg shadow-cyan-500/30'
                            : 'text-slate-400 hover:text-white hover:bg-white/5'
                        }`}
                      >
                        {p}
                      </button>
                    );
                  })}
                  {totalPages > 5 && <span className="text-slate-600">…</span>}
                </div>
                <button
                  onClick={() => fetchReports(page + 1)}
                  disabled={page === totalPages || loading}
                  className="btn-secondary text-sm py-2.5 px-5 disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  Next →
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default HistoryPage;
