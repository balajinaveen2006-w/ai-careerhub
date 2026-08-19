import React, { useState } from 'react';
import { User, Mail, Briefcase, Link2, Github, Linkedin, Globe, Save, CheckCircle2 } from 'lucide-react';
import { Card, CardHeader, CardTitle } from '../../components/common/Card';
import { Input } from '../../components/common/Input';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { useAuth } from '../../context/AuthContext';
import { authService } from '../../services/authService';
import { toast } from 'sonner';

export function ProfilePage() {
  const { user, updateUser } = useAuth();
  const [loading, setLoading] = useState(false);
  const [newSkill, setNewSkill] = useState('');

  const [formData, setFormData] = useState({
    name: user?.name || 'Alex Morgan',
    email: user?.email || 'alex.morgan@example.com',
    targetRole: user?.targetRole || 'Frontend Engineer',
    experienceLevel: user?.experienceLevel || 'Mid',
    bio: user?.bio || 'Passionate frontend developer crafting exceptional web experiences.',
    skills: user?.skills || ['React', 'JavaScript', 'Tailwind CSS', 'TypeScript', 'Node.js', 'REST APIs'],
    links: {
      github: user?.links?.github || 'https://github.com',
      linkedin: user?.links?.linkedin || 'https://linkedin.com',
      portfolio: user?.links?.portfolio || 'https://alexmorgan.dev',
    },
  });

  const handleAddSkill = (e) => {
    e.preventDefault();
    if (newSkill.trim() && !formData.skills.includes(newSkill.trim())) {
      setFormData({ ...formData, skills: [...formData.skills, newSkill.trim()] });
      setNewSkill('');
    }
  };

  const handleRemoveSkill = (skillToRemove) => {
    setFormData({
      ...formData,
      skills: formData.skills.filter((s) => s !== skillToRemove),
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await authService.updateProfile(formData);
      updateUser(formData);
      toast.success('Profile updated successfully!');
    } catch (err) {
      toast.error('Failed to update profile.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
          Developer Profile & Target Roles
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Manage your personal details, portfolio links, and technical skill tags.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6 max-w-4xl">
        {/* Personal Details */}
        <Card className="space-y-4">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="w-5 h-5 text-brand-600" /> Basic Information
            </CardTitle>
          </CardHeader>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Full Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
            <Input
              label="Email Address"
              type="email"
              disabled
              value={formData.email}
              helperText="Email address cannot be modified"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Target Role"
              value={formData.targetRole}
              onChange={(e) => setFormData({ ...formData, targetRole: e.target.value })}
            />

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                Experience Level
              </label>
              <select
                value={formData.experienceLevel}
                onChange={(e) => setFormData({ ...formData, experienceLevel: e.target.value })}
                className="bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-800 rounded-xl p-2.5 text-sm text-slate-900 dark:text-slate-100"
              >
                <option value="Entry">Entry Level (0-2 yrs)</option>
                <option value="Mid">Mid Level (2-5 yrs)</option>
                <option value="Senior">Senior Level (5+ yrs)</option>
              </select>
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
              Professional Summary / Bio
            </label>
            <textarea
              rows={3}
              className="bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-800 rounded-xl p-3 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-brand-500"
              value={formData.bio}
              onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
            />
          </div>
        </Card>

        {/* Technical Skills Manager */}
        <Card className="space-y-4">
          <CardHeader>
            <CardTitle>Technical Skills Tags</CardTitle>
          </CardHeader>

          <div className="flex gap-2">
            <Input
              placeholder="Add skill (e.g. Next.js, GraphQL)..."
              value={newSkill}
              onChange={(e) => setNewSkill(e.target.value)}
            />
            <Button onClick={handleAddSkill} variant="secondary">
              Add
            </Button>
          </div>

          <div className="flex flex-wrap gap-2 pt-2">
            {formData.skills.map((skill, index) => (
              <span
                key={index}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-brand-50 text-brand-700 dark:bg-brand-950 dark:text-brand-300 border border-brand-200 dark:border-brand-800"
              >
                {skill}
                <button
                  type="button"
                  onClick={() => handleRemoveSkill(skill)}
                  className="hover:text-rose-500 font-bold ml-1"
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        </Card>

        {/* Social / Portfolio Links */}
        <Card className="space-y-4">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Link2 className="w-5 h-5 text-brand-600" /> Portfolio & Social Profiles
            </CardTitle>
          </CardHeader>

          <div className="space-y-3">
            <Input
              label="GitHub URL"
              icon={Github}
              value={formData.links.github}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  links: { ...formData.links, github: e.target.value },
                })
              }
            />
            <Input
              label="LinkedIn Profile"
              icon={Linkedin}
              value={formData.links.linkedin}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  links: { ...formData.links, linkedin: e.target.value },
                })
              }
            />
            <Input
              label="Personal Portfolio Website"
              icon={Globe}
              value={formData.links.portfolio}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  links: { ...formData.links, portfolio: e.target.value },
                })
              }
            />
          </div>
        </Card>

        <div className="flex justify-end">
          <Button type="submit" variant="primary" size="lg" isLoading={loading} icon={Save}>
            Save Profile Changes
          </Button>
        </div>
      </form>
    </div>
  );
}
