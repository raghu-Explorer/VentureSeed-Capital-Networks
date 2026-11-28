import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Layers,
  PlusCircle,
  PiggyBank,
  History,
  Compass,
  User,
  LogOut,
  RefreshCw,
  Sparkles,
} from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { Badge } from '../common/Badge';

export const Sidebar = () => {
  const { user, isCreator, isBacker, switchDemoRole, logout } = useAuth();
  const navigate = useNavigate();

  const creatorNavItems = [
    { label: 'Overview', to: '/dashboard/creator', icon: LayoutDashboard },
    { label: 'My Campaigns', to: '/campaigns/manage', icon: Layers },
    { label: 'Create Campaign', to: '/campaigns/create', icon: PlusCircle },
    { label: 'Explore Market', to: '/explore', icon: Compass },
  ];

  const backerNavItems = [
    { label: 'Portfolio Overview', to: '/dashboard/backer', icon: PiggyBank },
    { label: 'Contribution History', to: '/contributions/history', icon: History },
    { label: 'Explore Campaigns', to: '/explore', icon: Compass },
  ];

  const navItems = isCreator ? creatorNavItems : backerNavItems;

  const handleRoleToggle = () => {
    const nextRole = isCreator ? 'backer' : 'creator';
    switchDemoRole(nextRole);
    navigate(nextRole === 'creator' ? '/dashboard/creator' : '/dashboard/backer');
  };

  return (
    <aside className="w-64 bg-slate-900 text-slate-300 min-h-[calc(100vh-4rem)] flex flex-col justify-between p-4 border-r border-slate-800">
      <div className="space-y-6">
        {/* User Card */}
        <div className="p-3.5 rounded-2xl bg-slate-800/80 border border-slate-700/60 flex items-center gap-3">
          <img
            src={user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80'}
            alt={user?.name}
            className="w-10 h-10 rounded-xl object-cover border border-slate-600"
          />
          <div className="min-w-0 flex-1">
            <h4 className="text-xs font-bold text-white truncate">{user?.name}</h4>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-teal-400" />
              <span className="text-[10px] uppercase font-semibold text-teal-300 tracking-wider">
                {user?.role} MODE
              </span>
            </div>
          </div>
        </div>

        {/* Navigation Section */}
        <div className="space-y-1">
          <div className="px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2">
            Navigation
          </div>
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/dashboard/creator' || item.to === '/dashboard/backer'}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-medium transition-all ${
                    isActive
                      ? 'bg-teal-500/15 text-teal-300 font-semibold border border-teal-500/30'
                      : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/60'
                  }`
                }
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </div>

        {/* Account Settings Section */}
        <div className="space-y-1 pt-4 border-t border-slate-800">
          <div className="px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2">
            Account
          </div>
          <NavLink
            to="/profile"
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-medium transition-all ${
                isActive
                  ? 'bg-teal-500/15 text-teal-300 font-semibold border border-teal-500/30'
                  : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/60'
              }`
            }
          >
            <User className="w-4 h-4 shrink-0" />
            <span>Profile & Settings</span>
          </NavLink>
        </div>
      </div>

      {/* Bottom Switcher & Logout */}
      <div className="pt-4 border-t border-slate-800 space-y-2">
        <button
          onClick={handleRoleToggle}
          className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium bg-slate-800 hover:bg-slate-700/80 text-teal-300 border border-slate-700 transition-colors"
        >
          <span className="flex items-center gap-2">
            <RefreshCw className="w-3.5 h-3.5" />
            Switch to {isCreator ? 'Backer' : 'Creator'}
          </span>
          <span className="text-[10px] bg-teal-900/60 text-teal-300 px-1.5 py-0.5 rounded">Demo</span>
        </button>

        <button
          onClick={logout}
          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-rose-400 hover:bg-rose-950/40 hover:text-rose-300 transition-colors"
        >
          <LogOut className="w-4 h-4 shrink-0" />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
};
