import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, FileText, UploadCloud, CheckCircle2, Sparkles, RefreshCw } from 'lucide-react';
import { Card, Badge, SectionTitle, Button } from '../design/ui';
import { jobs } from '../lib/mock-data';
import { cn } from '../lib/utils';
import type { ApplicationStage, JobPosting, Tone } from '../types';

const stageTone: Record<ApplicationStage, Tone> = { saved: 'neutral', applied: 'accent', interviewing: 'warn', offer: 'success' };
const stageLabel: Record<ApplicationStage, string> = { saved: 'Saved', applied: 'Applied', interviewing: 'Interviewing', offer: 'Offer' };

const prompts = [
  'Tell me about a time you resolved a conflict within a team.',
  'Describe a project you shipped end to end. What broke, and how did you fix it?',
  'Why this role, and why now?',
  'Walk me through how you prioritize when everything feels urgent.',
];

export function Career() {
  const [uploadPct, setUploadPct] = useState<number | null>(null);
  const [uploaded, setUploaded] = useState(false);
  const [prompt, setPrompt] = useState(prompts[0]);
  const [answer, setAnswer] = useState('');

  const simulateUpload = () => {
    setUploaded(false);
    setUploadPct(0);
    const t = setInterval(() => {
      setUploadPct((p) => {
        if (p === null) return p;
        if (p >= 100) { clearInterval(t); setUploaded(true); return 100; }
        return Math.min(100, p + 8);
      });
    }, 90);
  };

  return (
    <div className="space-y-6">
      <SectionTitle title="Career portal" subtitle="Track applications, prep, and your resume" />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {/* Job board */}
        <div className="space-y-4 lg:col-span-2">
          {jobs.map((j) => <JobCard key={j.id} job={j} />)}
        </div>

        {/* Resume + interview */}
        <div className="space-y-4">
          <Card className="p-5">
            <h3 className="font-display text-base font-600 text-ink">Resume</h3>
            <div
              className={cn('mt-3 flex flex-col items-center justify-center gap-2 rounded-lg border border-dashed px-4 py-8 text-center transition-colors', uploaded ? 'border-success/40 bg-success/5' : 'border-line')}
            >
              {uploaded ? (
                <>
                  <CheckCircle2 size={26} className="text-success" />
                  <p className="text-sm font-medium text-ink">resume_2026.pdf</p>
                  <p className="text-xs text-ink-muted">Validated · 218 KB</p>
                </>
              ) : uploadPct !== null ? (
                <>
                  <FileText size={26} className="text-accent" />
                  <div className="mt-1 h-1.5 w-full max-w-[180px] overflow-hidden rounded-full bg-canvas">
                    <motion.div className="h-full rounded-full bg-accent" animate={{ width: `${uploadPct}%` }} />
                  </div>
                  <p className="font-mono text-xs tabular text-ink-muted">{uploadPct}%</p>
                </>
              ) : (
                <>
                  <UploadCloud size={26} className="text-ink-soft" />
                  <p className="text-sm text-ink-muted">Drag & drop or browse</p>
                </>
              )}
            </div>
            <Button variant="secondary" size="sm" className="mt-3 w-full" onClick={simulateUpload}>
              {uploaded ? 'Replace file' : 'Upload resume'}
            </Button>
          </Card>

          <Card className="p-5">
            <div className="flex items-center justify-between">
              <h3 className="flex items-center gap-1.5 font-display text-base font-600 text-ink"><Sparkles size={16} className="text-accent" /> Mock interview</h3>
              <button onClick={() => setPrompt(prompts[Math.floor(Math.random() * prompts.length)])} className="text-ink-soft hover:text-accent" aria-label="New question"><RefreshCw size={15} /></button>
            </div>
            <p className="mt-3 rounded-lg bg-canvas p-3 text-sm text-ink">{prompt}</p>
            <textarea
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              placeholder="Draft your answer…"
              rows={4}
              className="mt-3 w-full resize-none rounded-lg border border-line bg-surface p-3 text-sm text-ink placeholder:text-ink-soft focus:border-accent"
            />
            <p className="mt-1.5 text-xs text-ink-muted">{answer.trim() ? `${answer.trim().split(/\s+/).length} words` : 'Aim for a 60–90 second answer.'}</p>
          </Card>
        </div>
      </div>
    </div>
  );
}

function JobCard({ job }: { job: JobPosting }) {
  return (
    <Card className="p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-display text-base font-600 text-ink">{job.role}</h3>
          <p className="mt-0.5 text-sm text-ink-muted">{job.company}</p>
        </div>
        <Badge tone={stageTone[job.stage]}>{stageLabel[job.stage]}</Badge>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-ink-muted">
        <span className="flex items-center gap-1"><MapPin size={14} /> {job.location}</span>
        <span className="font-mono tabular">৳{job.salaryLow.toLocaleString('en-US')}–{job.salaryHigh.toLocaleString('en-US')}/mo</span>
      </div>
    </Card>
  );
}
