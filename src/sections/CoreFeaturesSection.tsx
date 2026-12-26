import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BarChart3,
  Bot,
  CalendarCheck2,
  Check,
  CheckCircle2,
  Clock,
  FileSpreadsheet,
  Lock,
  ScanFace,
  Send,
  ShieldCheck,
  Sparkles,
  Video,
} from 'lucide-react';
import { SectionHeader, ViewfinderBrackets } from '../components/SynoraBrand';
import { VERIFIED_COURSES } from '../data/synoraData';

interface PlannerTask {
  id: string;
  title: string;
  type: 'Lecture' | 'Assignment' | 'Study' | 'Quiz';
  priority: 'High' | 'Medium' | 'Low';
  duration: string;
  due: string;
  done: boolean;
  source: 'AI Sync' | 'Auto-Lecture';
}

const INITIAL_PLANNER: PlannerTask[] = [
  {
    id: 'lk-1',
    title: 'DSA Lecture — Hall A-101',
    type: 'Lecture',
    priority: 'Medium',
    duration: '90 min',
    due: 'Today, 10:00 AM',
    done: true,
    source: 'Auto-Lecture',
  },
  {
    id: 'tk-1',
    title: 'Review Binary Trees & Graph Traversal',
    type: 'Study',
    priority: 'High',
    duration: '60 min',
    due: 'Today, 6:00 PM',
    done: false,
    source: 'AI Sync',
  },
  {
    id: 'lk-2',
    title: 'DBA Lab — Lab B-204',
    type: 'Lecture',
    priority: 'Medium',
    duration: '90 min',
    due: 'Tomorrow, 12:00 PM',
    done: false,
    source: 'Auto-Lecture',
  },
];

const QUICK_PROMPTS = [
  'Finish DBA normalization assignment by Thursday high priority, 90 min',
  'Prepare for DSA Quiz on graphs tomorrow evening, 45 min',
  'Implement BFS adjacency list in Python this weekend, 60 min',
];

const FACE_ANGLES = [
  { num: '01', name: 'Front View', tip: 'Look straight at the camera with even lighting' },
  { num: '02', name: 'Slight Left', tip: 'Turn head 15–20° left keeping eyes visible' },
  { num: '03', name: 'Slight Right', tip: 'Turn head 15–20° right without occlusion' },
  { num: '04', name: 'Slight Up', tip: 'Raise chin slightly for upper facial geometry' },
  { num: '05', name: 'Slight Down', tip: 'Lower chin slightly to complete depth coverage' },
];

export const CoreFeaturesSection: React.FC = () => {
  // 1. Live Monitor + Presence Duration State
  const [selectedHallIdx, setSelectedHallIdx] = useState(0);
  const [presenceMinutes, setPresenceMinutes] = useState(74);
  const sessionDuration = 90;
  const presencePct = Math.round((presenceMinutes / sessionDuration) * 100);
  const attendanceStatus =
    presencePct >= 75 ? 'Present' : presencePct >= 50 ? 'Late' : 'Absent';

  // 2. Face ID State
  const [activeAngle, setActiveAngle] = useState(0);

  // 3. AI Assistant + Live Connected Planner State
  const [prompt, setPrompt] = useState(QUICK_PROMPTS[0]);
  const [extracted, setExtracted] = useState({
    title: 'DBA Normalization & Indexing Assignment',
    type: 'Assignment' as PlannerTask['type'],
    priority: 'High' as PlannerTask['priority'],
    duration: '90 min',
    due: 'Thursday, 11:59 PM',
    subtasks: ['Review 3NF & BCNF rules', 'Draft ERD schema updates', 'Verify index execution plan'],
  });
  const [plannerTasks, setPlannerTasks] = useState<PlannerTask[]>(INITIAL_PLANNER);
  const [syncFlash, setSyncFlash] = useState(false);

  const parsePrompt = (input: string) => {
    setPrompt(input);
    const lower = input.toLowerCase();
    const isQuiz = lower.includes('quiz') || lower.includes('exam');
    const isStudy = lower.includes('review') || lower.includes('prepare');
    const priority: PlannerTask['priority'] = lower.includes('high') || lower.includes('urgent')
      ? 'High'
      : lower.includes('low')
        ? 'Low'
        : 'Medium';
    const durMatch = input.match(/(\d+)\s*(min|m|hr|hour)/i);
    const duration = durMatch
      ? `${durMatch[1]} ${durMatch[2].toLowerCase().startsWith('h') ? 'hr' : 'min'}`
      : '60 min';
    const cleanTitle = input
      .replace(/\b(high|low|medium)\s*priority\b/gi, '')
      .replace(/,?\s*\d+\s*(min|m|hr|hour)s?/gi, '')
      .trim()
      .replace(/^./, (c) => c.toUpperCase());

    setExtracted({
      title: cleanTitle || 'Structured Academic Task',
      type: isQuiz ? 'Quiz' : isStudy ? 'Study' : 'Assignment',
      priority,
      duration,
      due: lower.includes('tomorrow')
        ? 'Tomorrow, 8:00 PM'
        : lower.includes('thursday')
          ? 'Thursday, 11:59 PM'
          : 'This Week',
      subtasks: isQuiz
        ? ['Summarize key lecture slides', 'Solve 5 practice problems', 'Self-test weak topics']
        : ['Outline requirements', 'Complete core implementation', 'Final review before submit'],
    });
  };

  const approveToPlanner = () => {
    const newTask: PlannerTask = {
      id: `ai-${Date.now()}`,
      title: extracted.title,
      type: extracted.type,
      priority: extracted.priority,
      duration: extracted.duration,
      due: extracted.due,
      done: false,
      source: 'AI Sync',
    };
    setPlannerTasks((prev) => [newTask, ...prev]);
    setSyncFlash(true);
    setTimeout(() => setSyncFlash(false), 1800);
  };

  const toggleTask = (id: string) => {
    setPlannerTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  const currentCourse = VERIFIED_COURSES[selectedHallIdx];
  const completedCount = useMemo(() => plannerTasks.filter((t) => t.done).length, [plannerTasks]);

  return (
    <section id="features" className="relative px-4 py-24 sm:px-8 lg:px-12 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          number="05"
          eyebrow="Core Intelligent Features"
          title={
            <>
              Interactive intelligence built for{' '}
              <span className="synora-text-accent">real university days.</span>
            </>
          }
          subtitle="Explore interactive frontend simulations of SYNORA’s flagship capabilities — from continuous attendance verification and 5-angle Face ID registration to AI task extraction synced live with the Study Planner."
        />

        <div className="mt-14 space-y-8">
          {/* FEATURE A: Live Classroom Monitor & Continuous Attendance */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.65 }}
            className="synora-glass-elevated grid gap-8 overflow-hidden rounded-[28px] p-6 sm:p-8 lg:grid-cols-12"
          >
            <div className="lg:col-span-7" data-cursor="hero">
              <div className="relative overflow-hidden rounded-2xl border border-[var(--border-glass)]">
                <img
                  src="/assets/brand/synora-image-auth.jpg"
                  alt="SYNORA Live Classroom Monitor Preview"
                  className="h-64 w-full object-cover sm:h-80 lg:h-[360px]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050d1a]/92 via-[#050d1a]/25 to-[#050d1a]/30" />

                {/* Corner brackets + scanline */}
                <ViewfinderBrackets color="#2DD4BF" size="lg" className="m-3 opacity-85" />
                <div
                  className="animate-scanline absolute right-4 left-4 h-[2px]"
                  style={{
                    background: 'linear-gradient(90deg, transparent, #2DD4BF, transparent)',
                    boxShadow: '0 0 14px rgba(45,212,191,0.9)',
                  }}
                />

                {/* Simulated Detection Reticles */}
                <div className="absolute top-[48%] left-[44%] h-20 w-20 -translate-x-1/2 -translate-y-1/2">
                  <ViewfinderBrackets color="#2DD4BF" size="sm" thickness={2} />
                  <span className="font-mono-num absolute -bottom-6 left-1/2 -translate-x-1/2 rounded bg-teal-500/85 px-2 py-0.5 text-[9px] font-bold whitespace-nowrap text-slate-950">
                    #20234 • {presencePct}%
                  </span>
                </div>
                <div className="absolute top-[56%] left-[74%] hidden h-16 w-16 -translate-x-1/2 -translate-y-1/2 sm:block">
                  <ViewfinderBrackets color="#60A5FA" size="sm" thickness={2} />
                  <span className="font-mono-num absolute -bottom-5 left-1/2 -translate-x-1/2 rounded bg-blue-500/80 px-1.5 py-0.5 text-[9px] font-semibold whitespace-nowrap text-white">
                    #20267 • OK
                  </span>
                </div>

                {/* Top Overlay */}
                <div className="absolute top-4 right-4 left-4 flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 rounded-full bg-slate-950/75 px-3 py-1.5 text-[11px] font-semibold text-white backdrop-blur-md">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                    {currentCourse.code} • {currentCourse.room}
                  </span>
                  <span className="rounded-full border border-teal-400/35 bg-teal-500/15 px-3 py-1 text-[10px] font-semibold text-teal-200 backdrop-blur-md">
                    Simulated CV Preview
                  </span>
                </div>

                {/* Bottom Telemetry Bar */}
                <div className="absolute right-4 bottom-4 left-4 flex flex-wrap items-end justify-between gap-3 text-white">
                  <div>
                    <p className="text-[11px] text-slate-300">Active Session</p>
                    <p className="text-sm font-bold sm:text-base">{currentCourse.name}</p>
                  </div>
                  <div className="flex items-center gap-3 rounded-xl bg-slate-950/75 px-3.5 py-2 backdrop-blur-md">
                    <div className="text-center">
                      <p className="font-mono-num text-sm font-bold text-teal-300">
                        {currentCourse.rate}%
                      </p>
                      <p className="text-[9px] text-slate-400">Attendance</p>
                    </div>
                    <div className="h-6 w-px bg-white/15" />
                    <div className="text-center">
                      <p className="font-mono-num text-sm font-bold text-emerald-300">Live</p>
                      <p className="text-[9px] text-slate-400">Liveness</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[var(--status-teal-bg)] px-3 py-1 text-[11px] font-semibold text-[var(--status-teal-text)]">
                  <Video className="h-3.5 w-3.5" />
                  Live Classroom Monitor & Continuous Tracking
                </div>
                <h3 className="text-2xl font-extrabold text-[var(--text-primary)]">
                  Presence measured across the entire lecture.
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  Unlike a single roll call, SYNORA models continuous presence duration across the
                  session — classifying students as <strong className="text-[var(--text-primary)]">Present</strong>,{' '}
                  <strong className="text-[var(--text-primary)]">Late</strong>, or{' '}
                  <strong className="text-[var(--text-primary)]">Absent</strong> based on verified lecture coverage.
                </p>

                {/* Hall Selector */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {VERIFIED_COURSES.slice(0, 3).map((c, idx) => (
                    <button
                      key={c.code}
                      type="button"
                      onClick={() => setSelectedHallIdx(idx)}
                      className={`cursor-pointer rounded-xl border px-3 py-1.5 text-xs font-semibold transition-all ${
                        selectedHallIdx === idx
                          ? 'border-[var(--synora-teal-500)] bg-[var(--status-teal-bg)] text-[var(--status-teal-text)]'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-glass-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {c.code} • {c.room}
                    </button>
                  ))}
                </div>
              </div>

              {/* Interactive Presence Duration Simulator */}
              <div className="mt-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-glass-subtle)] p-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[var(--text-secondary)]">
                    Simulate Student Presence ({sessionDuration} min lecture)
                  </span>
                  <span
                    className="rounded-full px-2.5 py-0.5 text-[11px] font-bold"
                    style={{
                      background:
                        attendanceStatus === 'Present'
                          ? 'var(--status-success-bg)'
                          : attendanceStatus === 'Late'
                            ? 'var(--status-warning-bg)'
                            : 'var(--status-danger-bg)',
                      color:
                        attendanceStatus === 'Present'
                          ? 'var(--status-success-text)'
                          : attendanceStatus === 'Late'
                            ? 'var(--status-warning-text)'
                            : 'var(--status-danger-text)',
                    }}
                  >
                    {attendanceStatus} ({presencePct}%)
                  </span>
                </div>
                <input
                  type="range"
                  min={10}
                  max={90}
                  value={presenceMinutes}
                  onChange={(e) => setPresenceMinutes(Number(e.target.value))}
                  aria-label="Simulated student presence minutes"
                  className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-lg bg-[var(--border-subtle)] accent-[#14B8A6]"
                />
                <div className="font-mono-num mt-2 flex justify-between text-[10px] text-[var(--text-muted)]">
                  <span>10 min</span>
                  <span className="font-semibold text-[var(--text-primary)]">
                    {presenceMinutes} min verified
                  </span>
                  <span>90 min</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* FEATURE B: Official 5-Angle Face ID Registration */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.65 }}
            className="synora-glass grid gap-8 overflow-hidden rounded-[28px] p-6 sm:p-8 lg:grid-cols-12"
          >
            <div className="flex flex-col justify-center lg:col-span-5">
              <div className="mb-3 inline-flex w-fit items-center gap-2 rounded-full bg-[var(--status-info-bg)] px-3 py-1 text-[11px] font-semibold text-[var(--status-info-text)]">
                <ScanFace className="h-3.5 w-3.5" />
                Face ID Registration & Quality Review
              </div>
              <h3 className="text-2xl font-extrabold text-[var(--text-primary)]">
                Five guided angles. Locked on approval.
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                Students capture five standardized facial angles with clear Do / Don’t guidance.
                Submissions undergo 4-point quality review by Admins — and once accepted, profiles
                lock automatically (<span className="font-mono-num text-[var(--text-primary)]">FR-03.7</span>)
                to prevent tampering.
              </p>

              <div className="mt-5 space-y-2">
                {FACE_ANGLES.map((a, idx) => (
                  <button
                    key={a.num}
                    type="button"
                    onClick={() => setActiveAngle(idx)}
                    className={`flex w-full cursor-pointer items-center justify-between rounded-xl border px-3.5 py-2.5 text-left transition-all ${
                      activeAngle === idx
                        ? 'border-[var(--synora-teal-500)] bg-[var(--status-teal-bg)]/60'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-glass-subtle)] hover:border-[var(--border-glass)]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-mono-num text-xs font-bold text-[var(--synora-teal-500)]">
                        {a.num}
                      </span>
                      <div>
                        <p className="text-xs font-bold text-[var(--text-primary)]">{a.name}</p>
                        <p className="text-[11px] text-[var(--text-muted)]">{a.tip}</p>
                      </div>
                    </div>
                    {activeAngle === idx && <CheckCircle2 className="h-4 w-4 text-[var(--synora-teal-500)]" />}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col justify-center lg:col-span-7" data-cursor="hero">
              <div className="relative overflow-hidden rounded-2xl border border-[var(--border-glass)] bg-[#071122] shadow-2xl">
                <img
                  src="/assets/face-id/face-id-guidelines.png"
                  alt="SYNORA Official 5-Angle Face ID Registration Guidelines"
                  className="w-full object-cover"
                />
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-[#071122]/95 px-4 py-2.5 text-[11px] text-slate-300">
                  <span className="flex items-center gap-1.5">
                    <ShieldCheck className="h-3.5 w-3.5 text-teal-400" />
                    Official repository asset: <code className="text-teal-300">face-id-guidelines.png</code>
                  </span>
                  <span className="flex items-center gap-1 text-emerald-400">
                    <Lock className="h-3 w-3" />
                    Simulated Biometrics (DEC-008)
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* FEATURE C & D: AI Academic Assistant + LIVE Synced Study Planner */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.65 }}
            className="grid gap-6 lg:grid-cols-12"
          >
            {/* AI Assistant Card */}
            <div className="synora-glass rounded-[28px] p-6 sm:p-7 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 rounded-full bg-[var(--status-indigo-bg)] px-3 py-1 text-[11px] font-semibold text-[var(--status-indigo-text)]">
                  <Bot className="h-3.5 w-3.5" />
                  AI Academic Assistant
                </span>
                <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-glass-subtle)] px-2.5 py-0.5 text-[10px] text-[var(--text-muted)]">
                  Editable Preview (FR-09.4)
                </span>
              </div>

              <h3 className="mt-3 text-xl font-extrabold text-[var(--text-primary)] sm:text-2xl">
                Turn natural language into structured tasks.
              </h3>
              <p className="mt-2 text-sm text-[var(--text-secondary)]">
                Students type or dictate tasks. Before saving anything, SYNORA presents an{' '}
                <strong className="text-[var(--text-primary)]">editable review card</strong> — click a prompt or type your own below to test the live sync.
              </p>

              {/* Quick Prompts */}
              <div className="mt-4 flex flex-wrap gap-2">
                {QUICK_PROMPTS.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => parsePrompt(q)}
                    className="cursor-pointer rounded-full border border-[var(--border-subtle)] bg-[var(--bg-glass-subtle)] px-3 py-1 text-[11px] text-[var(--text-secondary)] transition-colors hover:border-[var(--synora-teal-500)] hover:text-[var(--text-primary)]"
                  >
                    “{q.slice(0, 38)}…”
                  </button>
                ))}
              </div>

              {/* Input Row */}
              <div className="mt-4 flex gap-2">
                <input
                  type="text"
                  value={prompt}
                  onChange={(e) => parsePrompt(e.target.value)}
                  placeholder="Type a study task, assignment, or deadline..."
                  className="flex-1 rounded-xl border border-[var(--border-glass)] bg-[var(--bg-glass-input)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--synora-teal-500)] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => parsePrompt(prompt)}
                  className="synora-btn-secondary flex cursor-pointer items-center justify-center rounded-xl px-3.5 text-[var(--synora-teal-500)]"
                  aria-label="Extract task fields"
                >
                  <Sparkles className="h-4 w-4" />
                </button>
              </div>

              {/* Editable Preview Card */}
              <div className="mt-4 rounded-2xl border border-[var(--synora-teal-500)]/30 bg-[var(--bg-canvas)]/80 p-4">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-[10px] font-bold tracking-wider text-[var(--synora-teal-500)] uppercase">
                    Extracted Editable Preview
                  </span>
                  <span className="font-mono-num text-[10px] text-[var(--text-muted)]">
                    Simulated NLP Parser
                  </span>
                </div>
                <input
                  type="text"
                  value={extracted.title}
                  onChange={(e) => setExtracted((p) => ({ ...p, title: e.target.value }))}
                  aria-label="Edit extracted task title"
                  className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-glass-card)] px-3 py-1.5 text-sm font-bold text-[var(--text-primary)] focus:border-[var(--synora-teal-500)] focus:outline-none"
                />
                <div className="mt-3 flex flex-wrap gap-2 text-[11px]">
                  <span className="rounded-full bg-[var(--status-info-bg)] px-2.5 py-0.5 font-semibold text-[var(--status-info-text)]">
                    {extracted.type}
                  </span>
                  <span className="rounded-full bg-[var(--status-warning-bg)] px-2.5 py-0.5 font-semibold text-[var(--status-warning-text)]">
                    {extracted.priority} Priority
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[var(--bg-glass-card)] px-2.5 py-0.5 text-[var(--text-secondary)]">
                    <Clock className="h-3 w-3" />
                    {extracted.duration}
                  </span>
                  <span className="rounded-full bg-[var(--bg-glass-card)] px-2.5 py-0.5 text-[var(--text-secondary)]">
                    Due: {extracted.due}
                  </span>
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-3">
                  <div className="flex flex-wrap gap-1.5">
                    {extracted.subtasks.map((st) => (
                      <span
                        key={st}
                        className="rounded-md bg-[var(--bg-glass-subtle)] px-2 py-0.5 text-[10px] text-[var(--text-muted)]"
                      >
                        • {st}
                      </span>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={approveToPlanner}
                    className="synora-btn-primary inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold"
                  >
                    {syncFlash ? <Check className="h-3.5 w-3.5" /> : <Send className="h-3.5 w-3.5" />}
                    {syncFlash ? 'Synced!' : 'Approve & Sync to Planner'}
                  </button>
                </div>
              </div>
            </div>

            {/* Synchronized Study Planner Card */}
            <div className="synora-glass flex flex-col rounded-[28px] p-6 sm:p-7 lg:col-span-5">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 rounded-full bg-[var(--status-teal-bg)] px-3 py-1 text-[11px] font-semibold text-[var(--status-teal-text)]">
                  <CalendarCheck2 className="h-3.5 w-3.5" />
                  Smart Study Planner
                </span>
                <span className="font-mono-num text-[11px] font-semibold text-[var(--text-muted)]">
                  {completedCount}/{plannerTasks.length} Done
                </span>
              </div>

              <h3 className="mt-3 text-xl font-extrabold text-[var(--text-primary)]">
                Lectures + tasks, always synchronized.
              </h3>
              <p className="mt-1.5 text-xs text-[var(--text-secondary)]">
                When a student attends a lecture, SYNORA automatically marks it{' '}
                <strong className="text-[var(--status-success-text)]">Done</strong> inside the planner.
              </p>

              <div className="mt-4 flex-1 space-y-2.5 overflow-y-auto pr-0.5" style={{ maxHeight: 310 }}>
                <AnimatePresence initial={false}>
                  {plannerTasks.map((task) => (
                    <motion.button
                      key={task.id}
                      type="button"
                      layout
                      initial={{ opacity: 0, y: -10, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      onClick={() => toggleTask(task.id)}
                      className={`flex w-full cursor-pointer items-start gap-3 rounded-2xl border p-3.5 text-left transition-all ${
                        task.done
                          ? 'border-emerald-500/25 bg-[var(--status-success-bg)]/35 opacity-80'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-glass-subtle)] hover:border-[var(--border-strong)]'
                      }`}
                    >
                      <span
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                          task.done
                            ? 'border-emerald-400 bg-emerald-500 text-white'
                            : 'border-[var(--text-muted)]'
                        }`}
                      >
                        {task.done && <Check className="h-3 w-3" />}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p
                          className={`truncate text-xs font-bold ${
                            task.done ? 'text-[var(--text-secondary)] line-through' : 'text-[var(--text-primary)]'
                          }`}
                        >
                          {task.title}
                        </p>
                        <div className="mt-1 flex flex-wrap items-center gap-2 text-[10px] text-[var(--text-muted)]">
                          <span>{task.due}</span>
                          <span>•</span>
                          <span>{task.duration}</span>
                          <span
                            className="rounded-full px-1.5 py-0.5 font-semibold"
                            style={{
                              background:
                                task.source === 'Auto-Lecture'
                                  ? 'var(--status-info-bg)'
                                  : 'var(--status-teal-bg)',
                              color:
                                task.source === 'Auto-Lecture'
                                  ? 'var(--status-info-text)'
                                  : 'var(--status-teal-text)',
                            }}
                          >
                            {task.source}
                          </span>
                        </div>
                      </div>
                    </motion.button>
                  ))}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>

          {/* FEATURE E: Academic Analytics & Reporting Strip */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            className="synora-glass grid gap-8 rounded-[28px] p-6 sm:p-8 lg:grid-cols-12"
          >
            <div className="flex flex-col justify-center lg:col-span-5">
              <div className="mb-3 inline-flex w-fit items-center gap-2 rounded-full bg-[var(--status-info-bg)] px-3 py-1 text-[11px] font-semibold text-[var(--status-info-text)]">
                <BarChart3 className="h-3.5 w-3.5" />
                Analytics, Risk Alerts & Reports
              </div>
              <h3 className="text-2xl font-extrabold text-[var(--text-primary)]">
                Clearer data. Smarter decisions.
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                Real-time course attendance charts highlight week-over-week trends alongside
                early compliance alerts and one-click CSV &amp; Excel exports powered by SheetJS (
                <code className="text-[var(--synora-teal-500)]">xlsx</code>).
              </p>
              <div className="mt-5 flex flex-wrap gap-2.5 text-xs">
                <span className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-glass-subtle)] px-3 py-2 text-[var(--text-primary)]">
                  <FileSpreadsheet className="h-4 w-4 text-emerald-400" />
                  Bulk Excel Import & Export
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-glass-subtle)] px-3 py-2 text-[var(--text-primary)]">
                  <ShieldCheck className="h-4 w-4 text-[var(--synora-teal-500)]" />
                  Configurable 75% Threshold
                </span>
              </div>
            </div>

            {/* Animated Dual-Bar Chart */}
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/80 p-5 lg:col-span-7">
              <div className="mb-4 flex items-center justify-between">
                <p className="text-xs font-bold text-[var(--text-primary)]">
                  Course Attendance Overview (%)
                </p>
                <div className="flex items-center gap-4 text-[10px] text-[var(--text-muted)]">
                  <span className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-sm bg-[#3B6FD8]" /> This Week
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-sm bg-[#2DD4BF]/50" /> Last Week
                  </span>
                </div>
              </div>
              <div className="grid h-44 grid-cols-5 items-end gap-4 pt-4">
                {VERIFIED_COURSES.map((c, idx) => (
                  <div key={c.code} className="flex h-full flex-col items-center justify-end gap-2">
                    <div className="flex h-full w-full max-w-[54px] items-end justify-center gap-1.5">
                      <motion.div
                        initial={{ height: 0 }}
                        whileInView={{ height: `${c.lastWeek}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.75, delay: idx * 0.08 }}
                        className="w-1/2 rounded-t-md bg-[#2DD4BF]/40"
                        title={`${c.code} Last Week: ${c.lastWeek}%`}
                      />
                      <motion.div
                        initial={{ height: 0 }}
                        whileInView={{ height: `${c.rate}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.85, delay: 0.1 + idx * 0.08 }}
                        className="w-1/2 rounded-t-md"
                        style={{ background: 'linear-gradient(180deg, #4F86F7, #244B9A)' }}
                        title={`${c.code} This Week: ${c.rate}%`}
                      />
                    </div>
                    <div className="text-center">
                      <p className="font-mono-num text-[11px] font-bold text-[var(--text-primary)]">
                        {c.code}
                      </p>
                      <p className="font-mono-num text-[10px] text-[var(--synora-teal-500)]">
                        {c.rate}%
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
