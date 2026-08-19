import React, { useState, useEffect } from 'react';
import {
  Upload,
  FileText,
  Trash2,
  Download,
  RefreshCw,
  CheckCircle2,
  Sparkles,
  Briefcase,
  GraduationCap,
  FolderGit2,
  Award,
} from 'lucide-react';
import { Card, CardHeader, CardTitle } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { Skeleton } from '../../components/common/Skeleton';
import { resumeService } from '../../services/resumeService';
import { toast } from 'sonner';

export function ResumePage() {
  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [dragActive, setDragActive] = useState(false);

  useEffect(() => {
    async function loadResume() {
      try {
        const data = await resumeService.getActiveResume();
        setResume(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    loadResume();
  }, []);

  const handleFileUpload = async (file) => {
    if (!file) return;

    if (file.type !== 'application/pdf') {
      toast.error('Only PDF document formats are supported.');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error('File size exceeds maximum 5MB limit.');
      return;
    }

    setUploading(true);
    setProgress(10);

    try {
      const data = await resumeService.uploadResume(file, (percent) => setProgress(percent));
      setResume(data);
      toast.success('Resume parsed and analyzed successfully!');
    } catch (err) {
      toast.error('Failed to parse PDF resume.');
    } finally {
      setUploading(false);
      setProgress(0);
    }
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileUpload(e.dataTransfer.files[0]);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this resume?')) {
      await resumeService.deleteResume(resume._id);
      setResume(null);
      toast.success('Resume record deleted.');
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-40 w-full" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            Resume Management
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Upload your PDF resume to extract structured data and calculate ATS compatibility.
          </p>
        </div>
      </div>

      {/* UPLOADER DROPZONE */}
      <div
        onDragEnter={handleDrag}
        onDragOver={handleDrag}
        onDragLeave={handleDrag}
        onDrop={handleDrop}
        className={`border-2 border-dashed rounded-3xl p-8 text-center transition-all duration-200 ${
          dragActive
            ? 'border-brand-500 bg-brand-50/50 dark:bg-brand-950/40'
            : 'border-slate-300 dark:border-slate-800 bg-white dark:bg-slate-900'
        }`}
      >
        <div className="max-w-md mx-auto space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-brand-50 dark:bg-brand-950/80 text-brand-600 dark:text-brand-400 flex items-center justify-center mx-auto">
            <Upload className="w-7 h-7" />
          </div>
          <div>
            <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              Drag & Drop your resume (PDF)
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Supports standard ATS PDF formats up to 5MB
            </p>
          </div>

          {uploading ? (
            <div className="space-y-2 max-w-xs mx-auto">
              <div className="w-full bg-slate-200 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-brand-600 h-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <span className="text-xs font-semibold text-brand-600 dark:text-brand-400">
                Parsing PDF content... {progress}%
              </span>
            </div>
          ) : (
            <label className="inline-block">
              <input
                type="file"
                accept="application/pdf"
                className="hidden"
                onChange={(e) => handleFileUpload(e.target.files[0])}
              />
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white font-medium text-sm rounded-xl cursor-pointer shadow-sm">
                Browse Files
              </span>
            </label>
          )}
        </div>
      </div>

      {/* EXTRACTED RESUME DETAILS VIEW */}
      {resume && (
        <div className="space-y-6">
          {/* Header Metadata Card */}
          <Card>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4 mb-6">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-brand-50 dark:bg-brand-950 text-brand-600 rounded-2xl">
                  <FileText className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    {resume.fileName}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Uploaded {new Date(resume.uploadedAt).toLocaleDateString()}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Badge variant="brand">{resume.analysis?.overallScore || 86}% ATS Score</Badge>
                <Button variant="outline" size="sm" icon={Trash2} onClick={handleDelete} className="text-red-500 hover:bg-red-50 dark:hover:bg-red-950/40">
                  Delete
                </Button>
              </div>
            </div>

            {/* Extracted Sections Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Extracted Skills */}
              <div className="space-y-3">
                <h4 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-brand-500" /> Extracted Technical Skills
                </h4>
                <div className="flex flex-wrap gap-2">
                  {resume.parsedData?.skills?.map((skill, i) => (
                    <Badge key={i} variant="neutral">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Education */}
              <div className="space-y-3">
                <h4 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                  <GraduationCap className="w-4 h-4 text-brand-500" /> Education History
                </h4>
                {resume.parsedData?.education?.map((edu, i) => (
                  <div key={i} className="p-3 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-100 dark:border-slate-800">
                    <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">{edu.degree}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{edu.institution} ({edu.year})</p>
                  </div>
                ))}
              </div>

              {/* Experience */}
              <div className="space-y-3 md:col-span-2">
                <h4 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Briefcase className="w-4 h-4 text-brand-500" /> Work Experience
                </h4>
                <div className="space-y-3">
                  {resume.parsedData?.experience?.map((exp, i) => (
                    <div key={i} className="p-4 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-100 dark:border-slate-800 space-y-1">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-bold text-slate-900 dark:text-slate-100">{exp.role}</span>
                        <span className="text-xs text-slate-500 font-medium">{exp.duration}</span>
                      </div>
                      <p className="text-xs font-medium text-brand-600 dark:text-brand-400">{exp.company}</p>
                      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed pt-1">{exp.summary}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Projects */}
              <div className="space-y-3 md:col-span-2">
                <h4 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                  <FolderGit2 className="w-4 h-4 text-brand-500" /> Parsed Projects
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {resume.parsedData?.projects?.map((proj, i) => (
                    <div key={i} className="p-3.5 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-100 dark:border-slate-800 space-y-2">
                      <h5 className="text-sm font-bold text-slate-900 dark:text-slate-100">{proj.title}</h5>
                      <p className="text-xs text-slate-600 dark:text-slate-400 leading-normal">{proj.description}</p>
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {proj.techStack?.map((t, idx) => (
                          <span key={idx} className="text-[10px] px-2 py-0.5 rounded-md bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 font-mono border border-slate-200 dark:border-slate-800">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
