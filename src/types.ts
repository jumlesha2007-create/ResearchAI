export enum NavPage {
  Overview = 'overview',
  Workspace = 'workspace',
  Literature = 'literature',
  Papers = 'papers',
  Datasets = 'datasets',
  Hypothesis = 'hypothesis',
  Experiments = 'experiments',
  Statistics = 'statistics',
  Agents = 'agents',
  Reports = 'reports',
  Knowledge = 'knowledge',
  Team = 'team',
  Settings = 'settings',
}

export type ProjectStatus = 'Active' | 'Review' | 'Completed' | 'Draft';
export type AgentStatus = 'Active' | 'Synthesizing' | 'Validating' | 'Standby';
export type ToastKind = 'info' | 'success' | 'warning';

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  kind: ToastKind;
}

export interface WorkflowStage {
  id: number;
  name: string;
  status: 'Completed' | 'In Progress' | 'Pending';
  progress: number;
  ownerAgent: string;
  summary: string;
  deliverable: string;
  updatedAt: string;
}

export interface UploadedFileItem {
  id: string;
  name: string;
  category: 'Document' | 'PDF Paper' | 'Dataset';
  size: string;
  uploadedAt: string;
}

export interface ResearchProject {
  id: string;
  title: string;
  description: string;
  objectives: string[];
  domain: string;
  progress: number;
  status: ProjectStatus;
  lastUpdated: string;
  lead: string;
  paperCount: number;
  datasetCount: number;
  experimentCount: number;
  stages: WorkflowStage[];
  files: UploadedFileItem[];
}

export interface AgentHistoryEntry {
  id: string;
  time: string;
  event: string;
  target: string;
}

export interface ResearchAgent {
  id: string;
  name: string;
  shortName: string;
  role: string;
  status: AgentStatus;
  progress: number;
  currentTask: string;
  tasksCompleted: number;
  accent: 'blue' | 'violet' | 'cyan';
  position: { x: number; y: number };
  connectedTo: string[];
  history: AgentHistoryEntry[];
  iconKey:
    | 'book'
    | 'database'
    | 'sliders'
    | 'lightbulb'
    | 'flask'
    | 'chart'
    | 'shield'
    | 'file';
}

export interface ResearchPaper {
  id: string;
  title: string;
  authors: string;
  journal: string;
  year: number;
  doi: string;
  domain: string;
  citations: number;
  relevance: number;
  abstract: string;
  keyFindings: string[];
  saved: boolean;
  readStatus: 'Unread' | 'In Queue' | 'Annotated';
  collection: string;
  notes?: string;
}

export interface DatasetColumn {
  key: string;
  label: string;
  type: 'numeric' | 'categorical' | 'text';
  missingPct: number;
}

export interface DatasetRecord {
  id: string;
  name: string;
  format: 'CSV' | 'XLSX' | 'JSON';
  domain: string;
  size: string;
  rows: number;
  columns: number;
  missingValues: number;
  qualityScore: number;
  updatedAt: string;
  description: string;
  schema: DatasetColumn[];
  previewRows: Array<Record<string, string | number>>;
  distribution: Array<{ bin: string; count: number; baseline: number }>;
  trend: Array<{ batch: string; purity: number; yield: number }>;
  history: Array<{ version: string; date: string; author: string; note: string }>;
}

export interface HypothesisCard {
  id: string;
  title: string;
  domain: string;
  problem: string;
  question: string;
  nullHypothesis: string;
  alternativeHypothesis: string;
  independentVar: string;
  dependentVar: string;
  controlVars: string[];
  expectedOutcome: string;
  confidenceLabel: string;
  saved: boolean;
  createdAt: string;
}

export interface ExperimentRun {
  id: string;
  name: string;
  project: string;
  method: string;
  independentVar: string;
  dependentVar: string;
  controlVars: string;
  sampleSize: number;
  pValue: number;
  effectSize: number;
  rSquared: number;
  status: 'Completed' | 'Running' | 'Scheduled';
  date: string;
}

export interface ReportSection {
  id: string;
  title: string;
  content: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  department: string;
  email: string;
  avatar?: string;
  initials: string;
  status: 'Active' | 'In Lab' | 'Away';
  assignedCount: number;
  completedCount: number;
}

export interface TeamTask {
  id: string;
  title: string;
  assigneeId: string;
  project: string;
  due: string;
  priority: 'High' | 'Medium' | 'Low';
  done: boolean;
}

export interface DiscussionMessage {
  id: string;
  authorId: string;
  project: string;
  timestamp: string;
  body: string;
  replies: number;
}

export interface KnowledgeArticle {
  id: string;
  title: string;
  category: string;
  updatedAt: string;
  readTime: string;
  summary: string;
  body: string[];
}

export interface ActivityEvent {
  id: string;
  actor: string;
  action: string;
  subject: string;
  timestamp: string;
  category: 'Literature' | 'Dataset' | 'Agent' | 'Experiment' | 'Report';
}

export interface NotificationItem {
  id: string;
  title: string;
  detail: string;
  time: string;
  unread: boolean;
}
