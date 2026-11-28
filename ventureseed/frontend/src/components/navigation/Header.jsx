import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  Sprout,
  Menu,
  X,
  User,
  LogOut,
  PlusCircle,
  Compass,
  LayoutDashboard,
  History,
  ChevronDown,
  Sparkles,
} from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { Button } from '../common/Button';
import { Badge } from '../common/Badge';

export const Header = () => {
  const { user, isAuthenticated, logout, switchDemoRole, isCreator, isBacker } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [demoDropdownOpen, setDemoDropdownOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    setUserDropdownOpen(false);
    navigate('/');
  };

  const handleRoleSwitch = (role) => {
    switchDemoRole(role);
    setDemoDropdownOpen(false);
    if (role === 'creator') {
      navigate('/dashboard/creator');
    } else {
      navigate('/dashboard/backer');
    }
  };

  const isActive = (path) => location.pathname === path;

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      {/* Top Demo Banner */}
      <div className="bg-slate-900 text-slate-300 text-[11px] py-1.5 px-4 text-center flex items-center justify-center gap-2">
        <span className="inline-block w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
        <span className="font-medium text-slate-200">Demo Mode Active:</span>
        <span className="hidden sm:inline text-slate-400">
          Standalone frontend using local in-memory & localStorage data. No real funds collected.
        </span>
        <div className="relative inline-block ml-1">
          <button
            onClick={() => setDemoDropdownOpen(!demoDropdownOpen)}
            className="text-teal-400 font-semibold underline hover:text-teal-300 flex items-center gap-0.5"
          >
            Switch Role <ChevronDown className="w-3 h-3" />
          </button>
          {demoDropdownOpen && (
            <div className="absolute right-0 mt-1 w-48 rounded-xl bg-slate-800 text-white shadow-xl border border-slate-700 p-1 z-50 text-left">
              <button
                onClick={() => handleRoleSwitch('creator')}
                className="w-full text-left px-3 py-1.5 text-xs rounded-lg hover:bg-slate-700 text-slate-200"
              >
                Log in as <span className="text-teal-300 font-semibold">Creator</span> (Arjun)
              </button>
              <button
                onClick={() => handleRoleSwitch('backer')}
                className="w-full text-left px-3 py-1.5 text-xs rounded-lg hover:bg-slate-700 text-slate-200"
              >
                Log in as <span className="text-teal-300 font-semibold">Backer</span> (Priya)
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-slate-900 to-teal-700 flex items-center justify-center text-white shadow-md shadow-slate-900/10 group-hover:scale-105 transition-transform">
              <Sprout className="w-5 h-5 text-teal-300" />
            </div>
            <div>
              <span className="text-lg font-black tracking-tight text-slate-900 font-sans">
                Venture<span className="text-teal-600">Seed</span>
              </span>
              <span className="hidden sm:block text-[9px] uppercase tracking-widest font-semibold text-slate-400 -mt-1">
                Digital Capital
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-6">
            <Link
              to="/explore"
              className={`text-sm font-medium transition-colors ${
                isActive('/explore') ? 'text-teal-600 font-semibold' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Explore Campaigns
            </Link>
            <Link
              to="/#how-it-works"
              className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
            >
              How It Works
            </Link>

            {isAuthenticated && (
              <>
                {isCreator ? (
                  <>
                    <Link
                      to="/dashboard/creator"
                      className={`text-sm font-medium transition-colors ${
                        location.pathname.startsWith('/dashboard/creator')
                          ? 'text-teal-600 font-semibold'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      Creator Studio
                    </Link>
                    <Link
                      to="/campaigns/manage"
                      className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
                    >
                      Manage
                    </Link>
                  </>
                ) : (
                  <>
                    <Link
                      to="/dashboard/backer"
                      className={`text-sm font-medium transition-colors ${
                        location.pathname.startsWith('/dashboard/backer')
                          ? 'text-teal-600 font-semibold'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      Portfolio
                    </Link>
                    <Link
                      to="/contributions/history"
                      className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
                    >
                      History
                    </Link>
                  </>
                )}
              </>
            )}
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden md:flex items-center gap-3">
            {isAuthenticated ? (
              <div className="flex items-center gap-3">
                {isCreator && (
                  <Button
                    variant="teal"
                    size="sm"
                    icon={PlusCircle}
                    onClick={() => navigate('/campaigns/create')}
                  >
                    Start Campaign
                  </Button>
                )}

                {/* User Dropdown */}
                <div className="relative">
                  <button
                    onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                    className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-full border border-slate-200 hover:border-slate-300 hover:bg-slate-50 transition-all"
                  >
                    <img
                      src={user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80'}
                      alt={user?.name}
                      className="w-7 h-7 rounded-full object-cover border border-slate-200"
                    />
                    <div className="text-left text-xs">
                      <div className="font-semibold text-slate-800 leading-tight">{user?.name}</div>
                      <div className="text-[10px] text-teal-600 font-medium">{user?.role}</div>
                    </div>
                    <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                  </button>

                  {userDropdownOpen && (
                    <div className="absolute right-0 mt-2 w-56 rounded-2xl bg-white shadow-xl border border-slate-100 py-1.5 z-50 animate-in fade-in zoom-in-95">
                      <div className="px-4 py-2 border-b border-slate-100">
                        <p className="text-xs font-semibold text-slate-900">{user?.name}</p>
                        <p className="text-[11px] text-slate-500 truncate">{user?.email}</p>
                      </div>

                      <Link
                        to="/profile"
                        onClick={() => setUserDropdownOpen(false)}
                        className="flex items-center gap-2 px-4 py-2 text-xs text-slate-700 hover:bg-slate-50"
                      >
                        <User className="w-3.5 h-3.5 text-slate-400" />
                        My Profile
                      </Link>

                      <Link
                        to={isCreator ? '/dashboard/creator' : '/dashboard/backer'}
                        onClick={() => setUserDropdownOpen(false)}
                        className="flex items-center gap-2 px-4 py-2 text-xs text-slate-700 hover:bg-slate-50"
                      >
                        <LayoutDashboard className="w-3.5 h-3.5 text-slate-400" />
                        Dashboard
                      </Link>

                      <div className="border-t border-slate-100 my-1" />

                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-2 px-4 py-2 text-xs text-rose-600 hover:bg-rose-50"
                      >
                        <LogOut className="w-3.5 h-3.5 text-rose-500" />
                        Log out
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-2.5">
                <Button variant="ghost" size="sm" onClick={() => navigate('/login')}>
                  Sign In
                </Button>
                <Button variant="primary" size="sm" onClick={() => navigate('/register')}>
                  Get Started
                </Button>
              </div>
            )}
          </div>

          {/* Mobile hamburger */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-slate-600 hover:bg-slate-100"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-100 bg-white px-4 pt-3 pb-6 space-y-3">
          <Link
            to="/explore"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2 text-sm font-medium text-slate-700"
          >
            Explore Campaigns
          </Link>
          {isAuthenticated ? (
            <>
              {isCreator ? (
                <>
                  <Link
                    to="/dashboard/creator"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-2 text-sm font-medium text-slate-700"
                  >
                    Creator Studio
                  </Link>
                  <Link
                    to="/campaigns/manage"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-2 text-sm font-medium text-slate-700"
                  >
                    Manage Campaigns
                  </Link>
                  <Link
                    to="/campaigns/create"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-2 text-sm font-medium text-teal-600 font-semibold"
                  >
                    + Create Campaign
                  </Link>
                </>
              ) : (
                <>
                  <Link
                    to="/dashboard/backer"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-2 text-sm font-medium text-slate-700"
                  >
                    Backer Dashboard
                  </Link>
                  <Link
                    to="/contributions/history"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-2 text-sm font-medium text-slate-700"
                  >
                    Contribution History
                  </Link>
                </>
              )}
              <Link
                to="/profile"
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2 text-sm font-medium text-slate-700"
              >
                Profile Settings
              </Link>
              <div className="pt-2 border-t border-slate-100">
                <Button variant="danger" size="sm" className="w-full" onClick={handleLogout}>
                  Log Out
                </Button>
              </div>
            </>
          ) : (
            <div className="pt-2 flex flex-col gap-2">
              <Button variant="secondary" size="sm" className="w-full" onClick={() => { setMobileMenuOpen(false); navigate('/login'); }}>
                Sign In
              </Button>
              <Button variant="primary" size="sm" className="w-full" onClick={() => { setMobileMenuOpen(false); navigate('/register'); }}>
                Create Account
              </Button>
            </div>
          )}
        </div>
      )}
    </header>
  );
};
