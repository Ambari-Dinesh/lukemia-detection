import React, { useState, useRef, useCallback } from 'react';
import { analyzeByFile, analyzeByUrl } from '../services/analyzeService';
import LoadingSpinner from './LoadingSpinner';
import ErrorAlert from './ErrorAlert';

const ImageUploader = ({ onSuccess }) => {
  const [activeTab, setActiveTab] = useState('file');
  const [file, setFile] = useState(null);
  const [filePreview, setFilePreview] = useState(null);
  const [imageUrl, setImageUrl] = useState('');
  const [urlPreview, setUrlPreview] = useState('');
  const [urlError, setUrlError] = useState('');
  const [dragging, setDragging] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const fileInputRef = useRef(null);

  const handleFileSelect = (selectedFile) => {
    if (!selectedFile) return;
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png'];
    if (!allowedTypes.includes(selectedFile.type)) {
      setError('Only JPEG and PNG images are allowed.');
      return;
    }
    if (selectedFile.size > 10 * 1024 * 1024) {
      setError('File size must be under 10 MB.');
      return;
    }
    setError('');
    setFile(selectedFile);
    setFilePreview(URL.createObjectURL(selectedFile));
  };

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setDragging(false);
    const dropped = e.dataTransfer.files[0];
    if (dropped) handleFileSelect(dropped);
  }, []);

  const handleDragOver = (e) => { e.preventDefault(); setDragging(true); };
  const handleDragLeave = () => setDragging(false);

  const handleUrlBlur = () => {
    if (!imageUrl) { setUrlPreview(''); return; }
    try {
      new URL(imageUrl);
      setUrlPreview(imageUrl);
      setUrlError('');
    } catch {
      setUrlError('Please enter a valid URL.');
      setUrlPreview('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      let report;
      if (activeTab === 'file') {
        if (!file) { setError('Please select an image file.'); setLoading(false); return; }
        report = await analyzeByFile(file);
      } else {
        if (!imageUrl.trim()) { setError('Please enter an image URL.'); setLoading(false); return; }
        report = await analyzeByUrl(imageUrl.trim());
      }
      onSuccess(report);
    } catch (err) {
      const msg = err.response?.data?.message || err.message || 'Analysis failed. Please try again.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  const formatBytes = (bytes) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  return (
    <div className="card p-6 max-w-2xl mx-auto">
      <h2 className="text-2xl font-heading font-bold text-white mb-6">Upload Blood Smear Image</h2>

      {/* Tab Toggle */}
      <div className="flex bg-navy-800 rounded-xl p-1 mb-6 gap-1">
        {['file', 'url'].map((tab) => (
          <button
            key={tab}
            onClick={() => { setActiveTab(tab); setError(''); }}
            className={`flex-1 py-2.5 px-4 rounded-lg text-sm font-medium transition-all duration-200 ${
              activeTab === tab
                ? 'bg-gradient-to-r from-cyan-500 to-teal-500 text-white shadow-lg'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            {tab === 'file' ? '📁 Upload File' : '🔗 Use URL'}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {activeTab === 'file' ? (
          <div>
            {/* Drop zone */}
            <div
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onClick={() => fileInputRef.current?.click()}
              className={`relative border-2 border-dashed rounded-xl p-8 cursor-pointer text-center transition-all duration-200 ${
                dragging
                  ? 'border-cyan-400 bg-cyan-500/10'
                  : 'border-white/15 bg-navy-800/40 hover:border-cyan-500/50 hover:bg-cyan-500/5'
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png"
                className="hidden"
                onChange={(e) => handleFileSelect(e.target.files[0])}
              />
              {filePreview ? (
                <div className="space-y-3">
                  <img
                    src={filePreview}
                    alt="Preview"
                    className="max-h-48 mx-auto rounded-lg object-contain border border-white/10"
                  />
                  <p className="text-slate-300 text-sm font-medium">{file.name}</p>
                  <p className="text-slate-500 text-xs">{formatBytes(file.size)}</p>
                  <p className="text-cyan-400 text-xs">Click to change file</p>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="w-16 h-16 mx-auto rounded-full bg-navy-700 flex items-center justify-center">
                    <svg className="w-8 h-8 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                        d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-white font-medium">Drop your image here</p>
                    <p className="text-slate-400 text-sm mt-1">or click to browse</p>
                  </div>
                  <p className="text-slate-600 text-xs">JPEG, PNG • Max 10 MB</p>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <label className="label">Image URL</label>
            <input
              type="url"
              value={imageUrl}
              onChange={(e) => { setImageUrl(e.target.value); setUrlError(''); }}
              onBlur={handleUrlBlur}
              placeholder="https://example.com/blood-smear.jpg"
              className="input-field"
            />
            {urlError && <p className="text-red-400 text-xs">{urlError}</p>}
            {urlPreview && (
              <div className="mt-3 border border-white/10 rounded-xl overflow-hidden">
                <img
                  src={urlPreview}
                  alt="URL preview"
                  className="w-full max-h-56 object-contain bg-navy-800"
                  onError={() => { setUrlPreview(''); setUrlError('Could not load image from this URL.'); }}
                />
              </div>
            )}
          </div>
        )}

        {error && <ErrorAlert message={error} />}

        <button
          type="submit"
          disabled={loading}
          className="btn-primary w-full flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              Analyzing with AI...
            </>
          ) : (
            <>
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
              Analyze with AI
            </>
          )}
        </button>
        {loading && (
          <p className="text-slate-500 text-xs text-center">
            AI analysis can take 15–30 seconds. Please wait…
          </p>
        )}
      </form>
    </div>
  );
};

export default ImageUploader;
