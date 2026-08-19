import React, { useState, useEffect } from 'react';
import {
  Kanban,
  Plus,
  Building,
  Calendar,
  DollarSign,
  FileText,
  Trash2,
  Edit2,
  ExternalLink,
  GripVertical,
} from 'lucide-react';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { Modal } from '../../components/common/Modal';
import { Input } from '../../components/common/Input';
import { Skeleton } from '../../components/common/Skeleton';
import { applicationService } from '../../services/applicationService';
import { toast } from 'sonner';

const COLUMNS = ['Applied', 'Shortlisted', 'Interview', 'Offer', 'Rejected'];

const columnStyles = {
  Applied: 'border-t-brand-500 bg-brand-50/20 dark:bg-brand-950/10',
  Shortlisted: 'border-t-purple-500 bg-purple-50/20 dark:bg-purple-950/10',
  Interview: 'border-t-amber-500 bg-amber-50/20 dark:bg-amber-950/10',
  Offer: 'border-t-emerald-500 bg-emerald-50/20 dark:bg-emerald-950/10',
  Rejected: 'border-t-rose-500 bg-rose-50/20 dark:bg-rose-950/10',
};

export function ApplicationsPage() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentApp, setCurrentApp] = useState(null);
  const [draggedAppId, setDraggedAppId] = useState(null);
  const [dragOverColumn, setDragOverColumn] = useState(null);

  // Form state
  const [formData, setFormData] = useState({
    company: '',
    jobTitle: '',
    status: 'Applied',
    appliedDate: new Date().toISOString().split('T')[0],
    salaryOffered: '',
    jobUrl: '',
    notes: '',
    interviewDate: '',
  });

  useEffect(() => {
    loadApplications();
  }, []);

  async function loadApplications() {
    setLoading(true);
    try {
      const data = await applicationService.getApplications();
      setApplications(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  const handleOpenAddModal = () => {
    setCurrentApp(null);
    setFormData({
      company: '',
      jobTitle: '',
      status: 'Applied',
      appliedDate: new Date().toISOString().split('T')[0],
      salaryOffered: '',
      jobUrl: '',
      notes: '',
      interviewDate: '',
    });
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (app) => {
    setCurrentApp(app);
    setFormData({
      company: app.company,
      jobTitle: app.jobTitle,
      status: app.status,
      appliedDate: app.appliedDate,
      salaryOffered: app.salaryOffered || '',
      jobUrl: app.jobUrl || '',
      notes: app.notes || '',
      interviewDate: app.interviewDates?.[0] || '',
    });
    setIsModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!formData.company || !formData.jobTitle) {
      toast.error('Company and Job Title are required.');
      return;
    }

    try {
      if (currentApp) {
        await applicationService.updateApplication(currentApp._id, formData);
        setApplications((prev) =>
          prev.map((item) => (item._id === currentApp._id ? { ...item, ...formData } : item))
        );
        toast.success('Application details updated.');
      } else {
        const created = await applicationService.createApplication(formData);
        setApplications((prev) => [...prev, created]);
        toast.success('New application logged to Kanban.');
      }
      setIsModalOpen(false);
    } catch (err) {
      toast.error('Failed to save application.');
    }
  };

  const handleStatusChange = async (appId, newStatus) => {
    setApplications((prev) =>
      prev.map((app) => (app._id === appId ? { ...app, status: newStatus } : app))
    );
    await applicationService.updateApplication(appId, { status: newStatus });
    toast.success(`Application stage updated to ${newStatus}`);
  };

  const handleDelete = async (appId) => {
    if (window.confirm('Delete application record?')) {
      setApplications((prev) => prev.filter((app) => app._id !== appId));
      await applicationService.deleteApplication(appId);
      toast.success('Application removed.');
    }
  };

  // DRAG & DROP HANDLERS
  const handleDragStart = (e, appId) => {
    setDraggedAppId(appId);
    e.dataTransfer.setData('text/plain', appId);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e, colName) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    if (dragOverColumn !== colName) {
      setDragOverColumn(colName);
    }
  };

  const handleDragLeave = (e, colName) => {
    e.preventDefault();
    if (dragOverColumn === colName) {
      setDragOverColumn(null);
    }
  };

  const handleDrop = async (e, targetColumn) => {
    e.preventDefault();
    setDragOverColumn(null);
    const appId = e.dataTransfer.getData('text/plain') || draggedAppId;

    if (appId) {
      const app = applications.find((a) => a._id === appId);
      if (app && app.status !== targetColumn) {
        await handleStatusChange(appId, targetColumn);
      }
    }
    setDraggedAppId(null);
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-20 w-full" />
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <Skeleton className="h-96" />
          <Skeleton className="h-96" />
          <Skeleton className="h-96" />
          <Skeleton className="h-96" />
          <Skeleton className="h-96" />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            Application Tracker (Kanban)
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Drag & drop application cards between stage columns or update status using the controls.
          </p>
        </div>
        <Button onClick={handleOpenAddModal} variant="primary" size="md" icon={Plus}>
          Add Application
        </Button>
      </div>

      {/* KANBAN COLUMNS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 overflow-x-auto pb-6">
        {COLUMNS.map((colName) => {
          const colApps = applications.filter((a) => a.status === colName);
          const isTarget = dragOverColumn === colName;

          return (
            <div
              key={colName}
              onDragOver={(e) => handleDragOver(e, colName)}
              onDragLeave={(e) => handleDragLeave(e, colName)}
              onDrop={(e) => handleDrop(e, colName)}
              className={`bg-slate-100/70 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-2xl p-3.5 space-y-3 min-h-[520px] border-t-4 transition-all duration-200 ${
                columnStyles[colName]
              } ${isTarget ? 'ring-2 ring-brand-500 bg-brand-50/40 dark:bg-brand-950/30 scale-[1.01]' : ''}`}
            >
              {/* Column Header */}
              <div className="flex items-center justify-between px-1">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                  {colName}
                </span>
                <span className="w-5 h-5 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold flex items-center justify-center">
                  {colApps.length}
                </span>
              </div>

              {/* Cards in column */}
              <div className="space-y-3 min-h-[440px]">
                {colApps.map((app) => (
                  <div
                    key={app._id}
                    draggable
                    onDragStart={(e) => handleDragStart(e, app._id)}
                    className="cursor-grab active:cursor-grabbing group"
                  >
                    <Card className="p-4 space-y-3 shadow-xs hover:shadow-md transition-all duration-200 border-slate-200/90 dark:border-slate-800">
                      <div className="flex justify-between items-start">
                        <div className="flex items-start gap-1.5">
                          <GripVertical className="w-3.5 h-3.5 text-slate-300 dark:text-slate-600 mt-1 group-hover:text-brand-500 shrink-0" />
                          <div>
                            <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                              {app.jobTitle}
                            </h4>
                            <p className="text-xs font-semibold text-brand-600 dark:text-brand-400">
                              {app.company}
                            </p>
                          </div>
                        </div>
                        <div className="flex gap-1 text-slate-400">
                          <button
                            onClick={() => handleOpenEditModal(app)}
                            className="p-1 hover:text-slate-600 dark:hover:text-slate-200"
                            title="Edit"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDelete(app._id)}
                            className="p-1 hover:text-rose-500"
                            title="Delete"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      <div className="space-y-1 text-[11px] text-slate-500 dark:text-slate-400 pl-5">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-3 h-3 text-slate-400" /> Applied {app.appliedDate}
                        </div>
                        {app.salaryOffered && (
                          <div className="flex items-center gap-1">
                            <DollarSign className="w-3 h-3 text-slate-400" /> ${app.salaryOffered.toLocaleString()}
                          </div>
                        )}
                      </div>

                      {app.notes && (
                        <p className="text-[11px] text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-slate-800/60 p-2 rounded-lg line-clamp-2">
                          {app.notes}
                        </p>
                      )}

                      {/* Dropdown status selector */}
                      <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
                        <select
                          value={app.status}
                          onChange={(e) => handleStatusChange(app._id, e.target.value)}
                          className="w-full bg-slate-50 dark:bg-slate-800 text-[11px] font-medium border border-slate-200 dark:border-slate-700 rounded-lg p-1.5 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-1 focus:ring-brand-500"
                        >
                          {COLUMNS.map((stage) => (
                            <option key={stage} value={stage}>
                              Move to {stage}
                            </option>
                          ))}
                        </select>
                      </div>
                    </Card>
                  </div>
                ))}

                {colApps.length === 0 && (
                  <div className="h-32 border-2 border-dashed border-slate-200 dark:border-slate-800/60 rounded-xl flex items-center justify-center text-xs text-slate-400">
                    Drop card here
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* ADD / EDIT APPLICATION MODAL */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={currentApp ? 'Edit Application Record' : 'Log New Application'}
      >
        <form onSubmit={handleSave} className="space-y-4">
          <Input
            label="Company Name"
            required
            value={formData.company}
            onChange={(e) => setFormData({ ...formData, company: e.target.value })}
          />

          <Input
            label="Job Title"
            required
            value={formData.jobTitle}
            onChange={(e) => setFormData({ ...formData, jobTitle: e.target.value })}
          />

          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                Pipeline Stage
              </label>
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                className="bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-800 rounded-xl p-2.5 text-sm text-slate-900 dark:text-slate-100"
              >
                {COLUMNS.map((stage) => (
                  <option key={stage} value={stage}>
                    {stage}
                  </option>
                ))}
              </select>
            </div>

            <Input
              label="Applied Date"
              type="date"
              value={formData.appliedDate}
              onChange={(e) => setFormData({ ...formData, appliedDate: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Target Salary ($)"
              type="number"
              value={formData.salaryOffered}
              onChange={(e) => setFormData({ ...formData, salaryOffered: e.target.value })}
            />

            <Input
              label="Interview Date"
              type="date"
              value={formData.interviewDate}
              onChange={(e) => setFormData({ ...formData, interviewDate: e.target.value })}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
              Notes & Feedback
            </label>
            <textarea
              rows={3}
              className="bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-800 rounded-xl p-3 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-brand-500"
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              placeholder="e.g. Technical round scheduled with Lead Architect..."
            />
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <Button variant="outline" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              Save Application
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
