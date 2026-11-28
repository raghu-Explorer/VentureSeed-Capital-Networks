import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  TrendingUp,
  ShieldCheck,
  Zap,
  Users,
  Compass,
  CheckCircle2,
  Sparkles,
  BarChart3,
  Award,
  ChevronRight,
  HelpCircle,
} from 'lucide-react';
import { Button } from '../components/common/Button';
import { CampaignCard } from '../components/campaign/CampaignCard';
import { campaignService } from '../services/campaign.service';
import { useAuth } from '../hooks/useAuth';
import { LoadingSpinner } from '../components/common/LoadingSpinner';

export const LandingPage = () => {
  const [featuredCampaigns, setFeaturedCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);
  const { switchDemoRole, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const loadFeatured = async () => {
      try {
        const data = await campaignService.getFeaturedCampaigns();
        setFeaturedCampaigns(data);
      } catch (err) {
        console.error('Failed to load featured campaigns', err);
      } finally {
        setLoading(false);
      }
    };
    loadFeatured();
  }, []);

  const handleQuickDemo = (role) => {
    switchDemoRole(role);
    navigate(role === 'creator' ? '/dashboard/creator' : '/dashboard/backer');
  };

  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-20 lg:pt-20 lg:pb-28 bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 text-white">
        {/* Subtle background glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-teal-500/15 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-0 right-10 w-96 h-96 bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          {/* Badge pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-800/80 border border-slate-700/80 text-teal-300 text-xs font-medium mb-8 backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-teal-400" />
            <span>Next-Gen Crowdfunding Platform for India</span>
            <span className="bg-teal-500/20 text-teal-300 text-[10px] px-1.5 py-0.5 rounded font-bold">
              INR ₹
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white max-w-4xl mx-auto leading-[1.15]">
            Fuel the Next Wave of <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 via-teal-300 to-emerald-400">
              Indian Innovation & Capital
            </span>
          </h1>

          {/* Subtitle */}
          <p className="mt-6 text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            VentureSeed connects ambitious hardware innovators, fintech builders, and green pioneers with community backers through transparent, milestone-driven digital capital campaigns.
          </p>

          {/* Hero CTAs */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Button
              variant="teal"
              size="lg"
              icon={Compass}
              onClick={() => navigate('/explore')}
              className="shadow-lg shadow-teal-500/20"
            >
              Explore Campaigns
            </Button>
            <Button
              variant="secondary"
              size="lg"
              icon={ArrowRight}
              onClick={() => navigate('/register')}
              className="bg-slate-800 hover:bg-slate-700 text-white border-slate-700 hover:border-slate-600"
            >
              Start a Campaign
            </Button>
          </div>

          {/* Fast Demo Shortcuts Box */}
          <div className="mt-12 max-w-lg mx-auto p-4 rounded-2xl bg-slate-800/50 border border-slate-700/60 backdrop-blur-md">
            <div className="text-xs text-slate-400 font-medium mb-2.5">
              🚀 Explore immediately with pre-loaded demo personas:
            </div>
            <div className="flex items-center justify-center gap-3">
              <button
                onClick={() => handleQuickDemo('creator')}
                className="px-3.5 py-2 text-xs font-semibold rounded-xl bg-teal-500 text-slate-950 hover:bg-teal-400 transition-all flex items-center gap-1.5 shadow-sm"
              >
                <span>Launch Creator Studio</span>
                <span className="text-[10px] opacity-75 font-normal">(Arjun)</span>
              </button>
              <button
                onClick={() => handleQuickDemo('backer')}
                className="px-3.5 py-2 text-xs font-semibold rounded-xl bg-slate-700 hover:bg-slate-600 text-white transition-all flex items-center gap-1.5 border border-slate-600"
              >
                <span>Open Backer Portfolio</span>
                <span className="text-[10px] text-teal-300 font-normal">(Priya)</span>
              </button>
            </div>
          </div>
        </div>

        {/* Platform Statistics Ribbon */}
        <div className="mt-16 border-t border-slate-800/80 bg-slate-950/60 backdrop-blur-md">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-white">₹14.2 Cr+</p>
                <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold mt-1">
                  Capital Mobilized
                </p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-teal-400">48+</p>
                <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold mt-1">
                  Vetted Startups
                </p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-white">18,500+</p>
                <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold mt-1">
                  Active Backers
                </p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-teal-400">96.8%</p>
                <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold mt-1">
                  Funded Goal Ratio
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Campaigns Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-teal-600 mb-1">
              <TrendingUp className="w-4 h-4" /> Trending Innovations
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              Featured Capital Campaigns
            </h2>
          </div>
          <Link
            to="/explore"
            className="text-sm font-semibold text-teal-700 hover:text-teal-800 inline-flex items-center gap-1"
          >
            Explore all campaigns <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        {loading ? (
          <LoadingSpinner label="Loading featured campaigns..." />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredCampaigns.map((campaign) => (
              <CampaignCard key={campaign.id} campaign={campaign} />
            ))}
          </div>
        )}
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="bg-white py-16 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-wider text-teal-600">
              Clear & Transparent Flow
            </span>
            <h2 className="text-3xl font-bold text-slate-900 tracking-tight mt-1">
              How VentureSeed Works
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Designed to make backing breakthrough ventures as frictionless as a UPI scan, while giving creators the tools to succeed.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Step 1 */}
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 relative group hover:border-teal-300 transition-colors">
              <div className="w-12 h-12 rounded-2xl bg-teal-500/10 text-teal-600 flex items-center justify-center font-bold text-lg mb-5 border border-teal-500/20">
                01
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Create or Discover</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Founders present vetted business models, roadmaps, and capital targets. Backers explore curated deeptech, green energy, and consumer tech startups.
              </p>
            </div>

            {/* Step 2 */}
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 relative group hover:border-teal-300 transition-colors">
              <div className="w-12 h-12 rounded-2xl bg-teal-500/10 text-teal-600 flex items-center justify-center font-bold text-lg mb-5 border border-teal-500/20">
                02
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Pledge with Confidence</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Back projects starting from ₹500 using native UPI or Net Banking. Funds are held in a secure milestone escrow until target goals are reached.
              </p>
            </div>

            {/* Step 3 */}
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 relative group hover:border-teal-300 transition-colors">
              <div className="w-12 h-12 rounded-2xl bg-teal-500/10 text-teal-600 flex items-center justify-center font-bold text-lg mb-5 border border-teal-500/20">
                03
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Track & Grow Together</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Receive regular engineering milestones, early tester kits, and direct founder AMAs as the company scales toward production.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Platform Features Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-subtle">
            <div className="p-2.5 rounded-xl bg-teal-50 text-teal-600 w-fit mb-3">
              <Zap className="w-5 h-5" />
            </div>
            <h4 className="text-sm font-bold text-slate-900 mb-1">Instant UPI Settlement</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              Native UPI QR, PhonePe, and Google Pay support for rapid friction-free micro-backing.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-subtle">
            <div className="p-2.5 rounded-xl bg-blue-50 text-blue-600 w-fit mb-3">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h4 className="text-sm font-bold text-slate-900 mb-1">Milestone Governance</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              Tranche disbursements tied to verifiable R&D and manufacturing deliverables.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-subtle">
            <div className="p-2.5 rounded-xl bg-indigo-50 text-indigo-600 w-fit mb-3">
              <BarChart3 className="w-5 h-5" />
            </div>
            <h4 className="text-sm font-bold text-slate-900 mb-1">Live Capital Analytics</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              Deep analytics for creators tracking backer velocity, cohort conversions, and traffic.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-subtle">
            <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-600 w-fit mb-3">
              <Award className="w-5 h-5" />
            </div>
            <h4 className="text-sm font-bold text-slate-900 mb-1">Verified Innovators</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              Every campaign undergoes identity check and technical evaluation prior to launch.
            </p>
          </div>
        </div>
      </section>

      {/* Call to Action Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-slate-900 p-8 sm:p-12 lg:p-16 text-center text-white relative overflow-hidden shadow-2xl border border-slate-800">
          <div className="absolute top-0 right-0 w-80 h-80 bg-teal-500/20 rounded-full blur-3xl pointer-events-none" />
          <div className="max-w-2xl mx-auto relative z-10 space-y-5">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Ready to fund the future or launch your big vision?
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Join thousands of founders and angel backers building world-class products right here in India.
            </p>
            <div className="pt-3 flex flex-wrap items-center justify-center gap-4">
              <Button
                variant="teal"
                size="lg"
                onClick={() => navigate('/register')}
              >
                Create Free Account
              </Button>
              <Button
                variant="secondary"
                size="lg"
                onClick={() => navigate('/explore')}
                className="bg-slate-800 hover:bg-slate-700 text-white border-slate-700"
              >
                Browse Active Campaigns
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
