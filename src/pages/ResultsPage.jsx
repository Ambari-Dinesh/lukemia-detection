import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getReportById } from '../services/reportService';
import ResultsCard from '../components/ResultsCard';
import CellsChart from '../components/CellsChart';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorAlert from '../components/ErrorAlert';

const ResultsPage = () => {
  const { reportId } = useParams();
  const navigate = useNavigate();
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchReport = async () => {
      try {
        const data = await getReportById(reportId);
        setReport(data);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load report.');
      } finally {
        setLoading(false);
      }
    };
    fetchReport();
  }, [reportId]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-64px)]">
        <LoadingSpinner message="Loading your analysis..." />
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center">
        <ErrorAlert message={error} />
        <div className="flex gap-4 mt-8 justify-center">
          <button onClick={() => navigate('/analyze')} className="btn-primary">
            🔬 Try Again
          </button>
          <Link to="/history" className="btn-secondary">
            📋 View History
          </Link>
        </div>
      </div>
    );
  }

  const riskGlowColor = {
    LOW: 'rgba(34,197,94,0.08)',
    MODERATE: 'rgba(234,179,8,0.08)',
    HIGH: 'rgba(249,115,22,0.08)',
    'VERY HIGH': 'rgba(239,68,68,0.08)',
  }[report?.riskLevel] || 'rgba(34,211,238,0.05)';

  return (
    <div className="min-h-[calc(100vh-64px)] py-10 px-4 relative">
      {/* Page-level ambient glow based on risk */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-64 rounded-full blur-3xl pointer-events-none"
        style={{ background: riskGlowColor }}
      />

      <div className="relative max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 animate-fade-in">
          <div>
            <div className="badge-ai mb-2 w-fit">Analysis Complete</div>
            <h1 className="text-3xl sm:text-4xl font-heading font-bold text-white">
              Diagnostic <span className="gradient-text">Dashboard</span>
            </h1>
          </div>
          <div className="flex gap-3 flex-wrap">
            <button onClick={() => navigate('/analyze')} className="btn-primary text-sm">
              🔬 New Analysis
            </button>
            <Link to="/history" className="btn-secondary text-sm">
              📋 History
            </Link>
          </div>
        </div>

        {/* ResultsCard */}
        <div className="card-glow animate-slide-up p-6 sm:p-8">
          <ResultsCard report={report} />
        </div>

        {/* Cell ratio chart */}
        {report && report.totalCells > 0 && (
          <div className="card-glow p-6 max-w-sm">
            <CellsChart totalCells={report.totalCells} leukemicCells={report.leukemicCells} />
          </div>
        )}

        {/* Bottom actions */}
        <div className="divider-glow" />
        <div className="flex flex-wrap gap-4">
          <button onClick={() => navigate('/analyze')} className="btn-primary">
            🔬 Analyze Another Image
          </button>
          <Link to="/history" className="btn-secondary">
            📋 View All Reports
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ResultsPage;
