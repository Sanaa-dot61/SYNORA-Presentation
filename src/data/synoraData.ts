export type RoleKey = 'admin' | 'doctor' | 'ta' | 'student';

export interface SectionNavItem {
  id: string;
  num: string;
  label: string;
  shortLabel: string;
}

export const PRESENTATION_SECTIONS: SectionNavItem[] = [
  { id: 'hero', num: '01', label: 'Hero', shortLabel: 'Intro' },
  { id: 'problem', num: '02', label: 'The Problem', shortLabel: 'Problem' },
  { id: 'ecosystem', num: '03', label: 'Meet SYNORA', shortLabel: 'Ecosystem' },
  { id: 'roles', num: '04', label: 'User Experiences', shortLabel: 'Roles' },
  { id: 'features', num: '05', label: 'Intelligent Features', shortLabel: 'Features' },
  { id: 'architecture', num: '06', label: 'Architecture', shortLabel: 'System' },
  { id: 'stack', num: '07', label: 'Tech Stack', shortLabel: 'Stack' },
  { id: 'design', num: '08', label: 'Design & UI', shortLabel: 'Design' },
  { id: 'closing', num: '09', label: 'Conclusion', shortLabel: 'Finale' },
];

export interface RoleScreen {
  slug: string;
  route: string;
  name: string;
  purpose: string;
  officialTitle?: string;
}

export interface RoleDefinition {
  key: RoleKey;
  title: string;
  shortTitle: string;
  demoId: string;
  demoName: string;
  routeCount: number;
  accent: string;
  accentSoft: string;
  scopeBadge: string;
  tagline: string;
  description: string;
  permissions: string[];
  restricted?: string;
  screens: RoleScreen[];
  metrics: { label: string; value: string; delta: string; positive?: boolean }[];
}

export const ROLE_DEFINITIONS: RoleDefinition[] = [
  {
    key: 'admin',
    title: 'System Administrator',
    shortTitle: 'Admin',
    demoId: 'ADM-1001',
    demoName: 'System Administrator',
    routeCount: 10,
    accent: '#4F86F7',
    accentSoft: 'rgba(79, 134, 247, 0.14)',
    scopeBadge: 'Global University Scope',
    tagline: 'Central command across every student, course, schedule, and live lecture hall.',
    description:
      'Oversees institutional operations with bulk Excel onboarding, Face ID approval queues, live classroom monitoring, configurable absence rules, and auditable CSV/Excel reporting.',
    permissions: [
      'Global Students & Faculty CRUD + Bulk Excel Import (xlsx)',
      'Courses, Course Offerings & Pending Enrollment Reviews',
      'Recurring Lecture Schedules & Dated Session Generation',
      'Face ID Approval, Rejection with Notes & Admin Capture',
      'Live Classroom Monitor & Session Attendance Overrides',
      'Multi-Filter Compliance Reports & CSV / Excel Exports',
    ],
    screens: [
      { slug: 'dashboard', route: '/admin/dashboard', name: 'Dashboard', officialTitle: 'Admin Dashboard', purpose: 'KPIs, Course Chart, Live Widget & Risk Alerts' },
      { slug: 'students', route: '/admin/students', name: 'Students', officialTitle: 'Students Management', purpose: 'Search, Filter by Face ID & Bulk Excel Import' },
      { slug: 'courses', route: '/admin/courses', name: 'Courses', officialTitle: 'Courses & Enrollments', purpose: 'Offerings & Pending Enrollment Request Queue' },
      { slug: 'faculty', route: '/admin/faculty', name: 'Faculty', officialTitle: 'Faculty Management', purpose: 'Doctors & TAs CRUD and Department Assignment' },
      { slug: 'lectures', route: '/admin/lectures', name: 'Lectures', officialTitle: 'Lectures & Timetables', purpose: 'Recurring Rules, Running Toggle & Absence Thresholds' },
      { slug: 'face-id', route: '/admin/face-id', name: 'Face ID', officialTitle: 'Face ID Management', purpose: '4-Point Evaluation Review & Admin-Assisted Capture' },
      { slug: 'attendance', route: '/admin/attendance', name: 'Attendance', officialTitle: 'Attendance Records', purpose: 'Manual Status Override with Documented Reason' },
      { slug: 'live-monitor', route: '/admin/live-monitor', name: 'Live Monitor', officialTitle: 'Live Classroom Monitor', purpose: 'Running Lectures, Brackets & Telemetry' },
      { slug: 'reports', route: '/admin/reports', name: 'Reports', officialTitle: 'Reports & Analytics', purpose: 'Compliance Breakdown & SheetJS / CSV Export' },
      { slug: 'settings', route: '/settings', name: 'Settings', officialTitle: 'Settings & Preferences', purpose: 'Theme Mode, Notifications & Demo Data Reset' },
    ],
    metrics: [
      { label: 'Active Courses', value: '5 Core', delta: 'CS / IS Dept', positive: true },
      { label: 'Avg Attendance', value: '88.4%', delta: '+4.2% this week', positive: true },
      { label: 'Risk Alerts', value: '3 Flagged', delta: '75% threshold', positive: false },
    ],
  },
  {
    key: 'doctor',
    title: 'Doctor (Professor)',
    shortTitle: 'Doctor',
    demoId: 'DOC-2001',
    demoName: 'Dr. Rehab Emad El-Dein',
    routeCount: 5,
    accent: '#2DD4BF',
    accentSoft: 'rgba(45, 212, 191, 0.14)',
    scopeBadge: 'Assigned Courses Scope',
    tagline: 'Focused academic control over assigned lectures, enrollments, and attendance integrity.',
    description:
      'Monitors course-specific attendance trends, reviews enrollment requests for assigned offerings (per DEC-007), performs audited manual overrides, resolves incidents, and exports course reports.',
    permissions: [
      'Assigned Courses Dashboard (e.g., DSA & AI)',
      'Personal Teaching Schedule & Dated Sessions',
      'Manual Attendance Adjustment with Required Reason',
      'Enrollment Request Review for Assigned Courses Only',
      'Classroom Incident Reporting & Resolution',
      'Course-Scoped Excel Attendance Export',
    ],
    screens: [
      { slug: 'dashboard', route: '/faculty/dashboard', name: 'Dashboard', officialTitle: 'Faculty Dashboard', purpose: 'Assigned Course Overview & Today’s Sessions' },
      { slug: 'schedule', route: '/faculty/schedule', name: 'Course Schedule', officialTitle: 'My Assigned Schedule', purpose: 'Recurring Lecture Rules & Session Dates' },
      { slug: 'attendance', route: '/faculty/attendance', name: 'Attendance', officialTitle: 'Course Attendance', purpose: 'Student % Tracking, Overrides & Export' },
      { slug: 'incidents', route: '/faculty/incidents', name: 'Incidents & Course Enrollment Requests', officialTitle: 'Enrollments & Incidents', purpose: 'Resolve Incidents & Approve Course Requests' },
      { slug: 'settings', route: '/settings', name: 'Settings', officialTitle: 'Settings & Preferences', purpose: 'Theme Mode, Notifications & Demo Data Reset' },
    ],
    metrics: [
      { label: 'Assigned Courses', value: 'DSA & AI', delta: 'CS Department', positive: true },
      { label: 'Course Compliance', value: '91.2%', delta: 'Above 75% bar', positive: true },
      { label: 'Open Incidents', value: '1 Review', delta: 'Hall A-101', positive: false },
    ],
  },
  {
    key: 'ta',
    title: 'Teaching Assistant',
    shortTitle: 'TA',
    demoId: 'TA-2010',
    demoName: 'T.A. Alaa Nagy',
    routeCount: 5,
    accent: '#818CF8',
    accentSoft: 'rgba(129, 140, 248, 0.15)',
    scopeBadge: 'Section Operations Scope',
    tagline: 'Streamlined lab and section operations with deliberately scoped role boundaries.',
    description:
      'Executes day-to-day section schedules, verifies lab attendance, applies documented overrides when needed, and logs classroom incidents — without unrestricted administrative access (DEC-004).',
    permissions: [
      'Assigned Lab & Section Schedules Overview',
      'Section Attendance Monitoring & Student Percentages',
      'Documented Manual Status Overrides (Present / Late / Absent)',
      'Classroom Incident Logging & Operational Resolution',
    ],
    restricted:
      'Per DEC-004: TAs intentionally do NOT have global enrollment approval, user CRUD, or unrestricted institutional report exports.',
    screens: [
      { slug: 'dashboard', route: '/faculty/dashboard', name: 'Dashboard', officialTitle: 'TA Workspace', purpose: 'Section Progress & Upcoming Lab Sessions' },
      { slug: 'schedule', route: '/faculty/schedule', name: 'Assigned Sections', officialTitle: 'Section Schedule', purpose: 'Assigned Labs & Room Assignments' },
      { slug: 'attendance', route: '/faculty/attendance', name: 'Section Attendance', officialTitle: 'Section Attendance', purpose: 'Attendance Review & Manual Adjustments' },
      { slug: 'incidents', route: '/faculty/incidents', name: 'Incidents', officialTitle: 'Incident Logs', purpose: 'Report & Resolve Session Incidents' },
      { slug: 'settings', route: '/settings', name: 'Settings', officialTitle: 'Settings & Preferences', purpose: 'Theme Mode, Notifications & Demo Data Reset' },
    ],
    metrics: [
      { label: 'Assigned Sections', value: 'Lab B-204', delta: 'Group A & B', positive: true },
      { label: 'Session Attendance', value: '94.0%', delta: 'Live verified', positive: true },
      { label: 'Enrollment Admin', value: 'Restricted', delta: 'DEC-004 Guard', positive: true },
    ],
  },
  {
    key: 'student',
    title: 'Student',
    shortTitle: 'Student',
    demoId: '20234',
    demoName: 'Omar Khaled',
    routeCount: 8,
    accent: '#38BDF8',
    accentSoft: 'rgba(56, 189, 248, 0.14)',
    scopeBadge: 'Personal Academic & AI Scope',
    tagline: 'One serene workspace uniting attendance compliance, Face ID, AI planning, and schedules.',
    description:
      'Tracks real-time attendance thresholds with early-warning alerts, registers 5-angle Face ID (locked upon approval per FR-03.7), extracts tasks with the AI Assistant, and stays synced in the Study Planner.',
    permissions: [
      'Compliance Ring, Next Lecture & Early Risk Banner',
      'Course Browsing & Enrollment Request Submission',
      'Auto-Filtered Timetable (Dept / Year / Group)',
      'Session-by-Session Attendance Log & Absence Meter',
      'Face ID 5-Angle Registration (Locked When Accepted)',
      'AI Academic Assistant + Editable Task Review Card',
      'Synchronized Study Planner with Auto-Synced Lectures',
    ],
    screens: [
      { slug: 'dashboard', route: '/student/dashboard', name: 'Dashboard', officialTitle: 'Student Dashboard', purpose: 'Compliance Ring, Risk Alert & Planner Preview' },
      { slug: 'courses', route: '/student/courses', name: 'My Courses', officialTitle: 'My Courses & Enrollment', purpose: 'Enrolled Courses % & Browse Offerings' },
      { slug: 'timetable', route: '/student/timetable', name: 'Timetable', officialTitle: 'University Timetable', purpose: 'Auto-Filtered by IS • Year 3 • Group A' },
      { slug: 'attendance', route: '/student/attendance', name: 'Attendance', officialTitle: 'My Attendance History', purpose: 'Presence % Logs & Remaining Absences' },
      { slug: 'face-id', route: '/student/face-id', name: 'Face ID', officialTitle: 'Face ID Registration', purpose: '5-Angle Guide, Eval Results & Lock State' },
      { slug: 'assistant', route: '/student/assistant', name: 'AI Assistant', officialTitle: 'AI Academic Assistant', purpose: 'Text & Voice Extraction with Editable Preview' },
      { slug: 'planner', route: '/student/planner', name: 'Study Planner', officialTitle: 'Synchronized Study Planner', purpose: 'Tasks, Subtasks, Reminders & Auto-Sync' },
      { slug: 'settings', route: '/settings', name: 'Settings', officialTitle: 'Settings & Preferences', purpose: 'Theme Mode, Notifications & Demo Data Reset' },
    ],
    metrics: [
      { label: 'Compliance Score', value: '82%', delta: '2 Absences Left', positive: false },
      { label: 'Face ID Status', value: 'Accepted', delta: 'Locked (FR-03.7)', positive: true },
      { label: 'Planner Sync', value: 'Auto-Live', delta: 'Lectures + Tasks', positive: true },
    ],
  },
];

export const VERIFIED_COURSES = [
  { code: 'DSA', name: 'Data Structures & Algorithms', room: 'Hall A-101', rate: 92, lastWeek: 86, status: 'Live' },
  { code: 'DBA', name: 'Database Administration', room: 'Lab B-204', rate: 84, lastWeek: 88, status: 'Scheduled' },
  { code: 'IR', name: 'Information Retrieval', room: 'Hall C-102', rate: 79, lastWeek: 75, status: 'Scheduled' },
  { code: 'DSS', name: 'Decision Support Systems', room: 'Hall C-105', rate: 88, lastWeek: 82, status: 'Scheduled' },
  { code: 'AI', name: 'Artificial Intelligence', room: 'Hall A-202', rate: 94, lastWeek: 90, status: 'Running' },
];

export const PROBLEM_ITEMS = [
  {
    num: '01',
    title: 'Manual Roll-Call Friction',
    before: 'Paper sheets & name calls consume lecture minutes and remain vulnerable to proxy check-ins.',
    after: 'Continuous camera-based monitoring verifies presence duration across the full session.',
    metric: 'Continuous',
    metricLabel: 'Session verification',
  },
  {
    num: '02',
    title: 'Fragmented Academic Workflows',
    before: 'Schedules, enrollments, faculty assignments, and absence rules live across disconnected spreadsheets.',
    after: 'One centralized ecosystem with bulk Excel import, role-guarded portals, and instant reporting.',
    metric: '4 Roles',
    metricLabel: 'Unified platform',
  },
  {
    num: '03',
    title: 'Delayed Compliance Visibility',
    before: 'Students often realize they crossed the absence bar only when exam eligibility is already at risk.',
    after: 'Live compliance rings and early warning alerts surface exact remaining allowed absences.',
    metric: '75%',
    metricLabel: 'Configurable threshold',
  },
  {
    num: '04',
    title: 'Scattered Student Productivity',
    before: 'Assignments, quizzes, and lectures sit in siloed messages with no link to actual attendance.',
    after: 'AI extracts structured tasks with an editable preview, syncing directly beside attended lectures.',
    metric: 'Auto-Sync',
    metricLabel: 'Planner & lectures',
  },
];

export interface ArchNode {
  id: string;
  layer: 'ui' | 'services' | 'active-data' | 'target-backend' | 'target-ai';
  title: string;
  subtitle: string;
  status: 'Implemented' | 'Target API';
  description: string;
  details: string[];
  connectsTo: string[];
}

export const ARCHITECTURE_NODES: ArchNode[] = [
  {
    id: 'react-ui',
    layer: 'ui',
    title: 'React 19 + Design System UI',
    subtitle: '26 Lazy-Loaded Routes • CALM FLOW',
    status: 'Implemented',
    description:
      'Role-guarded portals for Public, Admin, Doctor/TA, and Student built with TypeScript, Tailwind CSS v4, custom SVG charts, and Light/Dark tokens.',
    details: ['Code-split from 990 kB → 362 kB initial chunk', 'ProtectedRoute & First-Login password guard', 'Responsive desktop-to-mobile glass surfaces'],
    connectsTo: ['service-contracts'],
  },
  {
    id: 'service-contracts',
    layer: 'services',
    title: 'Typed Service Boundary',
    subtitle: '7 I*Service Interfaces • DI Registry',
    status: 'Implemented',
    description:
      'UI components never import raw data directly. All operations flow through clean interfaces switched centrally by VITE_USE_MOCKS.',
    details: ['IAuthService, IUserService, ICourseService', 'ILectureService, IFaceIdService, IAttendanceService', 'IProductivityService for AI Assistant & Planner'],
    connectsTo: ['mock-db', 'aspnet-api'],
  },
  {
    id: 'mock-db',
    layer: 'active-data',
    title: 'Reactive MockDatabase + Simulators',
    subtitle: 'VITE_USE_MOCKS=true • localStorage',
    status: 'Implemented',
    description:
      'Normalized in-memory store persisted to synora_demo_db_v1 so mutations in Admin or Doctor views instantly sync into Student dashboards.',
    details: ['Cross-module attendance → Planner auto-Done', 'Deduplicated compliance & Face ID notifications', 'Client-side SheetJS (.xlsx) & CSV import/export'],
    connectsTo: [],
  },
  {
    id: 'aspnet-api',
    layer: 'target-backend',
    title: 'ASP.NET Core Web API',
    subtitle: 'EF Core • SQL Server • Identity / JWT',
    status: 'Target API',
    description:
      'Documented core backend replacing mock services when VITE_USE_MOCKS=false, enforcing server-side RBAC, persistence, and exports.',
    details: ['ASP.NET Core Identity + stateless JWT Bearer auth', 'EF Core ORM connected to Microsoft SQL Server', 'ClosedXML (.xlsx) & CsvHelper (.csv) export engines'],
    connectsTo: ['signalr', 'fastapi-ai'],
  },
  {
    id: 'signalr',
    layer: 'target-backend',
    title: 'ASP.NET Core SignalR Hub',
    subtitle: 'Real-Time Classroom & Alert Streams',
    status: 'Target API',
    description:
      'Documented real-time messaging hub pushing live lecture detection updates, attendance overrides, and schedule notifications to connected clients.',
    details: ['Live Monitor attendance telemetry feed', 'Instant Student risk & Face ID review alerts', 'Study Planner synchronization events'],
    connectsTo: ['react-ui'],
  },
  {
    id: 'fastapi-ai',
    layer: 'target-ai',
    title: 'Python FastAPI AI Microservice',
    subtitle: 'PyTorch • YOLO • LangChain • STT',
    status: 'Target API',
    description:
      'Proxied via ASP.NET Core IHttpClientFactory to power computer vision attendance tracking, liveness protection, and NLP/voice task extraction.',
    details: ['PyTorch + YOLO + TorchVision face tracking & liveness', 'LangChain + LLM + Pydantic structured task schema', 'Speech-to-Text voice prompt transcription'],
    connectsTo: [],
  },
];

export interface TechItem {
  name: string;
  category: 'frontend' | 'motion' | 'backend' | 'ai';
  role: string;
  abbr: string;
  color: string;
  status: 'Verified' | 'Target';
}

export const TECH_STACK_ITEMS: TechItem[] = [
  // Implemented Frontend (package.json)
  { name: 'React 19', category: 'frontend', role: 'Component UI Runtime', abbr: 'Re', color: '#38BDF8', status: 'Verified' },
  { name: 'TypeScript 5.8', category: 'frontend', role: 'Strict Type Contracts', abbr: 'TS', color: '#3B82F6', status: 'Verified' },
  { name: 'Vite 8', category: 'frontend', role: 'Build & Lazy Splitting', abbr: 'Vi', color: '#A78BFA', status: 'Verified' },
  { name: 'Tailwind CSS 4', category: 'frontend', role: 'Design Token Styling', abbr: 'TW', color: '#2DD4BF', status: 'Verified' },
  { name: 'React Router 7', category: 'frontend', role: 'Role-Guarded Routing', abbr: 'RR', color: '#F472B6', status: 'Verified' },
  { name: 'Lucide React', category: 'frontend', role: 'Line Iconography', abbr: 'Lu', color: '#60A5FA', status: 'Verified' },
  { name: 'SheetJS (xlsx)', category: 'frontend', role: 'Excel Import & Export', abbr: 'XL', color: '#4ADE80', status: 'Verified' },
  // Presentation Motion
  { name: 'Framer Motion', category: 'motion', role: 'Spring & Layout Motion', abbr: 'FM', color: '#FBBF24', status: 'Verified' },
  { name: 'GSAP', category: 'motion', role: 'Scroll Choreography', abbr: 'GS', color: '#34D399', status: 'Verified' },
  // Target Backend (docs/PROJECT_CONTEXT.md & docs/API_INTEGRATION_PLAN.md)
  { name: 'ASP.NET Core', category: 'backend', role: 'Core Web API & RBAC', abbr: '.N', color: '#818CF8', status: 'Target' },
  { name: 'EF Core', category: 'backend', role: 'Data Access ORM', abbr: 'EF', color: '#6366F1', status: 'Target' },
  { name: 'SQL Server', category: 'backend', role: 'Relational Database', abbr: 'SQ', color: '#F87171', status: 'Target' },
  { name: 'SignalR', category: 'backend', role: 'Live WebSocket Hub', abbr: 'SR', color: '#2DD4BF', status: 'Target' },
  { name: 'Identity / JWT', category: 'backend', role: 'Token Authentication', abbr: 'JW', color: '#FBBF24', status: 'Target' },
  { name: 'ClosedXML', category: 'backend', role: 'Server Excel Reports', abbr: 'CX', color: '#4ADE80', status: 'Target' },
  // Target AI Microservice
  { name: 'Python FastAPI', category: 'ai', role: 'AI Microservice Host', abbr: 'FA', color: '#2DD4BF', status: 'Target' },
  { name: 'PyTorch', category: 'ai', role: 'Deep Learning Runtime', abbr: 'PT', color: '#FB923C', status: 'Target' },
  { name: 'YOLO', category: 'ai', role: 'Real-Time Detection', abbr: 'YL', color: '#FACC15', status: 'Target' },
  { name: 'LangChain', category: 'ai', role: 'LLM Task Extraction', abbr: 'LC', color: '#38BDF8', status: 'Target' },
  { name: 'Pydantic', category: 'ai', role: 'Typed Output Schema', abbr: 'PD', color: '#F472B6', status: 'Target' },
];

export const DESIGN_SWATCHES = [
  { name: 'Navy 950', token: '--synora-navy-950', darkHex: '#050D1A', lightHex: '#091E3A', role: 'Deep Canvas' },
  { name: 'Navy 900', token: '--synora-navy-900', darkHex: '#0A1628', lightHex: '#0F294A', role: 'Primary Surface' },
  { name: 'Cobalt 600', token: '--synora-cobalt-600', darkHex: '#3B6FD8', lightHex: '#244B9A', role: 'Primary CTA' },
  { name: 'Cobalt 500', token: '--synora-cobalt-500', darkHex: '#4F86F7', lightHex: '#2F66D0', role: 'Active Pill' },
  { name: 'Teal 600', token: '--synora-teal-600', darkHex: '#14B8A6', lightHex: '#0D9488', role: 'Emphasis' },
  { name: 'Teal 500', token: '--synora-teal-500', darkHex: '#2DD4BF', lightHex: '#14B8A6', role: 'Brackets [ ]' },
  { name: 'Teal 400', token: '--synora-teal-400', darkHex: '#5EEAD4', lightHex: '#2DD4BF', role: 'Wave Highlight' },
  { name: 'Sky 300', token: '--synora-sky-300', darkHex: '#60A5FA', lightHex: '#93C5FD', role: 'Secondary Bars' },
];
