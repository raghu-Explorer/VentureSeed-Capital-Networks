import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Sparkles,
  ArrowLeft,
  Calendar,
  Image as ImageIcon,
  DollarSign,
  Tag,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react';
import { FormInput } from '../../components/common/FormInput';
import { Button } from '../../components/common/Button';
import { Card } from '../../components/common/Card';
import { CampaignCard } from '../../components/campaign/CampaignCard';
import { campaignService } from '../../services/campaign.service';
import { validateCampaignForm } from '../../utils/validators';
import { useAuth } from '../../hooks/useAuth';
import { useNotification } from '../../hooks/useNotification';

const CATEGORIES = [
  'Fintech',
  'Clean Energy',
  'AgriTech',
  'Healthtech',
  'EdTech',
  'AI & Robotics',
];

const PRESET_IMAGE_OPTIONS = [
  { label: 'Fintech / Banking', url: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=800&auto=format&fit=crop&q=80' },
  { label: 'Green Energy / Solar', url: 'https://images.unsplash.com/photo-1509391365360-2e959784a276?w=800&auto=format&fit=crop&q=80' },
  { label: 'Robotics & Hardware', url: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?w=800&auto=format&fit=crop&q=80' },
  { label: 'AgriTech Sensor', url: 'https://images.unsplash.com/photo-1586771107445-d3ca888129ff?w=800&auto=format&fit=crop&q=80' },
];

export const CreateCampaignPage = () => {
  const { user } = useAuth();
  const { notifySuccess, notifyError } = useNotification();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Fintech',
    fundingGoal: '2000000', // ₹20 Lakhs
    minContribution: '500',
    startDate: new Date().toISOString().split('T')[0],
    endDate: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    imageUrl: PRESET_IMAGE_OPTIONS[0].url,
    tags: 'Fintech, Deeptech, Innovation',
  });

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSelectPresetImage = (url) => {
    setFormData((prev) => ({ ...prev, imageUrl: url }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validateCampaignForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      notifyError('Please fix the errors indicated on the form.');
      return;
    }

    setSubmitting(true);
    try {
      const created = await campaignService.createCampaign(formData, user);
      notifySuccess(`Campaign "${created.title}" launched successfully!`);
      navigate(`/campaigns/${created.id}`);
    } catch (err) {
      notifyError(err.message || 'Failed to create campaign.');
    } finally {
      setSubmitting(false);
    }
  };

  // Preview object for live card simulation
  const previewCampaign = {
    id: 'preview',
    title: formData.title || 'Untitled Innovation Campaign',
    description: formData.description || 'Provide a compelling description of your startup vision, product prototype, and capital deployment milestones.',
    category: formData.category,
    status: 'ACTIVE',
    fundingGoal: Number(formData.fundingGoal) || 1000000,
    raisedAmount: 0,
    backerCount: 0,
    creatorName: user?.name || 'Arjun Verma',
    creatorAvatar: user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
    imageUrl: formData.imageUrl,
    endDate: formData.endDate,
    featured: false,
    tags: formData.tags ? formData.tags.split(',').map((t) => t.trim()) : [],
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-16">
      {/* Top Breadcrumb Header */}
      <div className="flex items-center justify-between">
        <div>
          <Link
            to="/dashboard/creator"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-800 transition-colors mb-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Studio
          </Link>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Launch a Capital Campaign
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Set your funding milestones, Indian Rupee goals, and showcase your technology to angel backers.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Form Column */}
        <div className="lg:col-span-7">
          <Card className="p-6 sm:p-8 border border-slate-200">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Campaign Title */}
              <FormInput
                label="Campaign Title"
                name="title"
                placeholder="e.g. NextGen Micro-Inverter for Rooftop Solar"
                value={formData.title}
                onChange={handleChange}
                error={errors.title}
                helperText="Catchy and clear summary of what you are building."
                required
              />

              {/* Category & Goal Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormInput
                  label="Category"
                  name="category"
                  type="select"
                  value={formData.category}
                  onChange={handleChange}
                  options={CATEGORIES}
                  error={errors.category}
                  required
                />

                <FormInput
                  label="Funding Goal (INR)"
                  name="fundingGoal"
                  type="number"
                  prefix="₹"
                  placeholder="2500000"
                  value={formData.fundingGoal}
                  onChange={handleChange}
                  error={errors.fundingGoal}
                  helperText="Minimum recommended: ₹10,000"
                  required
                />
              </div>

              {/* Description */}
              <FormInput
                label="Campaign Pitch & Detailed Narrative"
                name="description"
                type="textarea"
                rows={5}
                placeholder="Describe your innovation, market problem, prototype status, and how funds will be deployed..."
                value={formData.description}
                onChange={handleChange}
                error={errors.description}
                helperText="Minimum 20 characters."
                required
              />

              {/* Date Sprints */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormInput
                  label="Campaign Start Date"
                  name="startDate"
                  type="date"
                  value={formData.startDate}
                  onChange={handleChange}
                  error={errors.startDate}
                  required
                />

                <FormInput
                  label="Campaign End Date (Deadline)"
                  name="endDate"
                  type="date"
                  value={formData.endDate}
                  onChange={handleChange}
                  error={errors.endDate}
                  required
                />
              </div>

              {/* Image URL + Presets */}
              <div className="space-y-2">
                <FormInput
                  label="Campaign Cover Image URL"
                  name="imageUrl"
                  icon={ImageIcon}
                  placeholder="https://images.unsplash.com/..."
                  value={formData.imageUrl}
                  onChange={handleChange}
                  helperText="Provide a direct image link or choose from suggested samples below."
                />

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <span className="text-[11px] text-slate-400 font-semibold">Suggested Presets:</span>
                  {PRESET_IMAGE_OPTIONS.map((opt) => (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() => handleSelectPresetImage(opt.url)}
                      className={`text-[11px] px-2.5 py-1 rounded-lg border transition-all ${
                        formData.imageUrl === opt.url
                          ? 'bg-slate-900 text-white border-slate-900 font-semibold'
                          : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-200'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Tags */}
              <FormInput
                label="Tags (Comma-separated)"
                name="tags"
                icon={Tag}
                placeholder="Fintech, Hardware, AgriTech, Clean Energy"
                value={formData.tags}
                onChange={handleChange}
                helperText="Helps investors discover your project in search and category filters."
              />

              {/* Submit Buttons */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => navigate('/dashboard/creator')}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  variant="teal"
                  size="md"
                  loading={submitting}
                  icon={CheckCircle2}
                >
                  Publish Campaign (Demo)
                </Button>
              </div>
            </form>
          </Card>
        </div>

        {/* Live Preview Column */}
        <div className="lg:col-span-5 sticky top-24 space-y-4">
          <div className="flex items-center justify-between px-1">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-teal-600" /> Live Card Preview
            </span>
            <span className="text-[11px] text-slate-400">Updates as you type</span>
          </div>

          <div className="pointer-events-none">
            <CampaignCard campaign={previewCampaign} />
          </div>

          <div className="p-4 rounded-xl bg-slate-100/70 border border-slate-200/80 text-xs text-slate-500 leading-relaxed">
            <span className="font-semibold text-slate-700">Sandbox Notice:</span> All published campaigns will be immediately visible across the Campaign Explorer and managed from your Creator Studio.
          </div>
        </div>
      </div>
    </div>
  );
};
