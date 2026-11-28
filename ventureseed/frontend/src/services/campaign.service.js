import apiClient, { IS_DEMO_MODE } from './api';
import { getStoredCampaigns, saveStoredCampaigns } from './mockData';

export const campaignService = {
  /**
   * Get all campaigns with search, filter, and sorting
   */
  getCampaigns: async (params = {}) => {
    if (!IS_DEMO_MODE) {
      try {
        const response = await apiClient.get('/api/campaigns', { params });
        return response.data;
      } catch (err) {
        console.warn('Backend API request failed, falling back to demo store:', err.message);
      }
    }

    // Demo Mode implementation
    await new Promise((res) => setTimeout(res, 400));
    let campaigns = [...getStoredCampaigns()];

    // Search query
    if (params.search) {
      const q = params.search.toLowerCase();
      campaigns = campaigns.filter(
        (c) =>
          c.title.toLowerCase().includes(q) ||
          c.description.toLowerCase().includes(q) ||
          c.creatorName.toLowerCase().includes(q) ||
          (c.tags && c.tags.some((t) => t.toLowerCase().includes(q)))
      );
    }

    // Category filter
    if (params.category && params.category !== 'All') {
      campaigns = campaigns.filter((c) => c.category === params.category);
    }

    // Status filter
    if (params.status && params.status !== 'All') {
      campaigns = campaigns.filter((c) => c.status === params.status);
    }

    // Sorting
    if (params.sortBy) {
      switch (params.sortBy) {
        case 'most_funded':
          campaigns.sort((a, b) => b.raisedAmount - a.raisedAmount);
          break;
        case 'most_backed':
          campaigns.sort((a, b) => b.backerCount - a.backerCount);
          break;
        case 'ending_soon':
          campaigns.sort((a, b) => new Date(a.endDate) - new Date(b.endDate));
          break;
        case 'newest':
          campaigns.sort((a, b) => new Date(b.startDate) - new Date(a.startDate));
          break;
        case 'goal_low_high':
          campaigns.sort((a, b) => a.fundingGoal - b.fundingGoal);
          break;
        case 'goal_high_low':
          campaigns.sort((a, b) => b.fundingGoal - a.fundingGoal);
          break;
        default:
          break;
      }
    }

    return campaigns;
  },

  /**
   * Get a single campaign by ID
   */
  getCampaignById: async (id) => {
    if (!IS_DEMO_MODE) {
      try {
        const response = await apiClient.get(`/api/campaigns/${id}`);
        return response.data;
      } catch (err) {
        console.warn('Backend API request failed, using demo fallback:', err.message);
      }
    }

    await new Promise((res) => setTimeout(res, 300));
    const campaigns = getStoredCampaigns();
    const found = campaigns.find((c) => c.id === id);
    if (!found) {
      throw new Error(`Campaign with ID ${id} not found`);
    }
    return found;
  },

  /**
   * Get featured campaigns for landing page
   */
  getFeaturedCampaigns: async () => {
    if (!IS_DEMO_MODE) {
      try {
        const response = await apiClient.get('/api/campaigns/featured');
        return response.data;
      } catch (err) {
        console.warn('Backend API request failed, using demo fallback');
      }
    }

    await new Promise((res) => setTimeout(res, 250));
    const campaigns = getStoredCampaigns();
    return campaigns.filter((c) => c.featured || c.status === 'ACTIVE').slice(0, 3);
  },

  /**
   * Get campaigns created by a specific creator
   */
  getCreatorCampaigns: async (creatorId = 'user-creator-1') => {
    if (!IS_DEMO_MODE) {
      try {
        const response = await apiClient.get(`/api/campaigns/creator/${creatorId}`);
        return response.data;
      } catch (err) {
        console.warn('Backend API request failed, using demo fallback');
      }
    }

    await new Promise((res) => setTimeout(res, 350));
    const campaigns = getStoredCampaigns();
    // In demo mode, return campaigns matching creatorId or Arjun Verma's campaigns
    return campaigns.filter(
      (c) => c.creatorId === creatorId || c.creatorName === 'Arjun Verma'
    );
  },

  /**
   * Create a new campaign
   */
  createCampaign: async (campaignData, currentUser) => {
    if (!IS_DEMO_MODE) {
      try {
        const response = await apiClient.post('/api/campaigns', campaignData);
        return response.data;
      } catch (err) {
        console.warn('Backend API request failed, saving to demo store:', err.message);
      }
    }

    await new Promise((res) => setTimeout(res, 600));
    const campaigns = getStoredCampaigns();

    const newCampaign = {
      id: `camp-${Date.now()}`,
      title: campaignData.title,
      description: campaignData.description,
      category: campaignData.category,
      fundingGoal: Number(campaignData.fundingGoal),
      raisedAmount: 0,
      backerCount: 0,
      status: campaignData.status || 'ACTIVE',
      creatorId: currentUser?.id || 'user-creator-1',
      creatorName: currentUser?.name || 'Arjun Verma',
      creatorAvatar: currentUser?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      creatorBio: currentUser?.bio || 'VentureSeed Founder & Visionary',
      imageUrl: campaignData.imageUrl || 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=800&auto=format&fit=crop&q=80',
      startDate: campaignData.startDate,
      endDate: campaignData.endDate,
      tags: campaignData.tags ? campaignData.tags.split(',').map((t) => t.trim()) : [campaignData.category],
      featured: false,
      minContribution: Number(campaignData.minContribution || 500),
      updates: []
    };

    campaigns.unshift(newCampaign);
    saveStoredCampaigns(campaigns);
    return newCampaign;
  },

  /**
   * Update campaign details
   */
  updateCampaign: async (id, updates) => {
    if (!IS_DEMO_MODE) {
      try {
        const response = await apiClient.put(`/api/campaigns/${id}`, updates);
        return response.data;
      } catch (err) {
        console.warn('Backend API request failed, updating demo store:', err.message);
      }
    }

    await new Promise((res) => setTimeout(res, 400));
    const campaigns = getStoredCampaigns();
    const index = campaigns.findIndex((c) => c.id === id);
    if (index === -1) throw new Error('Campaign not found');

    campaigns[index] = { ...campaigns[index], ...updates };
    saveStoredCampaigns(campaigns);
    return campaigns[index];
  },

  /**
   * Update campaign status: ACTIVE, PAUSED, CLOSED
   */
  updateCampaignStatus: async (id, newStatus) => {
    return campaignService.updateCampaign(id, { status: newStatus });
  },

  /**
   * Delete campaign
   */
  deleteCampaign: async (id) => {
    if (!IS_DEMO_MODE) {
      try {
        await apiClient.delete(`/api/campaigns/${id}`);
        return true;
      } catch (err) {
        console.warn('Backend API request failed, deleting from demo store');
      }
    }

    await new Promise((res) => setTimeout(res, 300));
    const campaigns = getStoredCampaigns().filter((c) => c.id !== id);
    saveStoredCampaigns(campaigns);
    return true;
  }
};
