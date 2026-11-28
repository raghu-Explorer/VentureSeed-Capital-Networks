import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, CheckCircle2, Clock } from 'lucide-react';
import { Card } from '../common/Card';
import { Badge } from '../common/Badge';
import { formatINR } from '../../utils/currency';

export const ActivityList = ({ title = 'Recent Activity', activities = [], viewAllUrl }) => {
  return (
    <Card className="p-5 sm:p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base font-semibold text-slate-900">{title}</h3>
        {viewAllUrl && (
          <Link
            to={viewAllUrl}
            className="text-xs font-semibold text-teal-600 hover:text-teal-700 inline-flex items-center gap-1"
          >
            View all <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        )}
      </div>

      {activities.length === 0 ? (
        <p className="text-xs text-slate-400 py-6 text-center">No recent activity recorded.</p>
      ) : (
        <div className="divide-y divide-slate-100">
          {activities.map((item, idx) => (
            <div key={item.id || idx} className="py-3.5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center shrink-0 text-slate-700 font-semibold text-xs border border-slate-200">
                  {item.backerName ? item.backerName.charAt(0) : 'U'}
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-slate-800 truncate">
                    {item.backerName || 'Anonymous Backer'}
                  </p>
                  <p className="text-[11px] text-slate-400 truncate">
                    Backed <span className="text-slate-600">{item.campaignTitle}</span>
                  </p>
                </div>
              </div>

              <div className="text-right shrink-0">
                <p className="text-xs font-bold text-slate-900">{formatINR(item.amount)}</p>
                <p className="text-[10px] text-slate-400">
                  {item.createdAt ? new Date(item.createdAt).toLocaleDateString('en-IN') : 'Recent'}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
};
