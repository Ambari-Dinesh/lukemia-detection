import React from 'react';
import { useNavigate } from 'react-router-dom';
import ImageUploader from '../components/ImageUploader';

const AnalyzePage = () => {
  const navigate = useNavigate();

  const handleSuccess = (report) => {
    navigate(`/results/${report._id}`);
  };

  return (
    <div className="min-h-[calc(100vh-64px)] py-12 px-4 relative">
      {/* Background accent glows */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-teal-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-3xl mx-auto">
        {/* Page header */}
        <div className="text-center mb-10 animate-fade-in">
          <div className="inline-flex items-center badge-ai mb-4">
            YOLO + ResNet-50 Engine
          </div>
          <h1 className="text-4xl sm:text-5xl font-heading font-bold text-white mb-3">
            Analyze Blood Smear
          </h1>
          <p className="text-slate-400 max-w-lg mx-auto leading-relaxed">
            Upload a blood smear image to detect and classify white blood cells using
            our AI pipeline. Results ready in under 30 seconds.
          </p>
        </div>

        {/* Upload card */}
        <div className="animate-slide-up">
          <ImageUploader onSuccess={handleSuccess} />
        </div>

        {/* Bottom info grid */}
        <div className="mt-8 grid grid-cols-3 gap-4">
          {[
            { icon: '⚡', label: 'Analysis Time', val: '< 30s' },
            { icon: '🎯', label: 'Detection Model', val: 'YOLO v8' },
            { icon: '🧠', label: 'Classifier', val: 'ResNet-50' },
          ].map((s, i) => (
            <div key={i} className="card p-4 text-center hover:border-cyan-500/20 transition-colors">
              <span className="text-2xl block mb-1">{s.icon}</span>
              <p className="text-slate-500 text-xs">{s.label}</p>
              <p className="text-white font-semibold text-sm mt-0.5">{s.val}</p>
            </div>
          ))}
        </div>

        {/* Medical disclaimer */}
        <div className="mt-6 p-4 rounded-2xl border border-yellow-500/15 bg-yellow-500/5">
          <p className="text-slate-500 text-xs leading-relaxed text-center">
            ⚠️ <strong className="text-yellow-400/80">Research use only.</strong> This tool assists in educational screening —
            always confirm with a licensed hematologist or oncologist.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AnalyzePage;
