import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  PiggyBank,
  Heart,
  TrendingUp,
  History,
  Compass,
  ArrowUpRight,
  ShieldCheck,
  Award,
} from 'lucide-react';
import { StatCard } from '../../components/common/StatCard';
import { Button } from '../../components/common/Button';
import { Card } from '../../components/common/Card';
import { ProgressBar } from '../../components/common/ProgressBar';
import { Badge } from '../../components/common/Badge';
import { MetricChart } from '../../components/dashboard/MetricChart';
import { LoadingSpinner } from '../../components/common/LoadingSpinner';
import { EmptyState } from '../../components/common/EmptyState';
import { contributionService } from '../../services/contribution.service';
import { campaignService } from '../../services/campaign.service';
import { useAuth } from '../../hooks/useAuth';
import { formatINR, calculatePercentage } from '../../utils/currency';
import { formatDate } from '../../utils/date';

// Realistic monthly portfolio breakdown for backer chart
const BACKER_CHART_DATA = [
  { date: 'Jun', amount: 5000 },
  { date: 'Jul', amount: 15000 },
  { date: 'Aug', amount: 20000 },
  { date: 'Sep', amount: 35000 },
  { date: 'Oct', amount: 55000 },
];

export const BackerDashboardPage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [summary, setSummary] = useState(null);
  const [allCampaigns, setAllCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBackerData = async () => {
      setLoading(true);
      try {
        const stats = await contributionService.getBackerSummary(user?.id);
        setSummary(stats);

        const camps = await campaignService.getCampaigns();
        setAllCampaigns(camps);
      } catch (err) {
        console.error('Error fetching backer telemetry', err);
      } finally {
        setLoading(false);
      }
    };
    fetchBackerData();
  }, [user]);

  if (loading) {
    return <LoadingSpinner label="Compiling your backer portfolio..." />;
  }

  // Find campaigns supported by this backer
  const supportedCampaignIds = new Set(
    (summary?.recentContributions || []).map((c) => c.campaignId)
  );
  const supportedCampaignsList = allCampaigns.filter((c) => supportedCampaignIds.has(c.id));

  return (
    <div className="space-y-8 pb-16">
      {/* Welcome Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Backer Portfolio & Impact
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Welcome, <strong className="text-slate-800">{user?.name}</strong>. Track your startup backing and milestone progress.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button
            variant="secondary"
            size="sm"
            icon={History}
            onClick={() => navigate('/contributions/history')}
          >
            Transaction History
          </Button>
          <Button
            variant="teal"
            size="sm"
            icon={Compass}
            onClick={() => navigate('/explore')}
          >
            Discover Startups
          </Button>
        </div>
      </div>

      {/* KPI Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        <StatCard
          title="Total Capital Pledged"
          value={formatINR(summary?.totalContributed || 0)}
          subtitle="allocated to Indian ventures"
          trend="up"
          trendValue="+₹25,000 this month"
          icon={PiggyBank}
          iconBg="bg-teal-50 text-teal-600"
        />

        <StatCard
          title="Startups Supported"
          value={summary?.campaignsSupported || 0}
          subtitle="across 3 industry verticals"
          icon={Heart}
          iconBg="bg-rose-50 text-rose-600"
        />

        <StatCard
          title="Total Contributions"
          value={summary?.totalContributions || 0}
          subtitle="verified simulated transactions"
          icon={Award}
          iconBg="bg-indigo-50 text-indigo-600"
        />
      </div>

      {/* Chart & Portfolio Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8">
          <MetricChart
            title="Portfolio Growth Over Time (INR)"
            subtitle="Cumulative capital invested into early stage innovators"
            data={BACKER_CHART_DATA}
            dataKey="amount"
            xKey="date"
            isCurrency={true}
          />
        </div>

        {/* Backer Impact Summary Box */}
        <div className="lg:col-span-4">
          <Card className="p-6 h-full flex flex-col justify-between border border-slate-200">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-teal-600 mb-2">
                <ShieldCheck className="w-4 h-4" /> Impact & Governance
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-2">
                Angel Milestone Protection
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed space-y-2">
                Your pledges are secured under milestone governance. Startups receive capital in verified tranches tied to technical deliverables.
              </p>

              <div className="mt-6 space-y-3 pt-4 border-t border-slate-100 text-xs">
                <div className="flex justify-between items-center">
                  <span className="text-slate-500">Preferred Sector:</span>
                  <span className="font-bold text-slate-800">Fintech & Clean Energy</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-500">Tier Status:</span>
                  <span className="font-bold text-teal-700 bg-teal-50 px-2 py-0.5 rounded border border-teal-200">
                    Active Patron
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-500">Settlement Currency:</span>
                  <span className="font-bold text-slate-800">Indian Rupee (INR)</span>
                </div>
              </div>
            </div>

            <Button
              variant="secondary"
              size="sm"
              className="w-full mt-6"
              onClick={() => navigate('/explore')}
            >
              Back another venture
            </Button>
          </Card>
        </div>
      </div>

      {/* Backed Campaigns Progress */}
      <Card className="p-5 sm:p-6 border border-slate-200">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-base font-bold text-slate-900">Your Supported Campaigns</h3>
            <p className="text-xs text-slate-500">Live progress toward production goals</p>
          </div>
          <Link
            to="/explore"
            className="text-xs font-semibold text-teal-600 hover:text-teal-700 flex items-center gap-1"
          >
            Explore marketplace <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {supportedCampaignsList.length === 0 ? (
          <EmptyState
            title="No campaigns backed yet"
            description="Explore our curated directory of deep-tech and fintech startups to make your first backing."
            actionLabel="Discover Campaigns"
            onAction={() => navigate('/explore')}
          />
        ) : (
          <div className="space-y-4">
            {supportedCampaignsList.map((camp) => {
              const percent = calculatePercentage(camp.raisedAmount, camp.fundingGoal);
              return (
                <div
                  key={camp.id}
                  className="p-4 rounded-xl border border-slate-100 bg-slate-50/50 hover:bg-slate-50 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={camp.imageUrl}
                      alt={camp.title}
                      className="w-12 h-12 rounded-xl object-cover border border-slate-200 shrink-0"
                    />
                    <div className="min-w-0">
                      <Link
                        to={`/campaigns/${camp.id}`}
                        className="font-bold text-slate-900 hover:text-teal-600 truncate block text-sm"
                      >
                        {camp.title}
                      </Link>
                      <div className="flex items-center gap-2 mt-0.5 text-xs text-slate-400">
                        <span>{camp.category}</span>
                        <span>•</span>
                        <span>By {camp.creatorName}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-6 sm:w-1/3">
                    <div className="flex-1">
                      <ProgressBar percentage={percent} size="sm" />
                      <div className="flex justify-between mt-1 text-[11px] font-semibold">
                        <span className="text-teal-700">{percent}% funded</span>
                        <span className="text-slate-500">{formatINR(camp.raisedAmount, true)}</span>
                      </div>
                    </div>

                    <Link to={`/campaigns/${camp.id}`}>
                      <Button variant="secondary" size="sm">
                        View
                      </Button>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </Card>
    </div>
  );
};
