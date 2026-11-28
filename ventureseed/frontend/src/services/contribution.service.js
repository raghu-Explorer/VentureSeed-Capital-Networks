import apiClient, { IS_DEMO_MODE } from './api';
import { getStoredContributions, saveStoredContributions, getStoredCampaigns, saveStoredCampaigns } from './mockData';

export const contributionService = {
  /**
   * Get contributions for a backer or for a campaign
   */
  getContributions: async (params = {}) => {
    if (!IS_DEMO_MODE) {
      try {
        const response = await apiClient.get('/api/contributions', { params });
        return response.data;
      } catch (err) {
        console.warn('Backend API request failed, using demo fallback:', err.message);
      }
    }

    await new Promise((res) => setTimeout(res, 350));
    let contributions = [...getStoredContributions()];

    if (params.backerId) {
      contributions = contributions.filter((c) => c.backerId === params.backerId);
    }

    if (params.campaignId) {
      contributions = contributions.filter((c) => c.campaignId === params.campaignId);
    }

    // Sort newest first
    contributions.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    return contributions;
  },

  /**
   * Record a simulated contribution (updates campaign raisedAmount and backer count automatically in demo store)
   */
  createContribution: async (contributionData, currentUser) => {
    if (!IS_DEMO_MODE) {
      try {
        const response = await apiClient.post('/api/contributions', contributionData);
        return response.data;
      } catch (err) {
        console.warn('Backend API request failed, saving to demo store:', err.message);
      }
    }

    await new Promise((res) => setTimeout(res, 600));

    const contributions = getStoredContributions();
    const campaigns = getStoredCampaigns();

    const amount = Number(contributionData.amount);
    const campaignId = contributionData.campaignId;
    const campaign = campaigns.find((c) => c.id === campaignId);

    const newContribution = {
      id: `cnt-${Date.now()}`,
      transactionRef: `TXN-VS-2026-${Math.floor(10000 + Math.random() * 90000)}`,
      campaignId: campaignId,
      campaignTitle: campaign?.title || contributionData.campaignTitle || 'VentureSeed Campaign',
      campaignCategory: campaign?.category || 'Fintech',
      backerId: currentUser?.id || 'user-backer-1',
      backerName: currentUser?.name || 'Priya Sharma',
      backerEmail: currentUser?.email || 'backer@ventureseed.io',
      amount: amount,
      currency: 'INR',
      status: 'COMPLETED',
      paymentMethod: contributionData.paymentMethod || 'UPI (Simulated Demo)',
      createdAt: new Date().toISOString(),
      rewardTier: contributionData.rewardTier || 'Community Patron'
    };

    contributions.unshift(newContribution);
    saveStoredContributions(contributions);

    // Update campaign raised amount and backer count
    if (campaign) {
      campaign.raisedAmount = (campaign.raisedAmount || 0) + amount;
      campaign.backerCount = (campaign.backerCount || 0) + 1;
      saveStoredCampaigns(campaigns);
    }

    return newContribution;
  },

  /**
   * Get summary analytics for a backer
   */
  getBackerSummary: async (backerId = 'user-backer-1') => {
    const list = await contributionService.getContributions({ backerId });
    const totalContributed = list.reduce((sum, item) => sum + (Number(item.amount) || 0), 0);
    const uniqueCampaigns = new Set(list.map((item) => item.campaignId)).size;

    return {
      totalContributed,
      campaignsSupported: uniqueCampaigns,
      totalContributions: list.length,
      recentContributions: list.slice(0, 5)
    };
  }
};
