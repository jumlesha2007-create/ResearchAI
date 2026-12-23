import React, { useCallback, useEffect, useState } from 'react';
import {
  ActivityEvent,
  DatasetRecord,
  DiscussionMessage,
  ExperimentRun,
  HypothesisCard,
  NavPage,
  NotificationItem,
  ReportSection,
  ResearchPaper,
  ResearchProject,
  TeamTask,
  ToastKind,
  ToastMessage,
  UploadedFileItem,
} from './types';
import {
  INITIAL_ACTIVITIES,
  INITIAL_AGENTS,
  INITIAL_DATASETS,
  INITIAL_DISCUSSIONS,
  INITIAL_EXPERIMENTS,
  INITIAL_HYPOTHESES,
  INITIAL_NOTIFICATIONS,
  INITIAL_PAPERS,
  INITIAL_PROJECTS,
  INITIAL_REPORT_SECTIONS,
  INITIAL_TASKS,
  INITIAL_TEAM,
  KNOWLEDGE_ARTICLES,
} from './data/mockData';
import { Sidebar } from './components/layout/Sidebar';
import { Topbar } from './components/layout/Topbar';
import {
  AssistantDrawer,
  DocumentationModal,
  GlobalSearchModal,
  HelpModal,
  SubscriptionModal,
} from './components/modals/GlobalOverlays';
import { ToastContainer } from './components/ui/Primitives';
import { OverviewPage } from './pages/OverviewPage';
import { WorkspacePage } from './pages/WorkspacePage';
import { MultiAgentPage } from './pages/MultiAgentPage';
import { LiteraturePage } from './pages/LiteraturePage';
import { PapersPage } from './pages/PapersPage';
import { DatasetsPage } from './pages/DatasetsPage';
import { HypothesisPage } from './pages/HypothesisPage';
import { ExperimentsPage } from './pages/ExperimentsPage';
import { StatisticsPage } from './pages/StatisticsPage';
import { ReportsPage } from './pages/ReportsPage';
import { KnowledgeBasePage } from './pages/KnowledgeBasePage';
import { TeamPage } from './pages/TeamPage';
import { SettingsPage } from './pages/SettingsPage';

export default function App() {
  const [activePage, setActivePage] = useState<NavPage>(NavPage.Overview);
  const [isDark, setIsDark] = useState<boolean>(true);
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  // Overlays
  const [searchOpen, setSearchOpen] = useState(false);
  const [docsOpen, setDocsOpen] = useState(false);
  const [subscriptionOpen, setSubscriptionOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const [assistantOpen, setAssistantOpen] = useState(false);

  // Client-side demonstration state
  const [projects, setProjects] = useState<ResearchProject[]>(INITIAL_PROJECTS);
  const [selectedProjectId, setSelectedProjectId] = useState<string>(INITIAL_PROJECTS[0].id);
  const [papers, setPapers] = useState<ResearchPaper[]>(INITIAL_PAPERS);
  const [datasets, setDatasets] = useState<DatasetRecord[]>(INITIAL_DATASETS);
  const [hypotheses, setHypotheses] = useState<HypothesisCard[]>(INITIAL_HYPOTHESES);
  const [experiments, setExperiments] = useState<ExperimentRun[]>(INITIAL_EXPERIMENTS);
  const [reportSections, setReportSections] = useState<ReportSection[]>(INITIAL_REPORT_SECTIONS);
  const [tasks, setTasks] = useState<TeamTask[]>(INITIAL_TASKS);
  const [discussions, setDiscussions] = useState<DiscussionMessage[]>(INITIAL_DISCUSSIONS);
  const [activities, setActivities] = useState<ActivityEvent[]>(INITIAL_ACTIVITIES);
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Sync Tailwind v4 .dark class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  // Global Cmd/Ctrl + K search shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const notify = useCallback(
    (title: string, description?: string, kind: ToastKind = 'success') => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev.slice(-2), { id, title, description, kind }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 3600);
    },
    []
  );

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const handleTogglePaperSave = (paperId: string) => {
    setPapers((prev) =>
      prev.map((p) => {
        if (p.id !== paperId) return p;
        const nextSaved = !p.saved;
        notify(
          nextSaved ? 'Paper saved to library' : 'Removed from saved library',
          p.title,
          'info'
        );
        return { ...p, saved: nextSaved };
      })
    );
  };

  const handleUpdatePaperNote = (paperId: string, note: string) => {
    setPapers((prev) =>
      prev.map((p) =>
        p.id === paperId
          ? { ...p, notes: note, readStatus: note.trim() ? 'Annotated' : p.readStatus }
          : p
      )
    );
  };

  const handleUploadFile = (projectId: string, file: UploadedFileItem) => {
    setProjects((prev) =>
      prev.map((p) =>
        p.id === projectId
          ? { ...p, files: [file, ...p.files], lastUpdated: 'Just now' }
          : p
      )
    );
  };

  const handleAdvanceStage = (projectId: string, stageId: number) => {
    setProjects((prev) =>
      prev.map((proj) => {
        if (proj.id !== projectId) return proj;
        const updatedStages = proj.stages.map((st) => {
          if (st.id !== stageId) return st;
          const nextProg = Math.min(100, st.progress + 35);
          return {
            ...st,
            progress: nextProg,
            status: (nextProg >= 100 ? 'Completed' : 'In Progress') as
              | 'Completed'
              | 'In Progress',
            updatedAt: 'Today',
          };
        });
        const avg = Math.round(
          updatedStages.reduce((acc, s) => acc + s.progress, 0) / updatedStages.length
        );
        return {
          ...proj,
          stages: updatedStages,
          progress: avg,
          status: avg === 100 ? 'Completed' : proj.status,
          lastUpdated: 'Just now',
        };
      })
    );
    notify('Workflow stage updated', 'Progress recalculated across active stages.');
  };

  const handleAddComment = (body: string) => {
    const newMsg: DiscussionMessage = {
      id: `d-${Date.now()}`,
      authorId: 'tm-1',
      project: 'Solid-State Electrolyte Ion Conductivity',
      timestamp: 'Just now',
      body,
      replies: 0,
    };
    setDiscussions((prev) => [newMsg, ...prev]);
    setActivities((prev) => [
      {
        id: `a-${Date.now()}`,
        actor: 'Dr. Elena Vance',
        action: 'commented on',
        subject: 'Solid-State Electrolyte Ion Conductivity',
        timestamp: 'Just now',
        category: 'Report',
      },
      ...prev.slice(0, 6),
    ]);
  };

  const totalPapersCount = 395 + papers.filter((p) => p.saved).length;
  const completedExperimentsCount =
    experiments.filter((e) => e.status === 'Completed').length + 34;

  const renderPage = () => {
    switch (activePage) {
      case NavPage.Overview:
        return (
          <OverviewPage
            projects={projects}
            agents={INITIAL_AGENTS}
            activities={activities}
            totalPapers={totalPapersCount}
            experimentsCompleted={completedExperimentsCount}
            isDark={isDark}
            onSelectProject={setSelectedProjectId}
            onNavigate={setActivePage}
            onOpenAssistant={() => setAssistantOpen(true)}
          />
        );
      case NavPage.Workspace:
        return (
          <WorkspacePage
            projects={projects}
            selectedProjectId={selectedProjectId}
            onSelectProject={setSelectedProjectId}
            onCreateProject={(proj) => setProjects((prev) => [proj, ...prev])}
            onUploadFile={handleUploadFile}
            onAdvanceStage={handleAdvanceStage}
            onNotify={notify}
          />
        );
      case NavPage.Agents:
        return <MultiAgentPage agents={INITIAL_AGENTS} onNotify={notify} />;
      case NavPage.Literature:
        return (
          <LiteraturePage
            papers={papers}
            isDark={isDark}
            onToggleSave={handleTogglePaperSave}
            onNotify={notify}
          />
        );
      case NavPage.Papers:
        return (
          <PapersPage
            papers={papers}
            onToggleSave={handleTogglePaperSave}
            onUpdateNote={handleUpdatePaperNote}
            onNotify={notify}
          />
        );
      case NavPage.Datasets:
        return (
          <DatasetsPage
            datasets={datasets}
            isDark={isDark}
            onAddDataset={(ds) => setDatasets((prev) => [ds, ...prev])}
            onNotify={notify}
          />
        );
      case NavPage.Hypothesis:
        return (
          <HypothesisPage
            hypotheses={hypotheses}
            onAddHypothesis={(h) => setHypotheses((prev) => [h, ...prev])}
            onToggleSave={(id) =>
              setHypotheses((prev) =>
                prev.map((h) => (h.id === id ? { ...h, saved: !h.saved } : h))
              )
            }
            onNotify={notify}
          />
        );
      case NavPage.Experiments:
        return (
          <ExperimentsPage
            experiments={experiments}
            isDark={isDark}
            onAddExperiment={(exp) => setExperiments((prev) => [exp, ...prev])}
            onNotify={notify}
          />
        );
      case NavPage.Statistics:
        return <StatisticsPage isDark={isDark} />;
      case NavPage.Reports:
        return (
          <ReportsPage
            sections={reportSections}
            onUpdateSection={(id, content) =>
              setReportSections((prev) =>
                prev.map((s) => (s.id === id ? { ...s, content } : s))
              )
            }
            onNotify={notify}
          />
        );
      case NavPage.Knowledge:
        return <KnowledgeBasePage articles={KNOWLEDGE_ARTICLES} />;
      case NavPage.Team:
        return (
          <TeamPage
            members={INITIAL_TEAM}
            tasks={tasks}
            discussions={discussions}
            activities={activities}
            onToggleTask={(taskId) =>
              setTasks((prev) =>
                prev.map((t) => (t.id === taskId ? { ...t, done: !t.done } : t))
              )
            }
            onAddComment={handleAddComment}
            onNotify={notify}
          />
        );
      case NavPage.Settings:
        return (
          <SettingsPage
            isDark={isDark}
            onToggleTheme={setIsDark}
            onNotify={notify}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="flex min-h-screen bg-[#F4F6FA] text-slate-900 dark:bg-[#080B16] dark:text-slate-100">
      <Sidebar
        activePage={activePage}
        onSelectPage={(page) => {
          setActivePage(page);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((c) => !c)}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
        onOpenSubscription={() => setSubscriptionOpen(true)}
        onOpenHelp={() => setHelpOpen(true)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar
          activePage={activePage}
          isDark={isDark}
          onToggleTheme={() => setIsDark((d) => !d)}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          onOpenSearch={() => setSearchOpen(true)}
          onOpenDocs={() => setDocsOpen(true)}
          onOpenSubscription={() => setSubscriptionOpen(true)}
          onOpenHelp={() => setHelpOpen(true)}
          onNavigate={setActivePage}
          notifications={notifications}
          onMarkAllRead={() => {
            setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
            notify('Notifications cleared', 'All items marked as read.', 'info');
          }}
        />

        <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-6 sm:px-6 lg:px-8">
          {renderPage()}
        </main>
      </div>

      {/* Global Modals & Drawers */}
      <GlobalSearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        projects={projects}
        papers={papers}
        datasets={datasets}
        agents={INITIAL_AGENTS}
        onNavigate={setActivePage}
      />
      <DocumentationModal open={docsOpen} onClose={() => setDocsOpen(false)} />
      <SubscriptionModal
        open={subscriptionOpen}
        onClose={() => setSubscriptionOpen(false)}
        onNotify={notify}
      />
      <HelpModal
        open={helpOpen}
        onClose={() => setHelpOpen(false)}
        onNotify={notify}
      />
      <AssistantDrawer
        open={assistantOpen}
        onClose={() => setAssistantOpen(false)}
      />

      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
