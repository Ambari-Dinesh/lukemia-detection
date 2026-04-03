import React, { useState } from 'react';
import { Link, useNavigate, Navigate } from 'react-router-dom';
import { register as registerService } from '../services/authService';
import { useAuth } from '../context/AuthContext';
import ErrorAlert from '../components/ErrorAlert';

const RegisterPage = () => {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState('');
  const { login, isAuthenticated } = useAuth();
  if (isAuthenticated) return <Navigate to="/analyze" replace />;
  const navigate = useNavigate();

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.email.trim()) e.email = 'Email is required';
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Enter a valid email';
    if (!form.password) e.password = 'Password is required';
    else if (form.password.length < 6) e.password = 'Min. 6 characters';
    if (form.password !== form.confirmPassword) e.confirmPassword = 'Passwords do not match';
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
      const data = await registerService(form.name, form.email, form.password);
      login(data.token, data.user);
      navigate('/analyze');
    } catch (err) {
      setServerError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const fields = [
    { name: 'name',            label: 'Full Name',        type: 'text',     placeholder: 'Dr. Jane Smith',          auto: 'name' },
    { name: 'email',           label: 'Email Address',    type: 'email',    placeholder: 'you@hospital.com',        auto: 'email' },
    { name: 'password',        label: 'Password',         type: 'password', placeholder: 'Min. 6 characters',       auto: 'new-password' },
    { name: 'confirmPassword', label: 'Confirm Password', type: 'password', placeholder: 'Repeat password',         auto: 'new-password' },
  ];

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center px-4 py-16">
      {/* Ambient glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden -z-10">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96
                        bg-cyan-500/8 rounded-full blur-3xl animate-pulse" />
      </div>

      <div className="w-full max-w-md animate-slide-up">
        {/* Glass card */}
        <div className="card-glow p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="relative inline-block mb-5">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500 to-teal-500 flex items-center
                              justify-center shadow-lg shadow-cyan-500/40 animate-float">
                <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <span className="absolute -top-1 -right-1 badge-ai text-[9px] py-0.5 px-1.5">NEW</span>
            </div>
            <h1 className="text-3xl font-heading font-bold text-white mb-1">Create Account</h1>
            <p className="text-slate-500 text-sm">Join <span className="gradient-text font-semibold">HemaView AI</span> — free forever</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            {fields.map((f) => (
              <div key={f.name}>
                <label className="label" htmlFor={f.name}>{f.label}</label>
                <input
                  id={f.name}
                  name={f.name}
                  type={f.type}
                  autoComplete={f.auto}
                  value={form[f.name]}
                  onChange={handleChange}
                  placeholder={f.placeholder}
                  className={`input-field ${errors[f.name] ? 'border-red-500/50' : ''}`}
                />
                {errors[f.name] && (
                  <p className="text-red-400 text-xs mt-1 flex items-center gap-1">
                    <span>⚠</span> {errors[f.name]}
                  </p>
                )}
              </div>
            ))}

            {serverError && <ErrorAlert message={serverError} />}

            <button type="submit" disabled={loading} className="btn-primary w-full mt-2 py-3.5 text-base">
              <span className="relative z-10 flex items-center justify-center gap-2">
                {loading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Creating Account…
                  </>
                ) : '✨ Create Account'}
              </span>
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 my-5">
            <div className="flex-1 divider-glow" />
            <span className="text-slate-600 text-xs">or</span>
            <div className="flex-1 divider-glow" />
          </div>

          <p className="text-center text-slate-500 text-sm">
            Already have an account?{' '}
            <Link to="/login" className="text-cyan-400 hover:text-cyan-300 font-semibold transition-colors">
              Sign in →
            </Link>
          </p>
        </div>

        {/* Trust badges below card */}
        <div className="flex justify-center gap-6 mt-5 text-slate-600 text-xs flex-wrap">
          <span>🔐 JWT Secured</span>
          <span>🔒 Password Hashed</span>
          <span>☁️ Cloudinary Storage</span>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
