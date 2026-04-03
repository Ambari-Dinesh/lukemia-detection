import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => { setMenuOpen(false); }, [location.pathname]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navLink = (to, label) => (
    <Link
      to={to}
      className={`relative text-sm font-medium transition-all duration-200 group ${
        location.pathname === to ? 'text-cyan-400' : 'text-slate-400 hover:text-white'
      }`}
    >
      {label}
      <span
        className={`absolute -bottom-0.5 left-0 h-0.5 rounded-full bg-gradient-to-r from-cyan-400 to-teal-400 transition-all duration-300 ${
          location.pathname === to ? 'w-full' : 'w-0 group-hover:w-full'
        }`}
      />
    </Link>
  );

  return (
    <nav
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-navy-900/95 backdrop-blur-xl border-b border-cyan-500/10 shadow-[0_4px_30px_rgba(6,182,212,0.08)]'
          : 'bg-navy-900/70 backdrop-blur-md border-b border-white/5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* ── Logo + Brand ── */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative">
              <img
                src="/logo.png"
                alt="HemaView AI Logo"
                className="w-9 h-9 rounded-xl object-cover shadow-lg shadow-cyan-500/30
                           group-hover:shadow-cyan-500/50 transition-all duration-300
                           group-hover:scale-110"
              />

            </div>
            <div className="leading-none">
              <p className="font-heading font-bold text-lg leading-none">
                <span className="text-white">Hema</span>
                <span className="text-white">View</span>
              </p>
              <p className="text-[10px] text-slate-500 leading-none mt-0.5 tracking-widest uppercase">AI Diagnostics</p>
            </div>
          </Link>

          {/* ── Desktop Links ── */}
          <div className="hidden md:flex items-center gap-8">
            {navLink('/', 'Home')}
            {isAuthenticated && navLink('/analyze', 'Analyze')}
            {isAuthenticated && navLink('/history', 'History')}
          </div>

          {/* ── Desktop Auth ── */}
          <div className="hidden md:flex items-center gap-4">
            {isAuthenticated ? (
              <>
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/5 border border-white/8">
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-cyan-500 to-teal-500 flex items-center justify-center text-xs font-bold text-white">
                    {user?.name?.charAt(0).toUpperCase()}
                  </div>
                  <span className="text-slate-300 text-sm font-medium">{user?.name}</span>
                </div>
                <button
                  onClick={handleLogout}
                  className="px-4 py-2 text-sm font-medium text-red-400 border border-red-500/25
                             rounded-xl hover:bg-red-500/10 hover:border-red-400/50 transition-all duration-200"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-slate-400 hover:text-white text-sm font-medium transition-colors">
                  Sign In
                </Link>
                <Link to="/register" className="btn-primary text-sm py-2 px-5">
                  Get Started
                </Link>
              </>
            )}
          </div>

          {/* ── Mobile Hamburger ── */}
          <button
            className="md:hidden p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/5
                       border border-transparent hover:border-white/10 transition-all duration-200"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation menu"
          >
            <div className="w-5 h-4 flex flex-col justify-between">
              <span className={`h-0.5 bg-current rounded-full transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-[7px]' : ''}`} />
              <span className={`h-0.5 bg-current rounded-full transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
              <span className={`h-0.5 bg-current rounded-full transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-[9px]' : ''}`} />
            </div>
          </button>
        </div>

        {/* ── Mobile Menu ── */}
        {menuOpen && (
          <div className="md:hidden border-t border-white/5 py-4 space-y-2 animate-fade-in">
            <Link to="/" className="block px-3 py-2.5 text-slate-300 hover:text-cyan-400 hover:bg-white/5 rounded-xl transition-all text-sm">
              Home
            </Link>
            {isAuthenticated && (
              <>
                <Link to="/analyze" className="block px-3 py-2.5 text-slate-300 hover:text-cyan-400 hover:bg-white/5 rounded-xl transition-all text-sm">
                  🔬 Analyze
                </Link>
                <Link to="/history" className="block px-3 py-2.5 text-slate-300 hover:text-cyan-400 hover:bg-white/5 rounded-xl transition-all text-sm">
                  📋 History
                </Link>
                <div className="divider-glow my-2" />
                <div className="px-3 py-2 flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-gradient-to-br from-cyan-500 to-teal-500 flex items-center justify-center text-sm font-bold text-white">
                    {user?.name?.charAt(0).toUpperCase()}
                  </div>
                  <span className="text-slate-400 text-sm">{user?.name}</span>
                </div>
                <button
                  onClick={handleLogout}
                  className="w-full text-left px-3 py-2.5 text-red-400 hover:bg-red-500/10 rounded-xl transition-all text-sm"
                >
                  Sign Out
                </button>
              </>
            )}
            {!isAuthenticated && (
              <>
                <Link to="/login" className="block px-3 py-2.5 text-slate-300 hover:text-white hover:bg-white/5 rounded-xl transition-all text-sm">
                  Sign In
                </Link>
                <Link to="/register" className="block px-3 py-2.5 text-cyan-400 hover:bg-cyan-500/10 rounded-xl transition-all text-sm font-medium">
                  Get Started Free →
                </Link>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
