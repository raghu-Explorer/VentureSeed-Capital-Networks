import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  History,
  Search,
  Filter,
  FileText,
  Download,
  Printer,
  ShieldCheck,
  CheckCircle2,
  ExternalLink,
} from 'lucide-react';
import { contributionService } from '../../services/contribution.service';
import { Table } from '../../components/common/Table';
import { Badge } from '../../components/common/Badge';
import { Button } from '../../components/common/Button';
import { Modal } from '../../components/common/Modal';
import { FormInput } from '../../components/common/FormInput';
import { LoadingSpinner } from '../../components/common/LoadingSpinner';
import { EmptyState } from '../../components/common/EmptyState';
import { formatINR } from '../../utils/currency';
import { formatDate } from '../../utils/date';
import { useAuth } from '../../hooks/useAuth';
import { useNotification } from '../../hooks/useNotification';

export const ContributionHistoryPage = () => {
  const { user } = useAuth();
  const { notifySuccess } = useNotification();

  const [contributions, setContributions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedReceipt, setSelectedReceipt] = useState(null);

  useEffect(() => {
    const fetchHistory = async () => {
      setLoading(true);
      try {
        const data = await contributionService.getContributions({ backerId: user?.id });
        setContributions(data);
      } catch (err) {
        console.error('Failed to load contributions history', err);
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, [user]);

  const filtered = contributions.filter((c) => {
    const q = search.toLowerCase();
    return (
      c.transactionRef.toLowerCase().includes(q) ||
      c.campaignTitle.toLowerCase().includes(q) ||
      (c.paymentMethod && c.paymentMethod.toLowerCase().includes(q))
    );
  });

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    notifySuccess('Receipt downloaded (simulated PDF file).');
  };

  const columns = [
    {
      title: 'Transaction Ref',
      key: 'transactionRef',
      render: (val) => (
        <span className="font-mono font-semibold text-xs text-slate-800 bg-slate-100 px-2 py-1 rounded-md">
          {val}
        </span>
      ),
    },
    {
      title: 'Campaign',
      key: 'campaignTitle',
      render: (val, row) => (
        <div className="max-w-xs">
          <Link
            to={`/campaigns/${row.campaignId}`}
            className="font-bold text-slate-900 hover:text-teal-600 truncate block text-xs"
          >
            {val}
          </Link>
          <span className="text-[11px] text-slate-400">{row.campaignCategory}</span>
        </div>
      ),
    },
    {
      title: 'Amount (INR)',
      key: 'amount',
      render: (val) => (
        <span className="font-extrabold text-slate-900 text-xs">{formatINR(val)}</span>
      ),
    },
    {
      title: 'Method',
      key: 'paymentMethod',
      render: (val) => <span className="text-xs text-slate-600">{val || 'UPI'}</span>,
    },
    {
      title: 'Date',
      key: 'createdAt',
      render: (val) => <span className="text-xs text-slate-500">{formatDate(val)}</span>,
    },
    {
      title: 'Status',
      key: 'status',
      render: (val) => (
        <Badge variant={val || 'COMPLETED'} size="sm">
          {val || 'COMPLETED'}
        </Badge>
      ),
    },
    {
      title: 'Action',
      key: 'actions',
      align: 'right',
      render: (_, row) => (
        <Button
          variant="secondary"
          size="sm"
          icon={FileText}
          onClick={() => setSelectedReceipt(row)}
        >
          Receipt
        </Button>
      ),
    },
  ];

  return (
    <div className="space-y-6 pb-16">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Contribution History & Invoices
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Detailed records of your startup backing transactions, receipt references, and escrow telemetry.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="w-full sm:w-96">
          <FormInput
            icon={Search}
            placeholder="Search by Txn Ref or Campaign title..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="text-xs text-slate-500 font-medium">
          Total Transactions: <strong className="text-slate-800">{filtered.length}</strong>
        </div>
      </div>

      {/* Main Table */}
      {loading ? (
        <LoadingSpinner label="Fetching transaction history ledger..." />
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={History}
          title="No transaction records found"
          description={
            search
              ? 'No transactions matched your search query.'
              : 'You have not made any contributions yet.'
          }
        />
      ) : (
        <Table columns={columns} data={filtered} />
      )}

      {/* Receipt Modal */}
      <Modal
        isOpen={!!selectedReceipt}
        onClose={() => setSelectedReceipt(null)}
        title="Transaction Receipt"
        subtitle="Simulated digital payment acknowledgement"
        maxWidth="max-w-md"
      >
        {selectedReceipt && (
          <div className="space-y-5">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-center">
              <div className="w-10 h-10 rounded-full bg-teal-100 text-teal-700 flex items-center justify-center mx-auto mb-2">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Total Amount Paid
              </p>
              <h3 className="text-2xl font-black text-slate-900 mt-0.5">
                {formatINR(selectedReceipt.amount)}
              </h3>
              <Badge variant="COMPLETED" size="sm" className="mt-2">
                Simulated Settlement Confirmed
              </Badge>
            </div>

            <div className="space-y-2.5 text-xs">
              <div className="flex justify-between py-1.5 border-b border-slate-100">
                <span className="text-slate-500">Transaction Ref:</span>
                <span className="font-mono font-bold text-slate-900">
                  {selectedReceipt.transactionRef}
                </span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-slate-100">
                <span className="text-slate-500">Campaign Title:</span>
                <span className="font-semibold text-slate-900 text-right max-w-xs truncate">
                  {selectedReceipt.campaignTitle}
                </span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-slate-100">
                <span className="text-slate-500">Backer Name:</span>
                <span className="font-medium text-slate-800">{selectedReceipt.backerName}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-slate-100">
                <span className="text-slate-500">Payment Channel:</span>
                <span className="font-medium text-slate-800">{selectedReceipt.paymentMethod}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-slate-100">
                <span className="text-slate-500">Reward Tier:</span>
                <span className="font-medium text-slate-800">{selectedReceipt.rewardTier || 'Community Supporter'}</span>
              </div>
              <div className="flex justify-between py-1.5">
                <span className="text-slate-500">Timestamp:</span>
                <span className="font-medium text-slate-800">
                  {new Date(selectedReceipt.createdAt).toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            <div className="p-3 bg-teal-50/60 rounded-xl border border-teal-100 flex items-center gap-2 text-[11px] text-teal-800">
              <ShieldCheck className="w-4 h-4 text-teal-600 shrink-0" />
              <span>Verified under VentureSeed Digital Escrow sandbox rules.</span>
            </div>

            <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
              <Button variant="secondary" size="sm" icon={Printer} onClick={handlePrint}>
                Print
              </Button>
              <Button variant="teal" size="sm" icon={Download} onClick={handleDownload}>
                Download
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
