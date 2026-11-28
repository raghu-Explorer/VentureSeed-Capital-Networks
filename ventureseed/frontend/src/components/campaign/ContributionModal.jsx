import React, { useState } from 'react';
import { ShieldCheck, CheckCircle2, CreditCard, Smartphone, Building2, AlertTriangle, ArrowRight, Download } from 'lucide-react';
import { Modal } from '../common/Modal';
import { Button } from '../common/Button';
import { FormInput } from '../common/FormInput';
import { formatINR } from '../../utils/currency';
import { contributionService } from '../../services/contribution.service';
import { paymentService } from '../../services/payment.service';
import { useAuth } from '../../hooks/useAuth';
import { useNotification } from '../../hooks/useNotification';

const PRESET_AMOUNTS = [500, 1000, 2500, 5000, 10000];

export const ContributionModal = ({ isOpen, onClose, campaign, onContributionSuccess }) => {
  const { user, isAuthenticated } = useAuth();
  const { notifySuccess, notifyError } = useNotification();

  const [step, setStep] = useState('input'); // 'input', 'processing', 'success'
  const [amount, setAmount] = useState('2500');
  const [paymentMethod, setPaymentMethod] = useState('UPI');
  const [rewardTier, setRewardTier] = useState('Community Patron');
  const [processing, setProcessing] = useState(false);
  const [successReceipt, setSuccessReceipt] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');

  const minAmount = campaign?.minContribution || 500;

  const handlePresetClick = (val) => {
    setAmount(val.toString());
    setErrorMsg('');
  };

  const handleAmountChange = (e) => {
    setAmount(e.target.value);
    setErrorMsg('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const num = Number(amount);
    if (!num || isNaN(num) || num <= 0) {
      setErrorMsg('Please enter a valid contribution amount.');
      return;
    }
    if (num < minAmount) {
      setErrorMsg(`Minimum contribution for this campaign is ${formatINR(minAmount)}.`);
      return;
    }

    setProcessing(true);
    setStep('processing');
    setErrorMsg('');

    try {
      // Step 1: Execute simulated payment
      const payResult = await paymentService.processSimulatedPayment({
        amount: num,
        method: paymentMethod,
        campaignId: campaign.id,
      });

      // Step 2: Record contribution in demo store
      const contributionRecord = await contributionService.createContribution(
        {
          campaignId: campaign.id,
          campaignTitle: campaign.title,
          amount: num,
          paymentMethod: paymentMethod,
          rewardTier: rewardTier,
        },
        user || {
          name: 'Guest Backer',
          email: 'guest@ventureseed.io',
          id: 'guest-backer',
        }
      );

      setSuccessReceipt({
        ...contributionRecord,
        paymentGatewayTxn: payResult.transactionId,
      });

      setStep('success');
      notifySuccess(`Thank you! Your simulated contribution of ${formatINR(num)} was successful.`);
      if (onContributionSuccess) {
        onContributionSuccess(contributionRecord);
      }
    } catch (err) {
      setErrorMsg(err.message || 'Payment simulation failed.');
      setStep('input');
      notifyError('Payment simulation could not be completed. Please try again.');
    } finally {
      setProcessing(false);
    }
  };

  const resetAndClose = () => {
    setStep('input');
    setSuccessReceipt(null);
    setErrorMsg('');
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={resetAndClose}
      title={step === 'success' ? 'Contribution Successful!' : `Back this Campaign`}
      subtitle={step === 'success' ? 'Simulated transaction verified' : campaign?.title}
      maxWidth="max-w-xl"
    >
      {/* Step 1: Input & Method */}
      {step === 'input' && (
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Demo Disclaimer Banner */}
          <div className="flex items-start gap-2.5 p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs">
            <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold">Simulated Demo Environment:</span> No real monetary charges or banking transactions will be made.
            </div>
          </div>

          {/* Quick Select Amounts */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
              Select Amount (INR)
            </label>
            <div className="grid grid-cols-5 gap-2">
              {PRESET_AMOUNTS.map((val) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => handlePresetClick(val)}
                  className={`py-2 px-1 text-center text-xs font-semibold rounded-xl border transition-all ${
                    amount === val.toString()
                      ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  ₹{val >= 1000 ? `${val / 1000}k` : val}
                </button>
              ))}
            </div>
          </div>

          {/* Custom Amount Field */}
          <div>
            <FormInput
              label="Or Custom Amount"
              name="amount"
              type="number"
              prefix="₹"
              placeholder="e.g. 5000"
              value={amount}
              onChange={handleAmountChange}
              helperText={`Minimum backing for this campaign: ${formatINR(minAmount)}`}
              error={errorMsg}
              required
            />
          </div>

          {/* Payment Method Selector */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
              Simulated Payment Method
            </label>
            <div className="grid grid-cols-3 gap-2.5">
              {[
                { id: 'UPI', label: 'UPI QR / App', icon: Smartphone, tag: 'Instant' },
                { id: 'Card', label: 'Cards (RuPay/Visa)', icon: CreditCard, tag: 'Secure' },
                { id: 'NetBanking', label: 'Net Banking', icon: Building2, tag: 'All Banks' },
              ].map((m) => {
                const Icon = m.icon;
                const isSelected = paymentMethod === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setPaymentMethod(m.id)}
                    className={`p-3 rounded-xl border text-left flex flex-col justify-between transition-all ${
                      isSelected
                        ? 'border-teal-500 bg-teal-50/50 ring-2 ring-teal-500/20'
                        : 'border-slate-200 bg-white hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center justify-between w-full mb-1">
                      <Icon className={`w-4 h-4 ${isSelected ? 'text-teal-600' : 'text-slate-400'}`} />
                      <span className="text-[10px] font-semibold text-teal-700 bg-teal-100/60 px-1.5 py-0.5 rounded">
                        {m.tag}
                      </span>
                    </div>
                    <span className="text-xs font-semibold text-slate-800">{m.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
            <Button variant="ghost" onClick={resetAndClose} type="button">
              Cancel
            </Button>
            <Button variant="teal" type="submit" icon={ArrowRight}>
              Confirm & Back {formatINR(amount || 0)}
            </Button>
          </div>
        </form>
      )}

      {/* Step 2: Processing state */}
      {step === 'processing' && (
        <div className="py-12 px-4 text-center">
          <div className="w-16 h-16 border-4 border-teal-200 border-t-teal-600 rounded-full animate-spin mx-auto mb-4" />
          <h4 className="text-base font-semibold text-slate-900 mb-1">Simulating Payment Gateway...</h4>
          <p className="text-xs text-slate-500 max-w-xs mx-auto">
            Verifying simulated token with test bank routing network. Please do not refresh.
          </p>
        </div>
      )}

      {/* Step 3: Success Receipt */}
      {step === 'success' && successReceipt && (
        <div className="space-y-5 animate-in fade-in duration-300">
          <div className="flex flex-col items-center justify-center p-6 bg-teal-50/60 rounded-2xl border border-teal-100 text-center">
            <div className="w-12 h-12 bg-teal-600 text-white rounded-full flex items-center justify-center shadow-lg shadow-teal-600/30 mb-3">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <h4 className="text-lg font-bold text-slate-900">Payment Simulated Successfully</h4>
            <p className="text-xs text-slate-600 mt-1">
              Your backing has been credited to the campaign goal in demo storage.
            </p>
            <div className="mt-3 text-3xl font-extrabold text-teal-700">
              {formatINR(successReceipt.amount)}
            </div>
          </div>

          {/* Receipt Details Box */}
          <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 text-xs space-y-2">
            <div className="flex justify-between py-1 border-b border-slate-200/60">
              <span className="text-slate-500">Transaction Reference:</span>
              <span className="font-mono font-semibold text-slate-800">{successReceipt.transactionRef}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-200/60">
              <span className="text-slate-500">Campaign:</span>
              <span className="font-medium text-slate-800 text-right max-w-xs truncate">{campaign.title}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-200/60">
              <span className="text-slate-500">Backer:</span>
              <span className="font-medium text-slate-800">{successReceipt.backerName}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-200/60">
              <span className="text-slate-500">Method:</span>
              <span className="font-medium text-slate-800">{successReceipt.paymentMethod}</span>
            </div>
            <div className="flex justify-between py-1">
              <span className="text-slate-500">Date & Time:</span>
              <span className="font-medium text-slate-800">{new Date(successReceipt.createdAt).toLocaleString('en-IN')}</span>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2">
            <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
              <ShieldCheck className="w-4 h-4 text-teal-600" />
              <span>Simulated SSL-encrypted test entry</span>
            </div>
            <Button variant="primary" onClick={resetAndClose}>
              Done & Return
            </Button>
          </div>
        </div>
      )}
    </Modal>
  );
};
