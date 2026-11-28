import React from 'react';
import { Search, Filter, RotateCcw, ArrowUpDown } from 'lucide-react';
import { FormInput } from '../common/FormInput';
import { Button } from '../common/Button';

const CATEGORIES = ['All', 'Fintech', 'Clean Energy', 'AgriTech', 'Healthtech', 'EdTech', 'AI & Robotics'];
const STATUSES = ['All', 'ACTIVE', 'PAUSED', 'CLOSED'];
const SORT_OPTIONS = [
  { value: 'most_funded', label: 'Most Funded' },
  { value: 'most_backed', label: 'Most Backers' },
  { value: 'ending_soon', label: 'Ending Soon' },
  { value: 'newest', label: 'Recently Launched' },
  { value: 'goal_low_high', label: 'Funding Goal: Low to High' },
  { value: 'goal_high_low', label: 'Funding Goal: High to Low' },
];

export const CampaignFilterBar = ({
  search,
  setSearch,
  category,
  setCategory,
  status,
  setStatus,
  sortBy,
  setSortBy,
  onReset,
}) => {
  const hasActiveFilters = search || (category && category !== 'All') || (status && status !== 'All') || sortBy !== 'most_funded';

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-subtle mb-8 space-y-4">
      {/* Top Bar: Search and Sort */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 sm:gap-4 items-center">
        {/* Search */}
        <div className="md:col-span-8">
          <FormInput
            icon={Search}
            placeholder="Search campaigns by title, keywords, or creator..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full"
          />
        </div>

        {/* Sort */}
        <div className="md:col-span-4">
          <FormInput
            type="select"
            icon={ArrowUpDown}
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            options={SORT_OPTIONS}
            className="w-full"
          />
        </div>
      </div>

      {/* Category Pills & Status Filter */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100">
        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-1.5 overflow-x-auto py-1">
          <span className="text-xs font-semibold text-slate-500 mr-1 flex items-center gap-1">
            <Filter className="w-3.5 h-3.5" /> Category:
          </span>
          {CATEGORIES.map((cat) => {
            const isSelected = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-3 py-1 text-xs font-medium rounded-lg transition-all ${
                  isSelected
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Right side: Status and Reset */}
        <div className="flex items-center gap-2 ml-auto">
          <div className="flex items-center gap-1">
            <span className="text-xs text-slate-500 font-medium hidden sm:inline">Status:</span>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="text-xs font-medium bg-slate-100 text-slate-700 rounded-lg px-2.5 py-1 border-0 focus:ring-2 focus:ring-teal-500 cursor-pointer"
            >
              {STATUSES.map((st) => (
                <option key={st} value={st}>
                  {st === 'All' ? 'All Statuses' : st}
                </option>
              ))}
            </select>
          </div>

          {hasActiveFilters && (
            <Button
              variant="ghost"
              size="sm"
              icon={RotateCcw}
              onClick={onReset}
              className="text-xs text-slate-500 hover:text-rose-600"
            >
              Reset
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};
