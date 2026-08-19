import React, { useState } from 'react';
import { Settings as SettingsIcon, Sun, Moon, Lock, Bell, Trash2, ShieldAlert } from 'lucide-react';
import { Card, CardHeader, CardTitle } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { Input } from '../../components/common/Input';
import { Modal } from '../../components/common/Modal';
import { useTheme } from '../../context/ThemeContext';
import { toast } from 'sonner';

export function SettingsPage() {
  const { theme, setTheme } = useTheme();
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [weeklyDigest, setWeeklyDigest] = useState(true);

  const [passwords, setPasswords] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  const handlePasswordChange = (e) => {
    e.preventDefault();
    if (passwords.newPassword !== passwords.confirmPassword) {
      toast.error('New passwords do not match!');
      return;
    }
    if (passwords.newPassword.length < 6) {
      toast.error('Password must be at least 6 characters long.');
      return;
    }
    toast.success('Password updated successfully!');
    setPasswords({ currentPassword: '', newPassword: '', confirmPassword: '' });
  };

  const handleDeleteAccount = () => {
    toast.error('Account deletion functionality disabled in demo environment.');
    setIsDeleteModalOpen(false);
  };

  return (
    <div className="space-y-8 max-w-4xl">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
          Account & App Settings
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Customize interface themes, email preferences, and password security.
        </p>
      </div>

      {/* Theme Preference */}
      <Card className="space-y-4">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sun className="w-5 h-5 text-brand-600" /> Interface Theme
          </CardTitle>
        </CardHeader>
        <div className="grid grid-cols-3 gap-4">
          <button
            onClick={() => setTheme('light')}
            className={`p-4 rounded-2xl border text-center font-medium text-sm transition-all ${
              theme === 'light'
                ? 'border-brand-500 bg-brand-50/50 text-brand-700 dark:bg-brand-950 dark:text-brand-300 ring-2 ring-brand-500'
                : 'border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
            }`}
          >
            Light Mode
          </button>
          <button
            onClick={() => setTheme('dark')}
            className={`p-4 rounded-2xl border text-center font-medium text-sm transition-all ${
              theme === 'dark'
                ? 'border-brand-500 bg-brand-50/50 text-brand-700 dark:bg-brand-950 dark:text-brand-300 ring-2 ring-brand-500'
                : 'border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
            }`}
          >
            Dark Mode
          </button>
          <button
            onClick={() => setTheme('system')}
            className={`p-4 rounded-2xl border text-center font-medium text-sm transition-all ${
              theme === 'system'
                ? 'border-brand-500 bg-brand-50/50 text-brand-700 dark:bg-brand-950 dark:text-brand-300 ring-2 ring-brand-500'
                : 'border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
            }`}
          >
            System Default
          </button>
        </div>
      </Card>

      {/* Notification Settings */}
      <Card className="space-y-4">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="w-5 h-5 text-brand-600" /> Notifications & Alerts
          </CardTitle>
        </CardHeader>

        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40">
            <div>
              <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                New Job Match Alerts
              </p>
              <p className="text-xs text-slate-500">Receive emails for jobs matching over 85% compatibility</p>
            </div>
            <input
              type="checkbox"
              checked={emailAlerts}
              onChange={() => setEmailAlerts(!emailAlerts)}
              className="w-4 h-4 text-brand-600 rounded focus:ring-brand-500"
            />
          </div>

          <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40">
            <div>
              <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                Weekly Application Digest
              </p>
              <p className="text-xs text-slate-500">Summary of interview rates and pending actions</p>
            </div>
            <input
              type="checkbox"
              checked={weeklyDigest}
              onChange={() => setWeeklyDigest(!weeklyDigest)}
              className="w-4 h-4 text-brand-600 rounded focus:ring-brand-500"
            />
          </div>
        </div>
      </Card>

      {/* Password Change */}
      <Card className="space-y-4">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Lock className="w-5 h-5 text-brand-600" /> Change Security Password
          </CardTitle>
        </CardHeader>

        <form onSubmit={handlePasswordChange} className="space-y-4">
          <Input
            label="Current Password"
            type="password"
            value={passwords.currentPassword}
            onChange={(e) => setPasswords({ ...passwords, currentPassword: e.target.value })}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="New Password"
              type="password"
              value={passwords.newPassword}
              onChange={(e) => setPasswords({ ...passwords, newPassword: e.target.value })}
            />
            <Input
              label="Confirm New Password"
              type="password"
              value={passwords.confirmPassword}
              onChange={(e) => setPasswords({ ...passwords, confirmPassword: e.target.value })}
            />
          </div>
          <Button type="submit" variant="outline" size="md">
            Update Password
          </Button>
        </form>
      </Card>

      {/* Danger Zone */}
      <Card className="border-rose-200 dark:border-rose-900/50 bg-rose-50/20 dark:bg-rose-950/10 space-y-4">
        <CardHeader>
          <CardTitle className="text-rose-600 dark:text-rose-400 flex items-center gap-2">
            <ShieldAlert className="w-5 h-5" /> Danger Zone
          </CardTitle>
        </CardHeader>

        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Delete Account & Resume Data
            </p>
            <p className="text-xs text-slate-500">Permanently delete your profile and application history.</p>
          </div>
          <Button variant="danger" size="sm" icon={Trash2} onClick={() => setIsDeleteModalOpen(true)}>
            Delete Account
          </Button>
        </div>
      </Card>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        title="Confirm Account Deletion"
      >
        <div className="space-y-4">
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Are you sure you want to delete your AI CareerHub account? This action cannot be undone.
          </p>
          <div className="flex justify-end gap-3 pt-2">
            <Button variant="outline" onClick={() => setIsDeleteModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="danger" onClick={handleDeleteAccount}>
              Confirm Delete
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
