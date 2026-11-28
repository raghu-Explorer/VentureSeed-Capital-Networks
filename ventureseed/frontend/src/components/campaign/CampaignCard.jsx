import React from 'react';
import { Link } from 'react-router-dom';
import { Users, Clock, ArrowUpRight } from 'lucide-react';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { ProgressBar } from '../common/ProgressBar';
import { formatINR, calculatePercentage } from '../../utils/currency';
import { getDaysRemaining } from '../../utils/date';

export const CampaignCard = ({ campaign }) => {
  const percent = calculatePercentage(campaign.raisedAmount, campaign.fundingGoal);
  const { text: daysText, isExpired } = getDaysRemaining(campaign.endDate);

  return (
    <Card hoverEffect className="group flex flex-col h-full overflow-hidden border border-slate-200/80 bg-white">
      {/* Media & Badges */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
        <img
          src={campaign.imageUrl}
          alt={campaign.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          onError={(e) => {
            // Fallback image if unsplash link fails
            e.target.src = 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=800&auto=format&fit=crop&q=80';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent opacity-80" />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex items-center gap-1.5">
          <Badge variant="navy" size="sm" className="bg-slate-900/90 backdrop-blur-md text-white border-white/20">
            {campaign.category}
          </Badge>
          {campaign.featured && (
            <Badge variant="teal" size="sm" className="bg-teal-500 text-white font-semibold border-teal-400">
              Featured
            </Badge>
          )}
        </div>

        <div className="absolute top-3 right-3">
          <Badge variant={campaign.status} size="sm">
            {campaign.status}
          </Badge>
        </div>

        {/* Creator badge on image bottom */}
        <div className="absolute bottom-3 left-3 flex items-center gap-2">
          <img
            src={campaign.creatorAvatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80'}
            alt={campaign.creatorName}
            className="w-6 h-6 rounded-full border border-white/80 object-cover"
          />
          <span className="text-xs text-white/95 font-medium drop-shadow-sm">
            {campaign.creatorName}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5">
        <Link to={`/campaigns/${campaign.id}`} className="block focus:outline-none">
          <h3 className="text-base font-semibold text-slate-900 line-clamp-1 group-hover:text-teal-600 transition-colors">
            {campaign.title}
          </h3>
        </Link>
        <p className="mt-2 text-xs text-slate-500 line-clamp-2 leading-relaxed flex-1">
          {campaign.description}
        </p>

        {/* Financial Progress */}
        <div className="mt-5 pt-4 border-t border-slate-100">
          <ProgressBar percentage={percent} size="sm" />

          <div className="mt-3 flex items-baseline justify-between text-xs">
            <div>
              <span className="text-sm font-bold text-slate-900">
                {formatINR(campaign.raisedAmount, true)}
              </span>
              <span className="text-slate-400 ml-1">
                raised of {formatINR(campaign.fundingGoal, true)}
              </span>
            </div>
            <span className="font-semibold text-teal-600">{percent}%</span>
          </div>

          {/* Meta footer: Backers + Days left */}
          <div className="mt-4 flex items-center justify-between text-xs text-slate-500 pt-3 border-t border-slate-50">
            <div className="flex items-center gap-1">
              <Users className="w-3.5 h-3.5 text-slate-400" />
              <span>{campaign.backerCount || 0} backers</span>
            </div>
            <div className={`flex items-center gap-1 ${isExpired ? 'text-rose-500 font-medium' : ''}`}>
              <Clock className="w-3.5 h-3.5 text-slate-400" />
              <span>{daysText}</span>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};
