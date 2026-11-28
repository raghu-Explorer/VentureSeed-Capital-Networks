import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  Calendar,
  Users,
  Clock,
  ShieldCheck,
  Share2,
  Bookmark,
  Sparkles,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  Tag,
  ChevronRight,
  TrendingUp,
  Layers,
} from 'lucide-react';
import { campaignService } from '../services/campaign.service';
import { contributionService } from '../services/contribution.service';
import { ProgressBar } from '../components/common/ProgressBar';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { EmptyState } from '../components/common/EmptyState';
import { ContributionModal } from '../components/campaign/ContributionModal';
import { formatINR, calculatePercentage } from '../utils/currency';
import { formatDate, getDaysRemaining } from '../utils/date';
import { useNotification } from '../hooks/useNotification';
import { useAuth } from '../hooks/useAuth';

export const CampaignDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { notifySuccess, notifyInfo } = useNotification();
  const { isAuthenticated } = useAuth();

  const [campaign, setCampaign] = useState(null);
  const [contributions, setContributions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [activeTab, setActiveTab] = useState('about'); // 'about', 'updates', 'contributions'

  const loadData = async () => {
    setLoading(true);
    try {
      const data = await campaignService.getCampaignById(id);
      setCampaign(data);

      const recentConts = await contributionService.getContributions({ campaignId: id });
      setContributions(recentConts);
    } catch (err) {
      console.error('Error fetching campaign details', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [id]);

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    notifySuccess('Campaign link copied to clipboard!');
  };

  const handleBookmarkToggle = () => {
    setIsBookmarked(!isBookmarked);
    notifyInfo(isBookmarked ? 'Campaign removed from bookmarks.' : 'Campaign saved to your bookmarks.');
  };

  const handleContributionSuccess = (newContribution) => {
    // Refresh data to reflect new totals and contribution in list
    setContributions((prev) => [newContribution, ...prev]);
    setCampaign((prev) => ({
      ...prev,
      raisedAmount: (prev.raisedAmount || 0) + Number(newContribution.amount),
      backerCount: (prev.backerCount || 0) + 1,
    }));
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16">
        <LoadingSpinner label="Loading campaign telemetry..." />
      </div>
    );
  }

  if (!campaign) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <EmptyState
          title="Campaign Not Found"
          description="The campaign you are searching for does not exist or has been removed."
          actionLabel="Browse Marketplace"
          onAction={() => navigate('/explore')}
        />
      </div>
    );
  }

  const percent = calculatePercentage(campaign.raisedAmount, campaign.fundingGoal);
  const { text: daysText, isExpired } = getDaysRemaining(campaign.endDate);

  return (
    <div className="pb-20">
      {/* Top Breadcrumb & Actions Bar */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
          <Link
            to="/explore"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-800 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Campaigns
          </Link>

          <div className="flex items-center gap-2">
            <Button
              variant="secondary"
              size="sm"
              icon={Bookmark}
              onClick={handleBookmarkToggle}
              className={isBookmarked ? 'text-teal-600 border-teal-300 bg-teal-50/50' : ''}
            >
              {isBookmarked ? 'Saved' : 'Save'}
            </Button>
            <Button variant="secondary" size="sm" icon={Share2} onClick={handleShare}>
              Share
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {/* Campaign Header Title Area */}
        <div className="max-w-3xl mb-8 space-y-3">
          <div className="flex items-center gap-2">
            <Badge variant="teal">{campaign.category}</Badge>
            <Badge variant={campaign.status}>{campaign.status}</Badge>
            {campaign.featured && (
              <span className="text-[11px] font-bold text-amber-600 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-full">
                ★ Platform Choice
              </span>
            )}
          </div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
            {campaign.title}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {campaign.description}
          </p>
        </div>

        {/* 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Media, Tabs, Story, Updates, Recent Contributions */}
          <div className="lg:col-span-8 space-y-8">
            {/* Main Media Preview */}
            <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden shadow-card border border-slate-200 bg-slate-950">
              <img
                src={campaign.imageUrl}
                alt={campaign.title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Content Tabs Navigation */}
            <div className="border-b border-slate-200 flex items-center gap-6 text-sm font-semibold">
              <button
                onClick={() => setActiveTab('about')}
                className={`pb-3 border-b-2 transition-all ${
                  activeTab === 'about'
                    ? 'border-teal-600 text-teal-700'
                    : 'border-transparent text-slate-500 hover:text-slate-800'
                }`}
              >
                Project Overview
              </button>
              <button
                onClick={() => setActiveTab('updates')}
                className={`pb-3 border-b-2 transition-all flex items-center gap-1.5 ${
                  activeTab === 'updates'
                    ? 'border-teal-600 text-teal-700'
                    : 'border-transparent text-slate-500 hover:text-slate-800'
                }`}
              >
                Milestones & Updates
                <span className="text-[10px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded-full">
                  {campaign.updates?.length || 0}
                </span>
              </button>
              <button
                onClick={() => setActiveTab('contributions')}
                className={`pb-3 border-b-2 transition-all flex items-center gap-1.5 ${
                  activeTab === 'contributions'
                    ? 'border-teal-600 text-teal-700'
                    : 'border-transparent text-slate-500 hover:text-slate-800'
                }`}
              >
                Community Backers
                <span className="text-[10px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded-full">
                  {contributions.length}
                </span>
              </button>
            </div>

            {/* TAB 1: About */}
            {activeTab === 'about' && (
              <div className="space-y-8 animate-in fade-in duration-200">
                {/* Detailed Narrative */}
                <div className="prose prose-slate max-w-none text-sm leading-relaxed text-slate-700 space-y-4">
                  <h3 className="text-lg font-bold text-slate-900">Why this matters</h3>
                  <p>
                    {campaign.description} India is currently witnessing an unprecedented inflection point in deeptech and domestic manufacturing. Our team is committed to delivering world-class execution with hyper-localized engineering suited for regional conditions.
                  </p>
                  <p>
                    By supporting this campaign, you empower our core engineering and validation sprints. Capital raised directly supports prototype tooling, component procurement, and regulatory sandbox certifications.
                  </p>

                  <h3 className="text-lg font-bold text-slate-900 pt-3">Milestone-based Allocation</h3>
                  <ul className="list-disc pl-5 space-y-1.5 text-slate-600">
                    <li><strong>40% R&D & Validation:</strong> Edge compute firmware, acoustic models, and sensor integration.</li>
                    <li><strong>35% Prototype Tooling:</strong> Pilot batch manufacturing and field testing units.</li>
                    <li><strong>15% Compliance:</strong> RBI Sandbox and BIS safety conformity assessments.</li>
                    <li><strong>10% Contingency Reserve:</strong> Supply chain buffer and operational logistics.</li>
                  </ul>
                </div>

                {/* Campaign Tags */}
                {campaign.tags && (
                  <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center gap-2">
                    <span className="text-xs font-semibold text-slate-400 flex items-center gap-1">
                      <Tag className="w-3.5 h-3.5" /> Tags:
                    </span>
                    {campaign.tags.map((t) => (
                      <span
                        key={t}
                        className="text-xs bg-slate-100 hover:bg-slate-200 text-slate-700 px-2.5 py-1 rounded-lg font-medium transition-colors"
                      >
                        #{t}
                      </span>
                    ))}
                  </div>
                )}

                {/* Creator Profile Box */}
                <Card className="p-6 bg-slate-50/70 border border-slate-200">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <img
                        src={campaign.creatorAvatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80'}
                        alt={campaign.creatorName}
                        className="w-14 h-14 rounded-2xl object-cover border-2 border-white shadow-sm"
                      />
                      <div>
                        <div className="flex items-center gap-1.5">
                          <h4 className="text-base font-bold text-slate-900">{campaign.creatorName}</h4>
                          <ShieldCheck className="w-4 h-4 text-teal-600" title="Verified Creator" />
                        </div>
                        <p className="text-xs text-slate-500 mt-0.5">{campaign.creatorBio || 'Verified Campaign Founder'}</p>
                      </div>
                    </div>
                    <Button variant="secondary" size="sm" onClick={() => notifyInfo(`Contacting ${campaign.creatorName}...`)}>
                      Contact Founder
                    </Button>
                  </div>
                </Card>
              </div>
            )}

            {/* TAB 2: Updates */}
            {activeTab === 'updates' && (
              <div className="space-y-6 animate-in fade-in duration-200">
                {campaign.updates && campaign.updates.length > 0 ? (
                  campaign.updates.map((update, idx) => (
                    <Card key={update.id || idx} className="p-5 sm:p-6 border border-slate-200">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-bold uppercase tracking-wider text-teal-600">
                          Update #{campaign.updates.length - idx}
                        </span>
                        <span className="text-xs text-slate-400">{formatDate(update.date)}</span>
                      </div>
                      <h4 className="text-base font-bold text-slate-900 mb-2">{update.title}</h4>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{update.content}</p>
                    </Card>
                  ))
                ) : (
                  <EmptyState
                    icon={Clock}
                    title="No updates yet"
                    description="The creator hasn't published any milestones yet. Check back soon for progress notes."
                  />
                )}
              </div>
            )}

            {/* TAB 3: Contributions */}
            {activeTab === 'contributions' && (
              <div className="space-y-4 animate-in fade-in duration-200">
                {contributions.length === 0 ? (
                  <EmptyState
                    icon={Users}
                    title="Be the First Backer!"
                    description="No contributions recorded yet. Step forward and help this campaign reach its goal."
                    actionLabel="Back Now"
                    onAction={() => setIsModalOpen(true)}
                  />
                ) : (
                  <div className="bg-white rounded-2xl border border-slate-200 divide-y divide-slate-100 overflow-hidden">
                    {contributions.map((cnt) => (
                      <div key={cnt.id} className="p-4 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-teal-50 text-teal-700 flex items-center justify-center font-bold text-xs border border-teal-100">
                            {cnt.backerName?.charAt(0) || 'B'}
                          </div>
                          <div>
                            <p className="text-xs font-bold text-slate-900">{cnt.backerName}</p>
                            <p className="text-[11px] text-slate-400">
                              {formatDate(cnt.createdAt)} • {cnt.rewardTier || 'Community Backer'}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <span className="text-sm font-extrabold text-slate-900">{formatINR(cnt.amount)}</span>
                          <p className="text-[10px] text-teal-600 font-medium">Verified Backing</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right Sticky Sidebar: Funding Card & Tiers */}
          <div className="lg:col-span-4 sticky top-24 space-y-6">
            <Card className="p-6 border border-slate-200/90 shadow-card">
              {/* Funding Numbers */}
              <div className="space-y-1">
                <span className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
                  {formatINR(campaign.raisedAmount)}
                </span>
                <p className="text-xs text-slate-500 font-medium">
                  pledged of <strong className="text-slate-800">{formatINR(campaign.fundingGoal)}</strong> goal
                </p>
              </div>

              {/* Progress Bar */}
              <div className="mt-4">
                <ProgressBar percentage={percent} size="md" />
                <div className="flex items-center justify-between mt-2 text-xs font-semibold text-slate-600">
                  <span className="text-teal-700 font-bold">{percent}% funded</span>
                  <span className="text-slate-400">Milestone Phase 1</span>
                </div>
              </div>

              {/* KPI Badges: Backers + Days left */}
              <div className="grid grid-cols-2 gap-3 mt-6 pt-5 border-t border-slate-100">
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-1">
                    <Users className="w-3.5 h-3.5 text-slate-500" />
                    <span>Backers</span>
                  </div>
                  <span className="text-lg font-bold text-slate-900">{campaign.backerCount || 0}</span>
                </div>

                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-1">
                    <Clock className="w-3.5 h-3.5 text-slate-500" />
                    <span>Time Left</span>
                  </div>
                  <span className={`text-lg font-bold ${isExpired ? 'text-rose-600' : 'text-slate-900'}`}>
                    {daysText}
                  </span>
                </div>
              </div>

              {/* Back Campaign Main Action Button */}
              <div className="mt-6 space-y-3">
                <Button
                  variant="teal"
                  size="lg"
                  className="w-full text-base shadow-lg shadow-teal-600/20"
                  onClick={() => setIsModalOpen(true)}
                  disabled={isExpired || campaign.status === 'PAUSED' || campaign.status === 'CLOSED'}
                >
                  {isExpired
                    ? 'Campaign Ended'
                    : campaign.status === 'PAUSED'
                    ? 'Campaign Paused'
                    : 'Back this Campaign'}
                </Button>

                <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-500 text-center">
                  <ShieldCheck className="w-4 h-4 text-teal-600" />
                  <span>Simulated UPI & Card Backing • Zero real charge</span>
                </div>
              </div>
            </Card>

            {/* Backing Reward Tiers */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 px-1">
                Select a Backing Tier
              </h4>

              {[
                {
                  tier: 'Community Supporter',
                  amount: 1000,
                  desc: 'Receive digital founder update briefs and your name in our founding backer credits.',
                },
                {
                  tier: 'Early Adopter Kit',
                  amount: 2500,
                  desc: 'Includes priority invitation to early private beta software and prototype demo sessions.',
                },
                {
                  tier: 'Angel Circle Partner',
                  amount: 10000,
                  desc: 'Direct quarterly AMA call with the founder, exclusive technical documentation, and product preview.',
                },
              ].map((tierItem) => (
                <Card
                  key={tierItem.amount}
                  className="p-4 border border-slate-200 hover:border-teal-400 transition-all cursor-pointer group"
                  onClick={() => setIsModalOpen(true)}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-bold text-slate-900">{tierItem.tier}</span>
                    <span className="text-xs font-extrabold text-teal-700 bg-teal-50 px-2 py-0.5 rounded-md border border-teal-200">
                      {formatINR(tierItem.amount)}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 leading-relaxed mb-3">
                    {tierItem.desc}
                  </p>
                  <Button variant="secondary" size="sm" className="w-full text-xs">
                    Pledge {formatINR(tierItem.amount)}
                  </Button>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Contribution Dialog */}
      <ContributionModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        campaign={campaign}
        onContributionSuccess={handleContributionSuccess}
      />
    </div>
  );
};
