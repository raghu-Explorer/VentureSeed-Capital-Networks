import React from 'react';
import { Link } from 'react-router-dom';
import { Sprout, ShieldCheck, Heart, ExternalLink } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-teal-500 flex items-center justify-center text-slate-950 font-bold">
                <Sprout className="w-5 h-5 text-slate-950" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                Venture<span className="text-teal-400">Seed</span>
              </span>
            </Link>
            <p className="text-xs text-slate-400 max-w-sm leading-relaxed">
              Empowering next-generation Indian startups, breakthrough deep-tech innovators, and green energy pioneers with transparent, community-driven digital capital campaigns.
            </p>
            <div className="flex items-center gap-2 pt-2 text-xs text-teal-400">
              <ShieldCheck className="w-4 h-4" />
              <span>Simulated Sandbox Environment • Built for India (INR ₹)</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-semibold text-white uppercase tracking-wider mb-4">
              Explore
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>
                <Link to="/explore?category=Fintech" className="hover:text-teal-400 transition-colors">
                  Fintech & Payments
                </Link>
              </li>
              <li>
                <Link to="/explore?category=Clean+Energy" className="hover:text-teal-400 transition-colors">
                  Clean Energy & Storage
                </Link>
              </li>
              <li>
                <Link to="/explore?category=AgriTech" className="hover:text-teal-400 transition-colors">
                  AgriTech & Rural IoT
                </Link>
              </li>
              <li>
                <Link to="/explore?category=Healthtech" className="hover:text-teal-400 transition-colors">
                  Health & Bionics
                </Link>
              </li>
              <li>
                <Link to="/explore" className="hover:text-teal-400 transition-colors">
                  All Active Campaigns
                </Link>
              </li>
            </ul>
          </div>

          {/* Platform */}
          <div>
            <h4 className="text-xs font-semibold text-white uppercase tracking-wider mb-4">
              Platform
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>
                <Link to="/register" className="hover:text-teal-400 transition-colors">
                  Apply as Creator
                </Link>
              </li>
              <li>
                <Link to="/register" className="hover:text-teal-400 transition-colors">
                  Become a Backer
                </Link>
              </li>
              <li>
                <Link to="/#how-it-works" className="hover:text-teal-400 transition-colors">
                  How Crowdfunding Works
                </Link>
              </li>
              <li>
                <Link to="/dashboard/creator" className="hover:text-teal-400 transition-colors">
                  Creator Analytics
                </Link>
              </li>
              <li>
                <Link to="/contributions/history" className="hover:text-teal-400 transition-colors">
                  Backer Portfolio
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal & Disclaimers */}
          <div>
            <h4 className="text-xs font-semibold text-white uppercase tracking-wider mb-4">
              Compliance & Legal
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>
                <span className="hover:text-teal-400 cursor-pointer">Terms of Service</span>
              </li>
              <li>
                <span className="hover:text-teal-400 cursor-pointer">Privacy Policy</span>
              </li>
              <li>
                <span className="hover:text-teal-400 cursor-pointer">Risk Disclosure Statement</span>
              </li>
              <li>
                <span className="hover:text-teal-400 cursor-pointer">Cookie Settings</span>
              </li>
              <li>
                <span className="hover:text-teal-400 cursor-pointer">Security Safeguards</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright and disclaimer */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} VentureSeed Technologies India. All rights reserved.</p>
          <p className="text-[11px] max-w-xl text-center md:text-right text-slate-400">
            DISCLAIMER: VentureSeed frontend prototype operates in demo simulation mode with mock transaction telemetry. No real bank debits occur.
          </p>
        </div>
      </div>
    </footer>
  );
};
