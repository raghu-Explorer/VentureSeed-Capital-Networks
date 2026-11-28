import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Layers,
  Edit,
  Play,
  Pause,
  XCircle,
  Trash2,
  Eye,
  PlusCircle,
  ExternalLink,
  Check,
} from 'lucide-react';
import { campaignService } from '../../services/campaign.service';
import { Card } from '../../components/common/Card';
import { Badge } from '../../components/common/Badge';
import { Button } from '../../components/common/Button';
import { Modal } from '../../components/common/Modal';
import { FormInput } from '../../components/common/FormInput';
import { ProgressBar } from '../../components/common/ProgressBar';
import { LoadingSpinner } from '../../components/common/LoadingSpinner';
import { EmptyState } from '../../components/common/EmptyState';
import { formatINR, calculatePercentage } from '../../utils/currency';
import { formatDate } from '../../utils/date';
import { useAuth } from '../../hooks/useAuth';
import { useNotification } from '../../hooks/useNotification';

export const ManageCampaignsPage = () => {
  const { user } = useAuth();
  const { notifySuccess, notifyInfo, notifyError } = useNotification();
  const navigate = useNavigate();

  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);

  // Edit modal state
  const [editingCampaign, setEditingCampaign] = useState(null);
  const [editFormData, setEditFormData] = useState({
    title: '',
    description: '',
    fundingGoal: '',
    category: '',
  });

  // Delete confirm modal state
  const [deletingCampaign, setDeletingCampaign] = useState(null);

  const fetchCampaigns = async () => {
    setLoading(true);
    try {
      const data = await campaignService.getCreatorCampaigns(user?.id);
      setCampaigns(data);
    } catch (err) {
      console.error('Error fetching campaigns for management', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCampaigns();
  }, [user]);

  const handleStatusChange = async (id, newStatus) => {
    try {
      await campaignService.updateCampaignStatus(id, newStatus);
      notifySuccess(`Campaign status changed to ${newStatus}`);
      fetchCampaigns();
    } catch (err) {
      notifyError('Failed to update status');
    }
  };

  const openEditModal = (camp) => {
    setEditingCampaign(camp);
    setEditFormData({
      title: camp.title,
      description: camp.description,
      fundingGoal: camp.fundingGoal.toString(),
      category: camp.category,
    });
  };

  const handleSaveEdit = async (e) => {
    e.preventDefault();
    if (!editingCampaign) return;

    try {
      await campaignService.updateCampaign(editingCampaign.id, {
        title: editFormData.title,
        description: editFormData.description,
        fundingGoal: Number(editFormData.fundingGoal),
        category: editFormData.category,
      });

      notifySuccess('Campaign details updated successfully.');
      setEditingCampaign(null);
      fetchCampaigns();
    } catch (err) {
      notifyError('Failed to save changes.');
    }
  };

  const handleDelete = async () => {
    if (!deletingCampaign) return;
    try {
      await campaignService.deleteCampaign(deletingCampaign.id);
      notifySuccess(`Campaign "${deletingCampaign.title}" has been deleted.`);
      setDeletingCampaign(null);
      fetchCampaigns();
    } catch (err) {
      notifyError('Failed to delete campaign.');
    }
  };

  return (
    <div className="space-y-8 pb-16">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Manage Campaigns
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Publish, pause, or edit your active digital funding sprints in demo mode.
          </p>
        </div>

        <Button
          variant="teal"
          size="sm"
          icon={PlusCircle}
          onClick={() => navigate('/campaigns/create')}
        >
          Create New Campaign
        </Button>
      </div>

      {loading ? (
        <LoadingSpinner label="Loading your campaigns..." />
      ) : campaigns.length === 0 ? (
        <EmptyState
          icon={Layers}
          title="No campaigns found"
          description="You haven't launched any capital campaigns yet. Get started now!"
          actionLabel="Launch Campaign"
          onAction={() => navigate('/campaigns/create')}
        />
      ) : (
        <div className="space-y-4">
          {campaigns.map((camp) => {
            const percent = calculatePercentage(camp.raisedAmount, camp.fundingGoal);
            return (
              <Card key={camp.id} className="p-5 sm:p-6 border border-slate-200">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                  {/* Left Info */}
                  <div className="flex items-start gap-4 flex-1 min-w-0">
                    <img
                      src={camp.imageUrl}
                      alt={camp.title}
                      className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl object-cover border border-slate-200 shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <Badge variant={camp.status} size="sm">
                          {camp.status}
                        </Badge>
                        <span className="text-xs font-semibold text-slate-400">
                          {camp.category}
                        </span>
                        <span className="text-[11px] text-slate-400">
                          Started: {formatDate(camp.startDate)}
                        </span>
                      </div>

                      <h3 className="text-base font-bold text-slate-900 truncate">
                        {camp.title}
                      </h3>
                      <p className="text-xs text-slate-500 line-clamp-1 mt-0.5">
                        {camp.description}
                      </p>

                      {/* Progress summary */}
                      <div className="mt-3 max-w-md">
                        <ProgressBar percentage={percent} size="sm" />
                        <div className="flex justify-between items-center mt-1 text-[11px]">
                          <span className="font-bold text-slate-800">
                            {formatINR(camp.raisedAmount)} ({percent}%)
                          </span>
                          <span className="text-slate-400">Goal: {formatINR(camp.fundingGoal)}</span>
                          <span className="text-slate-500 font-medium">{camp.backerCount || 0} backers</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right Actions */}
                  <div className="flex flex-wrap items-center gap-2 lg:border-l lg:border-slate-100 lg:pl-6 shrink-0">
                    <Link to={`/campaigns/${camp.id}`} target="_blank">
                      <Button variant="ghost" size="sm" icon={Eye} title="View public page">
                        View
                      </Button>
                    </Link>

                    <Button
                      variant="secondary"
                      size="sm"
                      icon={Edit}
                      onClick={() => openEditModal(camp)}
                      title="Edit campaign details"
                    >
                      Edit
                    </Button>

                    {/* Status Toggle Actions */}
                    {camp.status === 'ACTIVE' ? (
                      <Button
                        variant="secondary"
                        size="sm"
                        icon={Pause}
                        onClick={() => handleStatusChange(camp.id, 'PAUSED')}
                        className="text-amber-700 hover:bg-amber-50 border-amber-200"
                        title="Pause this campaign"
                      >
                        Pause
                      </Button>
                    ) : camp.status === 'PAUSED' ? (
                      <Button
                        variant="teal"
                        size="sm"
                        icon={Play}
                        onClick={() => handleStatusChange(camp.id, 'ACTIVE')}
                        title="Resume campaign"
                      >
                        Publish
                      </Button>
                    ) : (
                      <Button
                        variant="secondary"
                        size="sm"
                        icon={Play}
                        onClick={() => handleStatusChange(camp.id, 'ACTIVE')}
                      >
                        Reopen
                      </Button>
                    )}

                    {camp.status !== 'CLOSED' && (
                      <Button
                        variant="ghost"
                        size="sm"
                        icon={XCircle}
                        onClick={() => handleStatusChange(camp.id, 'CLOSED')}
                        className="text-slate-500 hover:text-rose-600"
                        title="Close funding"
                      >
                        Close
                      </Button>
                    )}

                    <Button
                      variant="ghost"
                      size="sm"
                      icon={Trash2}
                      onClick={() => setDeletingCampaign(camp)}
                      className="text-slate-400 hover:text-rose-600 p-2"
                      title="Delete campaign"
                    />
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {/* Edit Campaign Modal */}
      <Modal
        isOpen={!!editingCampaign}
        onClose={() => setEditingCampaign(null)}
        title="Edit Campaign Details"
        subtitle={`Updating ${editingCampaign?.title}`}
        maxWidth="max-w-lg"
      >
        <form onSubmit={handleSaveEdit} className="space-y-4">
          <FormInput
            label="Campaign Title"
            name="title"
            value={editFormData.title}
            onChange={(e) => setEditFormData({ ...editFormData, title: e.target.value })}
            required
          />

          <div className="grid grid-cols-2 gap-3">
            <FormInput
              label="Funding Goal (INR)"
              name="fundingGoal"
              type="number"
              prefix="₹"
              value={editFormData.fundingGoal}
              onChange={(e) => setEditFormData({ ...editFormData, fundingGoal: e.target.value })}
              required
            />

            <FormInput
              label="Category"
              name="category"
              type="select"
              value={editFormData.category}
              onChange={(e) => setEditFormData({ ...editFormData, category: e.target.value })}
              options={['Fintech', 'Clean Energy', 'AgriTech', 'Healthtech', 'EdTech', 'AI & Robotics']}
              required
            />
          </div>

          <FormInput
            label="Pitch Narrative"
            name="description"
            type="textarea"
            rows={4}
            value={editFormData.description}
            onChange={(e) => setEditFormData({ ...editFormData, description: e.target.value })}
            required
          />

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
            <Button variant="ghost" onClick={() => setEditingCampaign(null)} type="button">
              Cancel
            </Button>
            <Button variant="teal" type="submit">
              Save Changes
            </Button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={!!deletingCampaign}
        onClose={() => setDeletingCampaign(null)}
        title="Delete Campaign?"
        subtitle="This action cannot be undone in demo mode."
        maxWidth="max-w-md"
      >
        <div className="space-y-4">
          <p className="text-xs text-slate-600">
            Are you sure you want to delete <strong className="text-slate-900">{deletingCampaign?.title}</strong>? It will be removed from your dashboard and public listings.
          </p>
          <div className="flex justify-end gap-3 pt-3 border-t border-slate-100">
            <Button variant="ghost" onClick={() => setDeletingCampaign(null)}>
              Cancel
            </Button>
            <Button variant="danger" onClick={handleDelete}>
              Yes, Delete
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
