import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Compass, Sparkles, FilterX } from 'lucide-react';
import { CampaignCard } from '../components/campaign/CampaignCard';
import { CampaignFilterBar } from '../components/campaign/CampaignFilterBar';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { EmptyState } from '../components/common/EmptyState';
import { campaignService } from '../services/campaign.service';
import { useDebounce } from '../hooks/useDebounce';

export const ExplorePage = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  // Read initial filter values from URL search params
  const initialCategory = searchParams.get('category') || 'All';
  const initialSearch = searchParams.get('search') || '';

  const [search, setSearch] = useState(initialSearch);
  const [category, setCategory] = useState(initialCategory);
  const [status, setStatus] = useState('All');
  const [sortBy, setSortBy] = useState('most_funded');

  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);

  const debouncedSearch = useDebounce(search, 300);

  // Sync category from URL if changes
  useEffect(() => {
    const cat = searchParams.get('category');
    if (cat && cat !== category) {
      setCategory(cat);
    }
  }, [searchParams]);

  // Fetch campaigns on filter change
  useEffect(() => {
    let isMounted = true;
    const fetchFilteredCampaigns = async () => {
      setLoading(true);
      try {
        const data = await campaignService.getCampaigns({
          search: debouncedSearch,
          category,
          status,
          sortBy,
        });
        if (isMounted) {
          setCampaigns(data);
        }
      } catch (err) {
        console.error('Failed to query campaigns:', err);
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchFilteredCampaigns();
    return () => {
      isMounted = false;
    };
  }, [debouncedSearch, category, status, sortBy]);

  const handleResetFilters = () => {
    setSearch('');
    setCategory('All');
    setStatus('All');
    setSortBy('most_funded');
    setSearchParams({});
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Header Banner */}
      <div className="mb-8">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-teal-600 mb-1">
          <Compass className="w-4 h-4" /> Capital Marketplace
        </div>
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
          Explore Innovative Campaigns
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Discover verified Indian high-growth startups, deeptech labs, and clean hardware initiatives seeking milestone funding.
        </p>
      </div>

      {/* Filter Bar */}
      <CampaignFilterBar
        search={search}
        setSearch={setSearch}
        category={category}
        setCategory={setCategory}
        status={status}
        setStatus={setStatus}
        sortBy={sortBy}
        setSortBy={setSortBy}
        onReset={handleResetFilters}
      />

      {/* Results Header */}
      <div className="flex items-center justify-between mb-6 text-xs text-slate-500 font-medium">
        <span>
          Showing <strong className="text-slate-800">{campaigns.length}</strong> campaign
          {campaigns.length === 1 ? '' : 's'}
        </span>
        {category !== 'All' && (
          <span className="bg-slate-200/70 text-slate-700 px-2.5 py-0.5 rounded-full font-semibold">
            Filtered by: {category}
          </span>
        )}
      </div>

      {/* Main Campaign Grid or States */}
      {loading ? (
        <LoadingSpinner label="Filtering capital campaigns..." />
      ) : campaigns.length === 0 ? (
        <EmptyState
          icon={FilterX}
          title="No campaigns found"
          description="We couldn't find any campaigns matching your active search keywords and filters."
          actionLabel="Clear All Filters"
          onAction={handleResetFilters}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {campaigns.map((campaign) => (
            <CampaignCard key={campaign.id} campaign={campaign} />
          ))}
        </div>
      )}
    </div>
  );
};
