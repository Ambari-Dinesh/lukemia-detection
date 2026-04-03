import React, { useState } from 'react';
import { Link, useNavigate, Navigate } from 'react-router-dom';
import { login as loginService } from '../services/authService';
import { useAuth } from '../context/AuthContext';
import ErrorAlert from '../components/ErrorAlert';

const LoginPage = () => {
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState('');
  const { login, isAuthenticated } = useAuth();
  if (isAuthenticated) return <Navigate to="/analyze" replace />;
  const navigate = useNavigate();

  const validate = () => {
    const e = {};
    if (!form.email.trim()) e.email = 'Email is required';
    if (!form.password)     e.password = 'Password is required';
    return e;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
    setServerError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const ve = validate();
    if (Object.keys(ve).length) { setErrors(ve); return; }
    setLoading(true);
    try {
      const data = await loginService(form.email, form.password);
      login(data.token, data.user);
      navigate('/analyze');
    } catch (err) {
      setServerError(err.response?.data?.message || 'Invalid credentials. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center px-4 py-16">
      {/* Ambient glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden -z-10">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80
                        bg-teal-500/8 rounded-full blur-3xl animate-pulse" />
      </div>

      <div className="w-full max-w-md animate-slide-up">
        <div className="card-glow p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex justify-center mb-5">
              <img src="/logo.png" alt="HemaView AI" className="w-16 h-16 rounded-2xl shadow-lg shadow-cyan-500/30 animate-float" />
            </div>
            <h1 className="text-3xl font-heading font-bold text-white mb-1">Welcome back</h1>
            <p className="text-slate-500 text-sm">
              Sign in to <span className="gradient-text font-semibold">HemaView AI</span>
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            {/* Email */}
            <div>
              <label className="label" htmlFor="email">Email Address</label>
              <div className="relative">
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@hospital.com"
                  className={`input-field pl-10 ${errors.email ? 'border-red-500/50' : ''}`}
                />
                <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                </svg>
              </div>
              {errors.email && <p className="text-red-400 text-xs mt-1">⚠ {errors.email}</p>}
            </div>

            {/* Password */}
            <div>
              <label className="label" htmlFor="password">Password</label>
              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className={`input-field pl-10 ${errors.password ? 'border-red-500/50' : ''}`}
                />
                <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              {errors.password && <p className="text-red-400 text-xs mt-1">⚠ {errors.password}</p>}
            </div>

            {serverError && <ErrorAlert message={serverError} />}

            <button type="submit" disabled={loading} className="btn-primary w-full mt-2 py-3.5 text-base">
              <span className="relative z-10 flex items-center justify-center gap-2">
                {loading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Signing In…
                  </>
                ) : '🔑 Sign In'}
              </span>
            </button>
          </form>

          <div className="flex items-center gap-3 my-5">
            <div className="flex-1 divider-glow" />
            <span className="text-slate-600 text-xs">or</span>
            <div className="flex-1 divider-glow" />
          </div>

          <p className="text-center text-slate-500 text-sm">
            New to HemaView?{' '}
            <Link to="/register" className="text-cyan-400 hover:text-cyan-300 font-semibold transition-colors">
              Create free account →
            </Link>
          </p>
        </div>

        <div className="flex justify-center gap-6 mt-5 text-slate-600 text-xs flex-wrap">
          <span>🔐 JWT Protected</span>
          <span>⚡ Fast Analysis</span>
          <span>📊 Visual Reports</span>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
