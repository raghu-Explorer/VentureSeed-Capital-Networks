import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  TrendingUp,
  DollarSign,
  Users,
  Layers,
  PlusCircle,
  Clock,
  ArrowUpRight,
  Sparkles,
  BarChart2,
} from 'lucide-react';
import { StatCard } from '../../components/common/StatCard';
import { Button } from '../../components/common/Button';
import { Card } from '../../components/common/Card';
import { MetricChart } from '../../components/dashboard/MetricChart';
import { ActivityList } from '../../components/dashboard/ActivityList';
import { ProgressBar } from '../../components/common/ProgressBar';
import { Badge } from '../../components/common/Badge';
import { LoadingSpinner } from '../../components/common/LoadingSpinner';
import { campaignService } from '../../services/campaign.service';
import { contributionService } from '../../services/contribution.service';
import { useAuth } from '../../hooks/useAuth';
import { formatINR, calculatePercentage } from '../../utils/currency';

// Realistic sample chart data for demo
const FUNDING_TREND_DATA = [
  { date: '15 Oct', amount: 320000 },
  { date: '18 Oct', amount: 580000 },
  { date: '21 Oct', amount: 920000 },
  { date: '24 Oct', amount: 1450000 },
  { date: '27 Oct', amount: 1875000 },
  { date: '29 Oct', amount: 2420000 },
];

export const CreatorDashboardPage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [campaigns, setCampaigns] = useState([]);
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCreatorData = async () => {
      setLoading(true);
      try {
        const creatorCampaigns = await campaignService.getCreatorCampaigns(user?.id);
        setCampaigns(creatorCampaigns);

        const allConts = await contributionService.getContributions();
        // Filter contributions matching creator's campaigns
        const campaignIds = new Set(creatorCampaigns.map((c) => c.id));
        const matched = allConts.filter((c) => campaignIds.has(c.campaignId));
        setActivities(matched.length > 0 ? matched : allConts.slice(0, 5));
      } catch (err) {
        console.error('Failed to load creator dashboard telemetry', err);
      } finally {
        setLoading(false);
      }
    };

    fetchCreatorData();
  }, [user]);

  if (loading) {
    return <LoadingSpinner label="Compiling creator financial telemetry..." />;
  }

  // Calculate totals
  const totalRaised = campaigns.reduce((sum, c) => sum + (c.raisedAmount || 0), 0);
  const totalGoal = campaigns.reduce((sum, c) => sum + (c.fundingGoal || 0), 0);
  const totalBackers = campaigns.reduce((sum, c) => sum + (c.backerCount || 0), 0);
  const activeCount = campaigns.filter((c) => c.status === 'ACTIVE').length;

  return (
    <div className="space-y-8">
      {/* Top Welcome & Actions Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Creator Studio & Capital Analytics
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Welcome back, <strong className="text-slate-800">{user?.name}</strong>. Here is the real-time telemetry across your capital campaigns.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => navigate('/campaigns/manage')}
          >
            Manage Campaigns
          </Button>
          <Button
            variant="teal"
            size="sm"
            icon={PlusCircle}
            onClick={() => navigate('/campaigns/create')}
          >
            New Campaign
          </Button>
        </div>
      </div>

      {/* KPI Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <StatCard
          title="Total Capital Raised"
          value={formatINR(totalRaised, true)}
          subtitle="across all campaigns"
          trend="up"
          trendValue="+24.8%"
          icon={TrendingUp}
          iconBg="bg-teal-50 text-teal-600"
        />

        <StatCard
          title="Total Backers"
          value={totalBackers}
          subtitle="verified supporters"
          trend="up"
          trendValue="+12"
          icon={Users}
          iconBg="bg-indigo-50 text-indigo-600"
        />

        <StatCard
          title="Active Campaigns"
          value={activeCount}
          subtitle={`${campaigns.length} total launches`}
          icon={Layers}
          iconBg="bg-blue-50 text-blue-600"
        />

        <StatCard
          title="Target Conversion"
          value={`${calculatePercentage(totalRaised, totalGoal)}%`}
          subtitle="overall goal progress"
          trend="up"
          trendValue="+5.2%"
          icon={BarChart2}
          iconBg="bg-emerald-50 text-emerald-600"
        />
      </div>

      {/* Chart & Activity Stream Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8">
          <MetricChart
            title="Capital Velocity Trend (INR)"
            subtitle="Cumulative funding inflow across active sprints"
            data={FUNDING_TREND_DATA}
            dataKey="amount"
            xKey="date"
            isCurrency={true}
          />
        </div>

        <div className="lg:col-span-4">
          <ActivityList
            title="Recent Backer Inflows"
            activities={activities}
            viewAllUrl="/campaigns/manage"
          />
        </div>
      </div>

      {/* Campaigns Overview Table */}
      <Card className="p-5 sm:p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-base font-bold text-slate-900">Your Active Campaigns</h3>
            <p className="text-xs text-slate-500">Live performance and milestones</p>
          </div>
          <Link
            to="/campaigns/manage"
            className="text-xs font-semibold text-teal-600 hover:text-teal-700 flex items-center gap-1"
          >
            Manage all <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 uppercase font-semibold border-y border-slate-200">
              <tr>
                <th className="py-3 px-4">Campaign</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Funding Progress</th>
                <th className="py-3 px-4">Backers</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {campaigns.map((camp) => {
                const percent = calculatePercentage(camp.raisedAmount, camp.fundingGoal);
                return (
                  <tr key={camp.id} className="hover:bg-slate-50/60 transition-colors">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={camp.imageUrl}
                          alt={camp.title}
                          className="w-10 h-10 rounded-lg object-cover border border-slate-200 shrink-0"
                        />
                        <div className="min-w-0 max-w-xs">
                          <Link
                            to={`/campaigns/${camp.id}`}
                            className="font-bold text-slate-900 hover:text-teal-600 truncate block"
                          >
                            {camp.title}
                          </Link>
                          <span className="text-[11px] text-slate-400">{camp.category}</span>
                        </div>
                      </div>
                    </td>

                    <td className="py-3 px-4">
                      <Badge variant={camp.status} size="sm">
                        {camp.status}
                      </Badge>
                    </td>

                    <td className="py-3 px-4 min-w-[180px]">
                      <ProgressBar percentage={percent} size="sm" />
                      <div className="flex justify-between mt-1 text-[11px]">
                        <span className="font-semibold text-slate-800">{formatINR(camp.raisedAmount, true)}</span>
                        <span className="text-slate-400">of {formatINR(camp.fundingGoal, true)}</span>
                      </div>
                    </td>

                    <td className="py-3 px-4 font-semibold text-slate-700">
                      {camp.backerCount || 0}
                    </td>

                    <td className="py-3 px-4 text-right space-x-2">
                      <Link
                        to={`/campaigns/${camp.id}`}
                        className="text-xs font-semibold text-teal-600 hover:text-teal-700"
                      >
                        View
                      </Link>
                      <Link
                        to="/campaigns/manage"
                        className="text-xs font-semibold text-slate-500 hover:text-slate-800"
                      >
                        Edit
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};
