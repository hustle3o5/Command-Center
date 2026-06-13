// Command Center public demo
// This file handles navigation, demo data, rendering entries, and localStorage.

const STORAGE_KEY = "publicAiCommandCenterDemoData";
const CONTROL_STORAGE_KEY = "publicAiCommandCenterDemoControls";
const BACKUP_META_KEY = "publicAiCommandCenterDemoBackupMeta";
const PREFERENCES_KEY = "publicAiCommandCenterDemoPreferences";
const DASHBOARD_WIDGETS_KEY = "publicCommandCenterDashboardWidgets";
const DASHBOARD_STATUS_META_KEY = "publicCommandCenterDashboardStatusMeta";
const DASHBOARD_FINANCIAL_META_KEY = "publicCommandCenterDashboardFinancialMeta";
const DASHBOARD_QUEUE_META_KEY = "publicCommandCenterDashboardQueueMeta";
const COMMAND_NAVIGATION_SETTINGS_KEY = "commandCenter.commandNavigationSettings";
const DAILY_LEARNING_PANEL_META_KEY = "commandCenter.dailyLearningPanelMeta";
const RESEARCH_PANEL_META_KEY = "commandCenter.researchPanelMeta";
const AUTOMATION_PANEL_META_KEY = "commandCenter.automationPanelMeta";
const MONEY_LAB_PANEL_META_KEY = "commandCenter.moneyLabPanelMeta";
const CONTENT_STUDIO_PANEL_META_KEY = "commandCenter.contentStudioPanelMeta";
const JOURNAL_PANEL_META_KEY = "publicCommandCenterJournalPanels";
const NEXT_ACTIONS_PANEL_META_KEY = "publicCommandCenterNextActionsPanels";
const PROJECT_WORKSPACES_KEY = "commandCenter.projectWorkspaces";
const MODULE_CONFIG_KEY = "publicCommandCenterModuleConfig";
const CUSTOM_MODULES_KEY = "publicCommandCenterCustomModules";
const COLLAPSE_STATE_KEY = "publicCommandCenterCollapseState";
const PROMPT_LIBRARY_PANEL_META_KEY = "publicCommandCenterPromptLibraryPanels";
const QUICK_CAPTURE_PANEL_META_KEY = "publicCommandCenterQuickCapturePanels";
const PROJECTS_PANEL_META_KEY = "publicCommandCenterProjectsPanels";
const LEGACY_PRIVATE_KEYS = [
  "personalAiCommandCenterData",
  "personalAiCommandCenterControls",
  "personalAiCommandCenterBackupMeta",
  "personalAiCommandCenterPreferences"
];
const OPTIONAL_APP_STORAGE_KEYS = [
  "commandCenter.scheduleItems",
  "commandCenter.moneyEntries",
  "commandCenter.moneyGoals",
  "commandCenter.moneyBudgets",
  "commandCenter.moneyBills",
  "commandCenter.moneySettings",
  "commandCenter.weeklyGoals",
  PROJECT_WORKSPACES_KEY
];
const SCHEDULE_ITEMS_KEY = "commandCenter.scheduleItems";
const WEEKLY_GOALS_KEY = "commandCenter.weeklyGoals";
const MONEY_ENTRIES_KEY = "commandCenter.moneyEntries";
const MONEY_GOALS_KEY = "commandCenter.moneyGoals";
const MONEY_BUDGETS_KEY = "commandCenter.moneyBudgets";
const MONEY_BILLS_KEY = "commandCenter.moneyBills";
const MONEY_SETTINGS_KEY = "commandCenter.moneySettings";
const NOTE_TEMPLATE_WELCOME_KEY = "commandCenterHideNoteTemplateWelcome";
const BACKUP_STORAGE_KEYS = [
  STORAGE_KEY,
  CONTROL_STORAGE_KEY,
  BACKUP_META_KEY,
  PREFERENCES_KEY,
  DASHBOARD_WIDGETS_KEY,
  DASHBOARD_STATUS_META_KEY,
  DASHBOARD_FINANCIAL_META_KEY,
  DASHBOARD_QUEUE_META_KEY,
  COMMAND_NAVIGATION_SETTINGS_KEY,
  DAILY_LEARNING_PANEL_META_KEY,
  RESEARCH_PANEL_META_KEY,
  AUTOMATION_PANEL_META_KEY,
  MONEY_LAB_PANEL_META_KEY,
  CONTENT_STUDIO_PANEL_META_KEY,
  JOURNAL_PANEL_META_KEY,
  NEXT_ACTIONS_PANEL_META_KEY,
  MODULE_CONFIG_KEY,
  CUSTOM_MODULES_KEY,
  COLLAPSE_STATE_KEY,
  PROMPT_LIBRARY_PANEL_META_KEY,
  QUICK_CAPTURE_PANEL_META_KEY,
  PROJECTS_PANEL_META_KEY,
  ...LEGACY_PRIVATE_KEYS,
  ...OPTIONAL_APP_STORAGE_KEYS
];
const BACKUP_FORMAT = "command-center-local-storage-backup";

const suggestedTags = [
  "ChatGPT",
  "Codex",
  "Website",
  "Content",
  "Research",
  "Automation",
  "Prompt",
  "Lesson",
  "Important"
];

const LIBRARY_CATEGORIES = [
  "Lessons",
  "Workflows",
  "Research",
  "Ideas",
  "References",
  "Build Notes",
  "Tools",
  "Other"
];

const PROMPT_CATEGORIES = [
  "ChatGPT",
  "Codex",
  "Research",
  "Content",
  "Automation",
  "Website",
  "Learning",
  "Other"
];

const DEFAULT_PROMPT_LIBRARY_PANELS = [
  {
    id: "favorites",
    icon: "★",
    title: "Favorite Prompts",
    description: "Pinned command templates ready to reuse.",
    pinnedOnly: true,
    matchWords: []
  },
  {
    id: "codex",
    icon: "⌘",
    title: "Codex Handoff Prompts",
    description: "Prompts meant to become build tasks or tests.",
    matchWords: ["codex", "handoff", "build", "task"]
  },
  {
    id: "content",
    icon: "✎",
    title: "Content Prompts",
    description: "Prompts for hooks, posts, scripts, outlines, and publishing.",
    matchWords: ["content", "youtube", "hook", "post", "script"]
  },
  {
    id: "research",
    icon: "⌕",
    title: "Research Prompts",
    description: "Prompts for repo review, tools, links, sources, and discovery.",
    matchWords: ["research", "github", "repo", "source", "tool"]
  },
  {
    id: "automation",
    icon: "ϟ",
    title: "Automation Prompts",
    description: "Prompts for workflows, systems, agents, and automations.",
    matchWords: ["automation", "workflow", "agent", "system"]
  },
  {
    id: "workflows",
    icon: "▧",
    title: "Prompt Workflows",
    description: "Reusable prompt chains and repeatable command patterns.",
    matchWords: ["workflow", "chain", "template", "process"]
  }
];

const DEFAULT_PROMPT_HANDOFF_PANEL = {
  id: "handoff",
  icon: "↗",
  title: "Prompt → Codex Handoff",
  description: "Save prompt → turn into Codex task → test output → log lesson",
  matchWords: ["codex", "handoff", "task", "build"]
};

const DEFAULT_QUICK_CAPTURE_PANELS = [
  {
    id: "recent",
    icon: "◷",
    title: "Recent Captures",
    description: "Latest routed ideas, notes, prompts, tasks, and references."
  },
  {
    id: "destinations",
    icon: "▦",
    title: "Capture Destinations",
    description: "Reliable places Quick Capture can route saved input."
  },
  {
    id: "types",
    icon: "◇",
    title: "Capture Types",
    description: "Intent modes that preselect the right command destinations."
  },
  {
    id: "routes",
    icon: "↪",
    title: "Quick Routes",
    description: "Common intake patterns for fast multi-section saves."
  },
  {
    id: "review",
    icon: "◎",
    title: "Review Later",
    description: "Recent captures that may need follow-up, sorting, or a next action."
  },
  {
    id: "multi",
    icon: "▧",
    title: "Multi-Section Saves",
    description: "Captures saved to more than one Command Center module."
  }
];

const DEFAULT_PROJECT_WORKSPACE_SECTIONS = {
  intake: {
    eyebrow: "Intake",
    title: "Add Project",
    description: "Create a project with status, priority, next action, notes, and tags."
  },
  active: {
    eyebrow: "Workspace",
    title: "Active Projects",
    description: "Projects that need decisions, next actions, progress logs, or cleanup."
  },
  rules: {
    eyebrow: "Operating Rules",
    title: "Project Rules",
    description: "Rules, notes, and reusable constraints connected to projects."
  },
  codexRules: {
    eyebrow: "Codex",
    title: "Codex Prompt Rules",
    description: "Prompt and Codex handoff notes tied to project work."
  },
  buildLogs: {
    eyebrow: "Build Memory",
    title: "Build Logs",
    description: "Progress, wins, decisions, lessons, and build updates from project logs."
  },
  bugs: {
    eyebrow: "Fix Queue",
    title: "Bugs / Fixes",
    description: "Blockers, bugs, failures, and fixes that need attention."
  },
  nextActions: {
    eyebrow: "Execution",
    title: "Next Actions",
    description: "Open tasks and next steps connected to projects."
  },
  relatedNotes: {
    eyebrow: "Context",
    title: "Related Notes",
    description: "Notes, lessons, resources, and library items connected to project names or tags."
  }
};

const QUICK_CAPTURE_DESTINATIONS = [
  { value: "archiveLibrary", label: "Library", section: "archiveLibrary" },
  { value: "library", label: "Prompt Library", section: "library" },
  { value: "actions", label: "Next Actions", section: "actions" },
  { value: "dailyNote", label: "Daily Notes / Daily Learning", section: "dailyLog" },
  { value: "projects", label: "Projects", section: "projects" },
  { value: "moneyTracker", label: "Money Tracker", section: "moneyTracker" },
  { value: "links", label: "GitHub Research Tracker", section: "links" },
  { value: "ideas", label: "Automation Ideas", section: "ideas" },
  { value: "scheduler", label: "Scheduler / Calendar", section: "scheduler" },
  { value: "reminders", label: "Dashboard Reminders", section: "dashboard" }
];

const QUICK_CAPTURE_PROJECT_ROUTES = [
  { value: "", label: "None", aliases: [] },
  { value: "Personal AI Command Center", label: "Personal AI Command Center", aliases: ["command center", "personal ai command center"] },
  { value: "AI Made Easy", label: "AI Made Easy", aliases: ["ai made easy", "youtube", "ai made easy youtube channel"] },
  { value: "NFC / Local Digital Solutions", label: "NFC / Local Digital Solutions", aliases: ["nfc", "local digital", "digital solutions", "nfc / local digital solutions business"] },
  { value: "AI Research Log", label: "AI Research Log", aliases: ["ai research", "research log", "local ai research", "local ai research console"] },
  { value: "Arc Raiders", label: "Arc Raiders", aliases: ["arc raiders", "gaming content"] },
  { value: "Future Ideas / Experiments", label: "Future Ideas / Experiments", aliases: ["future ideas", "experiments", "future ideas / experiments"] }
];

const QUICK_CAPTURE_NOTE_TYPES = [
  "Project Note",
  "Build Log",
  "Bug / Fix",
  "Next Action",
  "Idea",
  "Research",
  "Decision",
  "Reminder"
];

const DEFAULT_LAUNCHER_MODULES = [
  {
    configKey: "dashboard",
    sectionKey: "dashboard",
    icon: "◎",
    title: "Mission Control / Dashboard",
    description: "Central command overview for mission, active work, recent knowledge, money, schedule, and next actions.",
    countLabel: "open tasks",
    status: "Command",
    tone: "green",
    primary: true
  },
  {
    configKey: "promptLibrary",
    legacyConfigKey: "library",
    sectionKey: "library",
    icon: "▰",
    title: "Prompt Library",
    description: "Save, organize, reuse, and convert prompts or Codex workflow notes.",
    countLabel: "saved prompts",
    status: "Live",
    tone: "green"
  },
  {
    configKey: "archiveLibrary",
    legacyConfigKey: "archiveLibrary",
    sectionKey: "archiveLibrary",
    icon: "▥",
    title: "Library",
    description: "Archive lessons, notes, research discoveries, app ideas, references, and reusable knowledge.",
    countLabel: "library items",
    status: "Archive",
    tone: "purple"
  },
  {
    configKey: "dailyLearning",
    legacyConfigKey: "dailyLog",
    sectionKey: "dailyLog",
    icon: "◈",
    title: "Daily Learning",
    description: "Log what you learned, built, tested, and need to remember.",
    countLabel: "learning records",
    status: "Active",
    tone: "green"
  },
  {
    configKey: "githubResearch",
    legacyConfigKey: "links",
    sectionKey: "links",
    icon: "◉",
    title: "GitHub Research Tracker",
    description: "Track repos, tools, references, links, and implementation research.",
    countLabel: "resources",
    status: "Research",
    tone: "cyan"
  },
  {
    configKey: "automationIdeas",
    legacyConfigKey: "ideas",
    sectionKey: "ideas",
    icon: "ϟ",
    title: "Automation Ideas",
    description: "Capture repeatable systems, agent concepts, and validation candidates.",
    countLabel: "ideas",
    status: "Lab",
    tone: "amber"
  },
  {
    configKey: "pasteNotes",
    legacyConfigKey: "pasteNotes",
    sectionKey: "quickCapture",
    icon: "▤",
    title: "Quick Capture",
    description: "Send one idea to notes, tasks, prompts, projects, research, reminders, or multiple sections.",
    countLabel: "recent captures",
    status: "Capture",
    tone: "green"
  },
  {
    configKey: "projects",
    legacyConfigKey: "projects",
    sectionKey: "projects",
    icon: "◎",
    title: "Projects",
    description: "Track builds, statuses, blockers, next actions, and progress logs.",
    countLabel: "projects",
    status: "Mission",
    tone: "green"
  },
  {
    configKey: "moneyTracker",
    sectionKey: "moneyTracker",
    icon: "$",
    title: "Money Tracker",
    description: "Track income, expenses, bills, budgets, goals, and project costs.",
    countLabel: "money records",
    status: "Finance",
    tone: "green"
  },
  {
    configKey: "scheduler",
    sectionKey: "scheduler",
    icon: "□",
    title: "Scheduler / Calendar",
    description: "Plan dated work, time blocks, reviews, reminders, and project appointments.",
    countLabel: "open schedule items",
    status: "Schedule",
    tone: "cyan"
  },
  {
    configKey: "nextActions",
    legacyConfigKey: "actions",
    sectionKey: "actions",
    icon: "☑",
    title: "Next Actions",
    description: "Prioritize concrete tasks, due dates, completion, and handoffs.",
    countLabel: "open tasks",
    status: "Queue",
    tone: "red"
  },
  {
    configKey: "settingsBackup",
    legacyConfigKey: "settings",
    sectionKey: "settings",
    icon: "⚙",
    title: "Settings / Backup",
    description: "Export, import, restore, reset, and tune Command Center preferences.",
    countLabel: "total records",
    status: "Backup",
    tone: "amber"
  }
];

const FINAL_LAUNCHER_MODULE_ORDER = [
  "dashboard",
  "pasteNotes",
  "projects",
  "nextActions",
  "dailyLearning",
  "archiveLibrary",
  "scheduler",
  "moneyTracker",
  "githubResearch",
  "automationIdeas",
  "promptLibrary",
  "settingsBackup"
];

const DEFAULT_COMMAND_NAVIGATION_IDS = [
  "pasteNotes",
  "projects",
  "nextActions",
  "scheduler",
  "dailyLearning",
  "archiveLibrary",
  "moneyTracker",
  "settingsBackup"
];

const COMMAND_NAVIGATION_BASE_SHORTCUTS = [
  {
    configKey: "appHub",
    sectionKey: "appHub",
    icon: "▦",
    title: "App Launcher",
    description: "Open the full module drawer and every protected Command Center app.",
    countLabel: "modules",
    status: "Apps",
    tone: "purple"
  }
];

const BRAIN_CATEGORIES = ["All", "Build", "Research", "Content", "Money", "Learning", "Operations"];

const BRAIN_NODES = [
  {
    id: "quickCapture",
    title: "Quick Capture",
    category: "Capture",
    description: "Fast intake for routing one idea, note, prompt, task, or reminder into the right Command Center sections.",
    route: "quickCapture",
    related: ["archiveLibrary", "dailyNotes", "notes", "promptLibrary", "projects", "codexTasks"],
    icon: "▤",
    status: "Live",
    position: { x: 18, y: 24 }
  },
  {
    id: "pasteNotes",
    title: "Paste Notes",
    category: "Capture",
    description: "Structured capture flow for pasted notes that need to become saved knowledge, tasks, or project context.",
    route: "quickCapture",
    related: ["quickCapture", "archiveLibrary", "notes", "dailyNotes"],
    icon: "▧",
    status: "Live",
    position: { x: 18, y: 36 }
  },
  {
    id: "dailyNotes",
    title: "Daily Notes",
    category: "Capture",
    description: "Daily notes and learning records that preserve what you learned, built, and need to remember.",
    route: "dailyLog",
    related: ["dailyLearning", "archiveLibrary", "lessonsLearned"],
    icon: "◈",
    status: "Live",
    position: { x: 22, y: 52 }
  },
  {
    id: "notes",
    title: "Notes / Lessons",
    category: "Capture",
    description: "Saved lessons, reminders, and reusable takeaways that should stay easy to find.",
    route: "notes",
    related: ["quickCapture", "dailyNotes", "archiveLibrary", "lessonsLearned"],
    icon: "▤",
    status: "Live",
    position: { x: 25, y: 64 }
  },
  {
    id: "archiveLibrary",
    title: "Library",
    category: "Research",
    description: "Broad long-term knowledge archive for lessons, workflows, references, research discoveries, and build notes.",
    route: "archiveLibrary",
    related: ["quickCapture", "aiResearchLab", "promptLibrary", "lessonsLearned"],
    icon: "▥",
    status: "Live",
    position: { x: 40, y: 22 }
  },
  {
    id: "dailyLearning",
    title: "Daily Learning",
    category: "Research",
    description: "Daily learning log for what you studied, built, got stuck on, and need to remember.",
    route: "dailyLog",
    related: ["dailyNotes", "archiveLibrary", "learningGoals", "contentIdeas"],
    icon: "◈",
    status: "Live",
    position: { x: 42, y: 34 }
  },
  {
    id: "dashboard",
    title: "Dashboard",
    category: "Operations",
    description: "The central command overview for mission, priorities, active queues, reminders, and overall system status.",
    route: "dashboard",
    related: ["currentMission", "projects", "scheduler", "finance", "adminOps"],
    icon: "◎",
    status: "Live",
    position: { x: 49, y: 18 }
  },
  {
    id: "currentMission",
    title: "Current Mission",
    category: "Build",
    description: "The active priority everything else should connect back to when deciding what to build, learn, ship, or schedule.",
    route: "dashboard",
    related: ["dashboard", "projects", "codexTasks", "buildLogs", "scheduler"],
    icon: "◈",
    status: "Dashboard Area",
    position: { x: 50, y: 50 },
    actions: ["Review the active mission.", "Choose the next concrete action.", "Connect work back to a project or build log."]
  },
  {
    id: "projects",
    title: "Projects",
    category: "Build",
    description: "Active and parked builds, their statuses, next actions, blockers, and progress logs.",
    route: "projects",
    related: ["currentMission", "codexTasks", "buildLogs", "moneyIdeas", "lessonsLearned"],
    icon: "▱",
    status: "Live",
    position: { x: 62, y: 24 }
  },
  {
    id: "codexTasks",
    title: "Codex Tasks",
    category: "Build",
    description: "Implementation tasks, experiments, handoffs, results, and lessons from Codex-assisted work.",
    route: "experiments",
    related: ["projects", "promptLibrary", "buildLogs", "currentMission"],
    icon: "⌘",
    status: "Live",
    position: { x: 74, y: 39 }
  },
  {
    id: "promptLibrary",
    title: "Prompt Library",
    category: "Research",
    description: "Reusable prompts, Codex handoffs, tool notes, and workflow patterns that can be reused across builds.",
    route: "library",
    related: ["codexTasks", "aiLibrary", "automationIdeas", "contentIdeas"],
    icon: "▰",
    status: "Live",
    position: { x: 30, y: 40 }
  },
  {
    id: "buildLogs",
    title: "Build Logs",
    category: "Build",
    description: "A running record of shipped changes, blockers, decisions, wins, and build momentum.",
    route: "journal",
    related: ["projects", "codexTasks", "lessonsLearned", "currentMission"],
    icon: "▣",
    status: "Live",
    position: { x: 78, y: 58 }
  },
  {
    id: "aiResearchLab",
    title: "AI Research Lab",
    category: "Research",
    description: "Research intake for tools, repositories, workflows, and AI systems worth studying or testing.",
    route: "links",
    related: ["aiLibrary", "contentIdeas", "moneyIdeas", "learningGoals", "automationIdeas"],
    icon: "◉",
    status: "Live",
    position: { x: 30, y: 24 }
  },
  {
    id: "aiLibrary",
    title: "AI Library",
    category: "Research",
    description: "Long-term knowledge storage for saved lessons, references, notes, and reusable AI workflow context.",
    route: "archiveLibrary",
    related: ["aiResearchLab", "promptLibrary", "projects", "lessonsLearned", "contentIdeas"],
    icon: "▥",
    status: "Live",
    position: { x: 46, y: 18 }
  },
  {
    id: "contentIdeas",
    title: "Content Ideas",
    category: "Content",
    description: "Creative ideas, hooks, outlines, posts, and videos that can be connected to lessons, research, and money ideas.",
    route: "content",
    related: ["aiResearchLab", "aiLibrary", "websiteIdeas", "lessonsLearned", "moneyIdeas"],
    icon: "✎",
    status: "Live",
    position: { x: 25, y: 57 }
  },
  {
    id: "websiteIdeas",
    title: "Website Ideas",
    category: "Content",
    description: "Website, article, and public asset ideas that turn notes, lessons, projects, and content into publishable work.",
    route: "websitePipeline",
    related: ["contentIdeas", "moneyIdeas", "projects", "lessonsLearned"],
    icon: "◍",
    status: "Live",
    position: { x: 65, y: 72 }
  },
  {
    id: "moneyIdeas",
    title: "Money Ideas",
    category: "Money",
    description: "Offers, products, templates, services, and validation tests connected to projects, content, and operations.",
    route: "money",
    related: ["finance", "projects", "contentIdeas", "websiteIdeas", "adminOps"],
    icon: "◇",
    status: "Live",
    position: { x: 71, y: 69 }
  },
  {
    id: "learningGoals",
    title: "Learning Goals",
    category: "Learning",
    description: "Learning targets and daily notes that turn research and building into retained capability.",
    route: "dailyLog",
    related: ["aiResearchLab", "aiLibrary", "projects", "lessonsLearned"],
    icon: "△",
    status: "Live",
    position: { x: 58, y: 76 }
  },
  {
    id: "automationIdeas",
    title: "Automation Ideas",
    category: "Operations",
    description: "Repeatable systems, agent ideas, and automation candidates before they become active workflows.",
    route: "ideas",
    related: ["aiResearchLab", "promptLibrary", "codexTasks", "automations"],
    icon: "ϟ",
    status: "Live",
    position: { x: 65, y: 86 }
  },
  {
    id: "lessonsLearned",
    title: "Lessons Learned",
    category: "Learning",
    description: "Durable takeaways from builds, content, research, and experiments that should influence future work.",
    route: "notes",
    related: ["buildLogs", "aiLibrary", "contentIdeas", "learningGoals"],
    icon: "▤",
    status: "Live",
    position: { x: 38, y: 75 }
  },
  {
    id: "scheduler",
    title: "Scheduler / Calendar",
    category: "Operations",
    description: "Time planning for mission work, project reviews, admin follow-up, and financial operating rhythms.",
    related: ["dashboard", "currentMission", "projects", "adminOps", "finance"],
    icon: "□",
    status: "Planned",
    position: { x: 43, y: 82 }
  },
  {
    id: "finance",
    title: "Finance / Income-Spend Tracker",
    category: "Money",
    description: "A planned operating view for income, spend, experiments, and the financial side of projects.",
    related: ["moneyIdeas", "projects", "adminOps", "dashboard"],
    icon: "$",
    status: "Planned",
    position: { x: 34, y: 69 }
  },
  {
    id: "adminOps",
    title: "Admin / Operations",
    category: "Operations",
    description: "Backup, settings, maintenance, recurring reviews, and the operational work that keeps the system usable.",
    route: "settings",
    related: ["scheduler", "finance", "automations", "projects", "moneyIdeas"],
    icon: "⚙",
    status: "Live",
    position: { x: 83, y: 77 }
  },
  {
    id: "nextActions",
    title: "Next Actions",
    category: "Operations",
    description: "Concrete execution queue for tasks, priorities, due dates, and work that needs a next step.",
    route: "actions",
    related: ["dashboard", "projects", "currentMission", "scheduler"],
    icon: "☑",
    status: "Live",
    position: { x: 55, y: 62 }
  },
  {
    id: "resumeWork",
    title: "Resume Work / Come Back Later",
    category: "Operations",
    description: "Return to parked projects, paused ideas, and work that should not clutter today.",
    route: "projects",
    related: ["dashboard", "projects", "nextActions", "currentMission"],
    icon: "↪",
    status: "Live",
    position: { x: 58, y: 68 }
  },
  {
    id: "appHub",
    title: "App Launcher",
    category: "Operations",
    description: "The app drawer for opening protected default modules and custom workspaces.",
    route: "appHub",
    related: ["dashboard", "brainMap", "settings"],
    icon: "▦",
    status: "Live",
    position: { x: 85, y: 18 }
  },
  {
    id: "brainMap",
    title: "Brain / System Map",
    category: "Operations",
    description: "This relationship map: a navigation and thinking layer for the Command Center.",
    route: "brain",
    related: ["appHub", "dashboard", "settings"],
    icon: "⌬",
    status: "Live",
    position: { x: 85, y: 34 }
  },
  {
    id: "settings",
    title: "Settings / Backup",
    category: "Operations",
    description: "Backup, restore, preferences, and data control for the local Command Center.",
    route: "settings",
    related: ["appHub", "brainMap", "adminOps"],
    icon: "⚙",
    status: "Live",
    position: { x: 86, y: 50 }
  },
  {
    id: "automations",
    title: "Automations",
    category: "Operations",
    description: "A planned home for live automations once ideas have been validated and are ready to run as systems.",
    related: ["automationIdeas", "adminOps", "promptLibrary", "codexTasks"],
    icon: "◆",
    status: "Planned",
    position: { x: 70, y: 87 }
  },
  {
    id: "moneyTracker",
    title: "Money Tracker",
    category: "Money",
    description: "Actual finance tracker for income, expenses, bills, budgets, goals, and project/tool costs.",
    route: "moneyTracker",
    related: ["finance", "moneyIdeas", "projects"],
    icon: "$",
    status: "Live",
    position: { x: 82, y: 66 }
  },
  {
    id: "publicWebsite",
    title: "Website / Public Version",
    category: "Content",
    description: "Public-facing publishing destination when private notes become safe website assets.",
    route: "websitePipeline",
    related: ["websiteIdeas", "contentIdeas", "lessonsLearned"],
    icon: "◌",
    status: "Pipeline",
    position: { x: 78, y: 73 }
  }
];

const BRAIN_FILTERS = [
  { value: "All", label: "Show All" },
  { value: "Capture", label: "Capture" },
  { value: "Build", label: "Build" },
  { value: "Research", label: "Learn" },
  { value: "Content", label: "Create" },
  { value: "Money", label: "Money" },
  { value: "Operations", label: "System" }
];

const BRAIN_CLUSTERS = [
  {
    id: "capture",
    title: "Capture",
    description: "Get raw input into the system without losing context.",
    filter: "Capture",
    nodes: ["quickCapture", "pasteNotes", "dailyNotes", "notes"]
  },
  {
    id: "learn",
    title: "Think / Learn",
    description: "Store research, prompts, lessons, references, and reusable knowledge.",
    filter: "Research",
    nodes: ["archiveLibrary", "promptLibrary", "dailyLearning", "aiResearchLab"]
  },
  {
    id: "build",
    title: "Build",
    description: "Turn ideas into shipped work, experiments, automations, and build logs.",
    filter: "Build",
    nodes: ["projects", "codexTasks", "automationIdeas", "websiteIdeas", "buildLogs"]
  },
  {
    id: "execute",
    title: "Execute",
    description: "Decide what matters now and move it through action.",
    filter: "Operations",
    nodes: ["dashboard", "currentMission", "nextActions", "scheduler", "resumeWork"]
  },
  {
    id: "createMoney",
    title: "Create / Monetize",
    description: "Connect content, website ideas, and monetization experiments.",
    filter: "Content",
    nodes: ["contentIdeas", "moneyIdeas", "moneyTracker", "publicWebsite"]
  },
  {
    id: "system",
    title: "System / Control",
    description: "Open modules, manage backups, and understand the operating system.",
    filter: "Operations",
    nodes: ["appHub", "brainMap", "settings", "adminOps"]
  }
];

const BRAIN_WORKFLOWS = [
  {
    title: "Capture to Build",
    description: "Turn rough input into organized work.",
    nodes: ["quickCapture", "archiveLibrary", "nextActions", "projects"]
  },
  {
    title: "Research to Codex",
    description: "Move a research note into implementation.",
    nodes: ["aiResearchLab", "archiveLibrary", "projects", "codexTasks", "buildLogs"]
  },
  {
    title: "Prompt to Lesson",
    description: "Use prompts, test with Codex, and keep the result.",
    nodes: ["promptLibrary", "codexTasks", "buildLogs", "lessonsLearned"]
  },
  {
    title: "Learning to Publishing",
    description: "Convert learning into useful content.",
    nodes: ["dailyLearning", "archiveLibrary", "contentIdeas", "websiteIdeas"]
  },
  {
    title: "Automation Build Path",
    description: "Validate an automation and schedule the work.",
    nodes: ["automationIdeas", "projects", "scheduler", "codexTasks"]
  },
  {
    title: "Money Idea Path",
    description: "Shape an offer into content or a public asset.",
    nodes: ["moneyIdeas", "contentIdeas", "websiteIdeas"]
  },
  {
    title: "Tool Cost Path",
    description: "Track real spend when Money Tracker is added.",
    nodes: ["moneyTracker", "projects", "adminOps"]
  }
];

const sections = {
  projects: {
    title: "Projects",
    placeholder: "Add a project...",
    starterItems: [
      "Portfolio Website",
      "AI Workflow Dashboard",
      "Project Notes Template"
    ]
  },
  ideas: {
    title: "Idea Inbox",
    placeholder: "Capture a raw idea..."
  },
  notes: {
    title: "Notes / Lessons",
    placeholder: "Save a lesson or useful note..."
  },
  links: {
    title: "Useful Links / Resources",
    placeholder: "Paste a useful link or resource..."
  },
  journal: {
    title: "Progress Journal",
    placeholder: "What did you work on or learn?"
  },
  content: {
    title: "Content Studio",
    placeholder: "Add a video, post, or series idea..."
  },
  money: {
    title: "Money Lab",
    placeholder: "Add a generic product, offer, or business idea..."
  },
  experiments: {
    title: "Codex Experiments",
    placeholder: "Describe an experiment to try..."
  },
  websitePipeline: {
    title: "Website Pipeline",
    placeholder: "Track a sample note, lesson, idea, or experiment that could become public content..."
  },
  actions: {
    title: "Next Actions",
    placeholder: "Add a clear next action...",
    usesDone: true
  },
  library: {
    title: "Prompt Library",
    placeholder: "Add a prompt, tool, note, workflow, or AI reference...",
    starterItems: [
      "ChatGPT Notes",
      "Codex Notes",
      "Useful Prompts",
      "AI Tools",
      "Workflow Ideas",
      "MCP / API Notes",
      "Lessons Learned"
    ]
  },
  archiveLibrary: {
    title: "Library",
    placeholder: "Save long-term knowledge, lessons, references, or reusable notes..."
  }
};

const pageTitles = {
  dashboard: "Dashboard",
  appHub: "App Launcher",
  quickCapture: "Quick Capture",
  dailyLog: "Daily Notes / Learning Log",
  scheduler: "Scheduler / Calendar",
  moneyTracker: "Money Tracker",
  settings: "Settings / Backup"
};

const FINAL_VISIBLE_SECTIONS = new Set([
  "dashboard",
  "appHub",
  "quickCapture",
  "dailyLog",
  "projects",
  "actions",
  "archiveLibrary",
  "scheduler",
  "moneyTracker",
  "links",
  "ideas",
  "library",
  "settings"
]);

const emptyMessages = {
  projects: "No projects yet. Add a project you want to move forward.",
  ideas: "No ideas yet. Capture a thought before it disappears.",
  notes: "No notes yet. Save a lesson, reminder, or useful pattern.",
  links: "No resources yet. Add a useful link you want to find again.",
  journal: "No journal entries yet. Log a small win or lesson from today.",
  content: "No content ideas yet. Capture one from your next lesson or project.",
  money: "No money ideas yet. Save an offer, product, or experiment to explore.",
  experiments: "No Codex experiments yet. Log your next ChatGPT or Codex workflow test.",
  websitePipeline: "No website pipeline items yet. Convert a lesson, note, or experiment into a future post idea.",
  actions: "No next actions yet. Add one clear task to move something forward.",
  library: "No prompts yet. Save a reusable prompt, Codex handoff, or prompt workflow here.",
  archiveLibrary: "No Library items yet. Save lessons, references, discoveries, workflows, or reusable knowledge here.",
  dailyLog: "No daily logs yet. Add one to track what you learned and built.",
  search: "No entries found. Try a different search or filter.",
  globalSearch: "No global results found. Try a broader word, project name, or tag.",
  progressLogs: "No progress logs yet. Add an update, win, blocker, decision, lesson, or next step.",
  resources: "No resources yet. Add a useful link, tool, guide, or reference."
};

const navItems = document.querySelectorAll(".nav-item");
const pages = document.querySelectorAll(".page");
const pageTitle = document.querySelector("#pageTitle");
const searchInput = document.querySelector("#searchInput");
const tagFilter = document.querySelector("#tagFilter");
const sortSelect = document.querySelector("#sortSelect");
const statusFilter = document.querySelector("#statusFilter");
const priorityFilter = document.querySelector("#priorityFilter");
const typeFilter = document.querySelector("#typeFilter");
const typeFilterLabel = document.querySelector("#typeFilterLabel");
const sortControlWrap = document.querySelector("#sortControlWrap");
const statusControlWrap = document.querySelector("#statusControlWrap");
const priorityControlWrap = document.querySelector("#priorityControlWrap");
const typeControlWrap = document.querySelector("#typeControlWrap");
const brainSearch = document.querySelector("#brainSearch");
const brainFilters = document.querySelector("#brainFilters");
const brainNodeRail = document.querySelector("#brainNodeRail");
const brainMap = document.querySelector("#brainMap");
const brainConnections = document.querySelector("#brainConnections");
const brainMiniMap = document.querySelector("#brainMiniMap");
const brainDetailPanel = document.querySelector("#brainDetailPanel");
const brainFocusToggle = document.querySelector("#brainFocusToggle");
const brainFitView = document.querySelector("#brainFitView");
const brainWorkflowPaths = document.querySelector("#brainWorkflowPaths");
const brainRelatedConnections = document.querySelector("#brainRelatedConnections");
const brainRecentActivityCount = document.querySelector("#brainRecentActivityCount");
const globalSearchInput = document.querySelector("#globalSearchInput");
const globalSearchResults = document.querySelector("#globalSearchResults");
const topSearchResults = document.querySelector("#topSearchResults");
const backupReminder = document.querySelector("#backupReminder");
const focusInput = document.querySelector("#focusInput");
const saveFocusBtn = document.querySelector("#saveFocusBtn");
const addDailyNoteBtn = document.querySelector("#addDailyNoteBtn");
const dailyNotesList = document.querySelector("#dailyNotesList");
const recentDailyLog = document.querySelector("#recentDailyLog");
const recentContentStudio = document.querySelector("#recentContentStudio");
const recentMoneyLab = document.querySelector("#recentMoneyLab");
const recentExperiment = document.querySelector("#recentExperiment");
const recentWebsitePipeline = document.querySelector("#recentWebsitePipeline");
const recentResource = document.querySelector("#recentResource");
const openQuickCaptureBtn = document.querySelector("#openQuickCaptureBtn");
const quickCaptureModal = document.querySelector("#quickCaptureModal");
const quickCaptureForm = document.querySelector("#quickCaptureForm");
const closeQuickCaptureBtn = document.querySelector("#closeQuickCaptureBtn");
const cancelQuickCaptureBtn = document.querySelector("#cancelQuickCaptureBtn");
const previewQuickCaptureBtn = document.querySelector("#previewQuickCaptureBtn");
const quickCapturePreview = document.querySelector("#quickCapturePreview");
const quickCaptureIntent = document.querySelector("#quickCaptureIntent");
const recentCapturesList = document.querySelector("#recentCapturesList");
const recentCapturesCount = document.querySelector("#recentCapturesCount");
const appToast = document.querySelector("#appToast");
const appLauncherSearch = document.querySelector("#appLauncherSearch");
const appLauncherCategory = document.querySelector("#appLauncherCategory");
const appLauncherResetFilters = document.querySelector("#appLauncherResetFilters");
const launcherTotalModules = document.querySelector("#launcherTotalModules");
const launcherActiveModules = document.querySelector("#launcherActiveModules");
const launcherCustomModules = document.querySelector("#launcherCustomModules");
const libraryDetailModal = document.querySelector("#libraryDetailModal");
const libraryDetailBody = document.querySelector("#libraryDetailBody");
const libraryDetailTitle = document.querySelector("#libraryDetailTitle");
const libraryDetailEyebrow = document.querySelector("#libraryDetailEyebrow");
const closeLibraryDetailBtn = document.querySelector("#closeLibraryDetailBtn");
const structuredNoteModal = document.querySelector("#structuredNoteModal");
const structuredNoteForm = document.querySelector("#structuredNoteForm");
const structuredNotePreview = document.querySelector("#structuredNotePreview");
const closeStructuredNoteBtn = document.querySelector("#closeStructuredNoteBtn");
const cancelStructuredNoteBtn = document.querySelector("#cancelStructuredNoteBtn");
const previewStructuredNoteBtn = document.querySelector("#previewStructuredNoteBtn");
const structuredNoteDestination = document.querySelector("#structuredNoteDestination");
const noteTemplateWelcomeModal = document.querySelector("#noteTemplateWelcomeModal");
const closeNoteTemplateWelcomeBtn = document.querySelector("#closeNoteTemplateWelcomeBtn");
const gotNoteTemplateWelcomeBtn = document.querySelector("#gotNoteTemplateWelcomeBtn");
const hideNoteTemplateWelcomeBtn = document.querySelector("#hideNoteTemplateWelcomeBtn");
const viewNoteTemplateExamplesBtn = document.querySelector("#viewNoteTemplateExamplesBtn");
const noteTemplateExamples = document.querySelector("#noteTemplateExamples");
const globalPasteNoteBtn = document.querySelector("#globalPasteNoteBtn");
const viewDemoDashboardLink = document.querySelector("#viewDemoDashboardLink");
const focusTabs = document.querySelectorAll(".focus-tab");
const focusPanels = document.querySelectorAll("[data-focus-panel]");

let currentSection = "dashboard";
let currentFocusView = "today";
let commandNavigationCustomizeMode = false;
let expandedDailyLearningLogs = {};
let dailyLearningFilter = "all";
let dailyLearningSourceFilter = "all";
let dailyLearningTopicFilter = "";
let dailyLearningSort = "newest";
let dailyLearningSearch = "";
let expandedDashboardReminders = {};
let expandedDashboardActionNotes = {};
let showAllDashboardReminders = false;
let expandedJournalEntries = {};
let selectedBrainNodeId = "currentMission";
let brainCategoryFilter = "All";
let brainFocusMode = false;
let appData = loadData();
let appLauncherFilters = { search: "", category: "" };
let libraryCategoryFilter = "";
let promptCategoryFilter = "";
let promptLibraryPanelMeta = loadPromptLibraryPanelMeta();
let quickCapturePanelMeta = loadQuickCapturePanelMeta();
let projectsPanelMeta = loadProjectsPanelMeta();
let dailyLearningPanelMeta = loadDailyLearningPanelMeta();
let researchPanelMeta = loadResearchPanelMeta();
let automationPanelMeta = loadAutomationPanelMeta();
let moneyLabPanelMeta = loadMoneyLabPanelMeta();
let contentStudioPanelMeta = loadContentStudioPanelMeta();
let journalPanelMeta = loadJournalPanelMeta();
let nextActionsPanelMeta = loadNextActionsPanelMeta();
let editingEntry = null;
let editingWeeklyGoalId = null;
let editingProjectId = null;
let editingTaskId = null;
let editingDailyLogId = null;
let editingContentId = null;
let editingMoneyId = null;
let editingMoneyTrackerEntryId = null;
let editingMoneyGoalId = null;
let editingMoneyBudgetId = null;
let editingMoneyBillId = null;
let moneyTrackerEntryMode = "expense";
let editingExperimentId = null;
let editingPipelineId = null;
let editingResourceId = null;
let resourceFilter = "all";
let automationFilter = "all";
let moneyLabFilter = "all";
let editingScheduleItemId = null;
let expandedNextActionNotes = {};
let selectedProjectWorkspaceId = null;
let expandedProjectWorkspaceItems = {};
let showAllProjectActivity = false;
let openProgressProjectId = null;
let editingProgressLogId = null;
let editingMissionLogId = null;
let expandedCards = {};
let backupMeta = loadBackupMeta();
let appPreferences = loadPreferences();
let controlState = loadControlState();
let dashboardWidgets = loadDashboardWidgets();
let dashboardStatusMeta = loadDashboardStatusMeta();
let dashboardFinancialMeta = loadDashboardFinancialMeta();
let dashboardQueueMeta = loadDashboardQueueMeta();
let moduleConfig = loadModuleConfig();
let customModules = loadCustomModules();
let collapseState = loadCollapseState();
let scheduleItems = loadScheduleItems();
let weeklyGoals = loadWeeklyGoals();
let projectWorkspaces = loadProjectWorkspaces();
let moneyEntries = loadMoneyEntries();
let moneyGoals = loadMoneyGoals();
let moneyBudgets = loadMoneyBudgets();
let moneyBills = loadMoneyBills();
let moneySettings = loadMoneySettings();
let commandNavigationSettings = loadCommandNavigationSettings();
let schedulerSelectedDate = getLocalDateValue();
let schedulerCalendarMonth = getLocalMonthValue();
let schedulerFilter = "All";
let selectedMoneyMonth = moneySettings.selectedMonth || getLocalMonthValue();

clearLegacyPrivateStorage();

const defaultSortOptions = [
  { value: "newest", label: "Newest first" },
  { value: "oldest", label: "Oldest first" },
  { value: "pinned", label: "Pinned first" },
  { value: "title", label: "Title A-Z" }
];

const sectionControlConfig = {
  ideas: { sort: defaultSortOptions },
  library: { sort: defaultSortOptions },
  archiveLibrary: { sort: defaultSortOptions },
  dailyLog: {
    sort: [
      { value: "newest", label: "Newest first" },
      { value: "oldest", label: "Oldest first" },
      { value: "title", label: "Title A-Z" }
    ]
  },
  actions: {
    sort: [
      { value: "newest", label: "Newest first" },
      { value: "oldest", label: "Oldest first" },
      { value: "pinned", label: "Pinned first" },
      { value: "priority", label: "Priority" },
      { value: "title", label: "Title A-Z" }
    ],
    priority: ["High", "Medium", "Low"],
    status: ["Not Done", "Done"]
  },
  content: {
    sort: [...defaultSortOptions, { value: "status", label: "Status" }],
    status: ["Idea", "Drafting", "Ready", "Posted", "Later"],
    typeLabel: "Content Type",
    type: ["YouTube Video", "YouTube Short", "TikTok/Reel", "Website Post", "Guide", "Social Post"]
  },
  money: {
    sort: [...defaultSortOptions, { value: "status", label: "Status" }],
    status: ["Idea", "Researching", "Testing", "Active", "Paused", "Done", "Later"],
    typeLabel: "Type",
    type: ["Service", "Digital Product", "Template", "App / Tool", "Automation Service", "Other"]
  },
  experiments: {
    sort: [
      { value: "newest", label: "Newest first" },
      { value: "oldest", label: "Oldest first" },
      { value: "pinned", label: "Pinned first" },
      { value: "title", label: "Title A-Z" }
    ],
    typeLabel: "Tool Used",
    type: ["ChatGPT", "Codex", "ChatGPT + Codex", "Other AI Tool"]
  },
  websitePipeline: {
    sort: [...defaultSortOptions, { value: "status", label: "Status" }],
    status: ["Idea", "Outline", "Drafting", "Ready to Publish", "Published", "Later"],
    typeLabel: "Source Type",
    type: ["AI Library Note", "Daily Learning Log", "Codex Experiment", "Project Update", "Content Idea", "Money Lab Idea", "Other"]
  },
  links: {
    sort: defaultSortOptions,
    typeLabel: "Category",
    type: ["AI Tool", "Coding", "Website / Blogging", "Content Creation", "Business", "Tech Help", "Learning Resource", "Reference", "Other"]
  }
};

// Read saved data from localStorage, or create default data the first time.
function loadData() {
  const savedData = localStorage.getItem(STORAGE_KEY);

  if (savedData) {
    try {
      return JSON.parse(savedData);
    } catch (error) {
      console.warn("Saved Command Center data was unreadable. Loading safe demo defaults instead.", error);
    }
  }

  return createPublicDemoData();
}

function clearLegacyPrivateStorage() {
  // Legacy keys may still contain user data from older local builds. Keep them
  // available so backup/export can preserve them instead of silently deleting.
}

function createPublicDemoData() {
  return {
    focus: "",
    currentMission: createDefaultMission(),
    missionLogs: [],
    dailyNotes: [],
    dailyLogs: [],
    projects: [],
    ideas: [],
    notes: [],
    links: [],
    journal: [],
    content: [],
    money: [],
    experiments: [],
    websitePipeline: [],
    actions: [],
    library: [],
    archiveLibrary: [],
    captureHistory: []
  };
}

// Add new data fields when someone opens the app with older saved data.
function ensureDataShape() {
  if (!Array.isArray(appData.dailyNotes)) {
    appData.dailyNotes = [];
  }

  if (!Array.isArray(appData.archiveLibrary)) {
    appData.archiveLibrary = [];
  }

  if (!Array.isArray(appData.captureHistory)) {
    appData.captureHistory = [];
  }

  if (!appData.currentMission || typeof appData.currentMission !== "object") {
    appData.currentMission = createDefaultMission();
  }

  appData.currentMission = {
    ...createDefaultMission(),
    ...appData.currentMission
  };

  if (!Array.isArray(appData.missionLogs)) {
    appData.missionLogs = [];
  }

  if (!Array.isArray(appData.dailyLogs)) {
    appData.dailyLogs = [];
  }

  Object.keys(sections).forEach((sectionKey) => {
    if (!Array.isArray(appData[sectionKey])) {
      appData[sectionKey] = sections[sectionKey].starterItems
        ? sections[sectionKey].starterItems.map((text) => createEntry(text))
        : [];
    }

    appData[sectionKey].forEach((entry) => {
      if (!Array.isArray(entry.tags)) {
        entry.tags = [];
      }

      if (typeof entry.pinned !== "boolean") {
        entry.pinned = false;
      }

      if (sectionKey === "projects") {
        migrateProjectEntry(entry);
      }

      if (sectionKey === "actions") {
        migrateTaskEntry(entry);
      }

      if (sectionKey === "content") {
        migrateContentEntry(entry);
      }

      if (sectionKey === "money") {
        migrateMoneyEntry(entry);
      }

      if (sectionKey === "experiments") {
        migrateExperimentEntry(entry);
      }

      if (sectionKey === "websitePipeline") {
        migratePipelineEntry(entry);
      }

      if (sectionKey === "links") {
        migrateResourceEntry(entry);
      }
    });
  });

  // Keep load-time shape fixes in memory only. Do not write normalized data back
  // to localStorage until the user makes an explicit save/edit action.
}

// Older project entries only had a text field. This keeps them usable.
function migrateProjectEntry(project) {
  if (!project.name) {
    project.name = project.text || "Untitled Project";
  }

  if (!project.status) {
    project.status = "Active";
  }

  if (!project.priority) {
    project.priority = "Medium";
  }

  if (!project.description) {
    project.description = "";
  }

  if (!project.nextAction) {
    project.nextAction = "";
  }

  if (!project.notes) {
    project.notes = "";
  }

  if (!Array.isArray(project.progressLogs)) {
    project.progressLogs = [];
  }
}

// Older Next Actions only had a text field. This keeps them usable as tasks.
function migrateTaskEntry(task) {
  if (!task.title) {
    task.title = task.text || "Untitled Task";
  }

  if (!task.relatedProject) {
    task.relatedProject = "";
  }

  if (!task.priority) {
    task.priority = "Medium";
  }

  if (!task.dueDate) {
    task.dueDate = "";
  }

  if (!task.notes) {
    task.notes = "";
  }

  if (typeof task.done !== "boolean") {
    task.done = false;
  }
}

// Older Content Ideas only had a text field. This upgrades them safely.
function migrateContentEntry(contentIdea) {
  if (!contentIdea.title) {
    contentIdea.title = contentIdea.text || "Untitled Content Idea";
  }

  if (!contentIdea.contentType) {
    contentIdea.contentType = "YouTube Video";
  }

  if (!contentIdea.platform) {
    contentIdea.platform = "";
  }

  if (!contentIdea.status) {
    contentIdea.status = "Idea";
  }

  if (!contentIdea.hook) {
    contentIdea.hook = "";
  }

  if (!contentIdea.outline) {
    contentIdea.outline = "";
  }

  if (!contentIdea.relatedProject) {
    contentIdea.relatedProject = "";
  }
}

// Older Money Ideas only had a text field. This upgrades them safely.
function migrateMoneyEntry(moneyIdea) {
  if (!moneyIdea.title) {
    moneyIdea.title = moneyIdea.text || "Untitled Money Idea";
  }

  if (!moneyIdea.type) {
    moneyIdea.type = "Other";
  }

  if (!moneyIdea.status) {
    moneyIdea.status = "Idea";
  }

  if (!moneyIdea.difficulty) {
    moneyIdea.difficulty = "Medium";
  }

  if (!moneyIdea.potential) {
    moneyIdea.potential = "Medium";
  }

  if (!moneyIdea.firstStep) {
    moneyIdea.firstStep = "";
  }

  if (!moneyIdea.notes) {
    moneyIdea.notes = "";
  }

  if (!moneyIdea.relatedProject) {
    moneyIdea.relatedProject = "";
  }

  if (!moneyIdea.relatedContentIdea) {
    moneyIdea.relatedContentIdea = "";
  }
}

// Older experiment notes only had a text field. This upgrades them safely.
function migrateExperimentEntry(experiment) {
  if (!experiment.name) {
    experiment.name = experiment.text || "Untitled Experiment";
  }

  if (!experiment.date) {
    experiment.date = "";
  }

  if (!experiment.toolUsed) {
    experiment.toolUsed = "ChatGPT + Codex";
  }

  if (!experiment.promptUsed) {
    experiment.promptUsed = "";
  }

  if (!experiment.goal) {
    experiment.goal = "";
  }

  if (!experiment.result) {
    experiment.result = "";
  }

  if (!experiment.worked) {
    experiment.worked = "";
  }

  if (!experiment.failed) {
    experiment.failed = "";
  }

  if (!experiment.lesson) {
    experiment.lesson = "";
  }

  if (!experiment.nextStep) {
    experiment.nextStep = "";
  }

  if (!experiment.relatedProject) {
    experiment.relatedProject = "";
  }
}

// Pipeline items are new, but this also protects against partial saved data.
function migratePipelineEntry(item) {
  if (!item.title) {
    item.title = item.text || "Untitled Pipeline Item";
  }

  if (!item.sourceType) {
    item.sourceType = "Other";
  }

  if (!item.contentFormat) {
    item.contentFormat = "Website Post";
  }

  if (!item.status) {
    item.status = "Idea";
  }

  if (!item.mainIdea) {
    item.mainIdea = "";
  }

  if (!item.draftNotes) {
    item.draftNotes = "";
  }

  if (!item.relatedProject) {
    item.relatedProject = "";
  }

  if (!item.relatedAiLibraryNote) {
    item.relatedAiLibraryNote = "";
  }

  if (!item.relatedContentIdea) {
    item.relatedContentIdea = "";
  }
}

// Older Useful Links entries only had text. This upgrades them into resources.
function migrateResourceEntry(resource) {
  if (!resource.title) {
    resource.title = getFirstLine(resource.text) || "Untitled Resource";
  }

  if (!resource.url) {
    resource.url = extractFirstUrl(resource.text || "");
  }

  if (!resource.category) {
    resource.category = "Other";
  }

  if (!resource.description) {
    resource.description = resource.text || "";
  }

  if (!resource.relatedProject) {
    resource.relatedProject = "";
  }
}

// Save the full app state after every change.
function saveData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(appData));
  saveBackupMeta();
}

function loadBackupMeta() {
  const savedMeta = localStorage.getItem(BACKUP_META_KEY);

  if (!savedMeta) {
    return {
      lastBackupAt: "",
      entriesChangedSinceBackup: 0
    };
  }

  try {
    return JSON.parse(savedMeta);
  } catch (error) {
    return {
      lastBackupAt: "",
      entriesChangedSinceBackup: 0
    };
  }
}

function saveBackupMeta() {
  localStorage.setItem(BACKUP_META_KEY, JSON.stringify(backupMeta));
}

function loadPreferences() {
  const savedPreferences = localStorage.getItem(PREFERENCES_KEY);
  const defaults = {
    landingSection: "dashboard",
    dashboardDensity: "minimal",
    defaultSort: "newest",
    showBackupReminder: true
  };

  if (!savedPreferences) {
    return defaults;
  }

  try {
    return {
      ...defaults,
      ...JSON.parse(savedPreferences)
    };
  } catch (error) {
    return defaults;
  }
}

function savePreferences() {
  localStorage.setItem(PREFERENCES_KEY, JSON.stringify(appPreferences));
}

function loadControlState() {
  const savedControls = localStorage.getItem(CONTROL_STORAGE_KEY);

  if (!savedControls) {
    return {};
  }

  try {
    return JSON.parse(savedControls);
  } catch (error) {
    return {};
  }
}

function saveControlState() {
  localStorage.setItem(CONTROL_STORAGE_KEY, JSON.stringify(controlState));
}

function loadDashboardWidgets() {
  const savedWidgets = localStorage.getItem(DASHBOARD_WIDGETS_KEY);

  if (savedWidgets) {
    try {
      return {
        ...createDefaultDashboardWidgets(),
        ...JSON.parse(savedWidgets)
      };
    } catch (error) {
      return createDefaultDashboardWidgets();
    }
  }

  return createDefaultDashboardWidgets();
}

function saveDashboardWidgets() {
  localStorage.setItem(DASHBOARD_WIDGETS_KEY, JSON.stringify(dashboardWidgets));
}

function loadDashboardStatusMeta() {
  const savedMeta = localStorage.getItem(DASHBOARD_STATUS_META_KEY);
  const defaults = {
    title: "Command Center Status",
    description: "Live summary from Scheduler, Projects, Quick Capture, Money Tracker, and Library.",
    collapsed: false
  };

  if (!savedMeta) {
    return defaults;
  }

  try {
    const parsedMeta = JSON.parse(savedMeta);
    return isPlainObject(parsedMeta)
      ? {
          title: typeof parsedMeta.title === "string" && parsedMeta.title.trim() ? parsedMeta.title.trim() : defaults.title,
          description: typeof parsedMeta.description === "string" && parsedMeta.description.trim() ? parsedMeta.description.trim() : defaults.description,
          collapsed: parsedMeta.collapsed === true
        }
      : defaults;
  } catch (error) {
    return defaults;
  }
}

function saveDashboardStatusMeta() {
  localStorage.setItem(DASHBOARD_STATUS_META_KEY, JSON.stringify(dashboardStatusMeta));
}

function loadDashboardFinancialMeta() {
  const savedMeta = localStorage.getItem(DASHBOARD_FINANCIAL_META_KEY);
  const defaults = {
    title: "Financial Snapshot",
    description: "This month’s income, expenses, bills, and project spend from Money Tracker.",
    collapsed: false
  };

  if (!savedMeta) {
    return defaults;
  }

  try {
    const parsedMeta = JSON.parse(savedMeta);
    return isPlainObject(parsedMeta)
      ? {
          title: typeof parsedMeta.title === "string" && parsedMeta.title.trim() ? parsedMeta.title.trim() : defaults.title,
          description: typeof parsedMeta.description === "string" && parsedMeta.description.trim() ? parsedMeta.description.trim() : defaults.description,
          collapsed: parsedMeta.collapsed === true
        }
      : defaults;
  } catch (error) {
    return defaults;
  }
}

function saveDashboardFinancialMeta() {
  localStorage.setItem(DASHBOARD_FINANCIAL_META_KEY, JSON.stringify(dashboardFinancialMeta));
}

function loadDashboardQueueMeta() {
  const defaults = {
    nextActions: {
      title: "Next Actions",
      description: "What should move next, sorted by urgency and priority.",
      collapsed: false
    },
    activeQueue: {
      title: "Active Queue",
      description: "What is currently in motion across Scheduler, Projects, Codex, Money, and captures.",
      collapsed: false
    }
  };
  const savedMeta = localStorage.getItem(DASHBOARD_QUEUE_META_KEY);

  if (!savedMeta) {
    return defaults;
  }

  try {
    const parsedMeta = JSON.parse(savedMeta);
    return Object.keys(defaults).reduce((meta, key) => {
      const savedSection = isPlainObject(parsedMeta[key]) ? parsedMeta[key] : {};
      meta[key] = {
        title: typeof savedSection.title === "string" && savedSection.title.trim() ? savedSection.title.trim() : defaults[key].title,
        description: typeof savedSection.description === "string" && savedSection.description.trim() ? savedSection.description.trim() : defaults[key].description,
        collapsed: savedSection.collapsed === true
      };
      return meta;
    }, {});
  } catch (error) {
    return defaults;
  }
}

function saveDashboardQueueMeta() {
  localStorage.setItem(DASHBOARD_QUEUE_META_KEY, JSON.stringify(dashboardQueueMeta));
}

function getDefaultCommandNavigationSettings() {
  return {
    title: "Command Navigation",
    description: "Dashboard shortcuts for the modules and actions that matter right now.",
    collapsed: false,
    order: [...DEFAULT_COMMAND_NAVIGATION_IDS],
    hidden: {},
    overrides: {}
  };
}

function loadCommandNavigationSettings() {
  const defaults = getDefaultCommandNavigationSettings();
  const savedSettings = localStorage.getItem(COMMAND_NAVIGATION_SETTINGS_KEY);

  if (!savedSettings) {
    return defaults;
  }

  try {
    const parsedSettings = JSON.parse(savedSettings);
    if (!isPlainObject(parsedSettings)) return defaults;

    return normalizeCommandNavigationSettings({
      title: typeof parsedSettings.title === "string" && parsedSettings.title.trim() ? parsedSettings.title.trim() : defaults.title,
      description: typeof parsedSettings.description === "string" && parsedSettings.description.trim() ? parsedSettings.description.trim() : defaults.description,
      collapsed: parsedSettings.collapsed === true,
      order: Array.isArray(parsedSettings.order) ? parsedSettings.order : defaults.order,
      hidden: isPlainObject(parsedSettings.hidden) ? parsedSettings.hidden : {},
      overrides: isPlainObject(parsedSettings.overrides) ? parsedSettings.overrides : {}
    });
  } catch (error) {
    return defaults;
  }
}

function normalizeCommandNavigationSettings(settings = commandNavigationSettings) {
  const defaults = getDefaultCommandNavigationSettings();
  const catalogIds = getCommandNavigationShortcutCatalog().map((shortcut) => shortcut.configKey);
  const safeOrder = Array.isArray(settings.order)
    ? settings.order.filter((id, index, order) => catalogIds.includes(id) && order.indexOf(id) === index)
    : [];

  catalogIds.forEach((id) => {
    if (!safeOrder.includes(id) && DEFAULT_COMMAND_NAVIGATION_IDS.includes(id)) {
      safeOrder.push(id);
    }
  });

  const safeHidden = {};
  Object.keys(isPlainObject(settings.hidden) ? settings.hidden : {}).forEach((id) => {
    if (catalogIds.includes(id)) safeHidden[id] = settings.hidden[id] === true;
  });

  const safeOverrides = {};
  Object.entries(isPlainObject(settings.overrides) ? settings.overrides : {}).forEach(([id, override]) => {
    if (!catalogIds.includes(id) || !isPlainObject(override)) return;
    safeOverrides[id] = {
      title: typeof override.title === "string" ? override.title : "",
      description: typeof override.description === "string" ? override.description : "",
      icon: typeof override.icon === "string" ? override.icon : ""
    };
  });

  return {
    title: typeof settings.title === "string" && settings.title.trim() ? settings.title.trim() : defaults.title,
    description: typeof settings.description === "string" && settings.description.trim() ? settings.description.trim() : defaults.description,
    collapsed: settings.collapsed === true,
    order: safeOrder,
    hidden: safeHidden,
    overrides: safeOverrides
  };
}

function saveCommandNavigationSettings() {
  commandNavigationSettings = normalizeCommandNavigationSettings(commandNavigationSettings);
  localStorage.setItem(COMMAND_NAVIGATION_SETTINGS_KEY, JSON.stringify(commandNavigationSettings));
}

function getDefaultDailyLearningPanelMeta() {
  return {
    status: {
      title: "Daily Command Log",
      description: "Review learning logs, notes, captures, and follow-ups."
    },
    featured: {
      title: "Pinned / Most Recent Learning",
      description: "The newest learning item, whether it came from a formal log or Quick Capture."
    },
    logs: {
      title: "Learning Logs",
      description: "Filtered learning logs grouped by recency, source, and follow-up status."
    },
    followups: {
      title: "Learning Follow-Ups",
      description: "Questions, next steps, and notes that may need to become tasks, projects, or Library entries."
    },
    topics: {
      title: "Topics / Tags",
      description: "Recurring tags and topics found across learning logs and quick notes."
    }
  };
}

function loadDailyLearningPanelMeta() {
  const defaults = getDefaultDailyLearningPanelMeta();
  const savedMeta = localStorage.getItem(DAILY_LEARNING_PANEL_META_KEY);

  if (!savedMeta) return defaults;

  try {
    const parsedMeta = JSON.parse(savedMeta);
    return Object.keys(defaults).reduce((meta, key) => {
      const savedSection = isPlainObject(parsedMeta[key]) ? parsedMeta[key] : {};
      const savedTitle = typeof savedSection.title === "string" ? savedSection.title.trim() : "";
      const savedDescription = typeof savedSection.description === "string" ? savedSection.description.trim() : "";
      const title = key === "status" && savedTitle === "Learning Status" ? defaults[key].title : savedTitle;
      const description = key === "status" && savedDescription === "A quick read on saved learning logs, recent activity, and what needs follow-up."
        ? defaults[key].description
        : savedDescription;
      meta[key] = {
        title: title || defaults[key].title,
        description: description || defaults[key].description
      };
      return meta;
    }, {});
  } catch (error) {
    return defaults;
  }
}

function saveDailyLearningPanelMeta() {
  localStorage.setItem(DAILY_LEARNING_PANEL_META_KEY, JSON.stringify(dailyLearningPanelMeta));
}

function getDefaultResearchPanelMeta() {
  return {
    status: {
      title: "Research Status",
      description: "A quick read on saved resources, pinned finds, and recent research activity."
    },
    add: {
      title: "Add Research / Resource",
      description: "Save useful repos, tools, articles, videos, guides, and research notes."
    },
    pinned: {
      title: "Pinned / Important Research",
      description: "Pinned resources first; otherwise the most recent saved research worth revisiting."
    },
    library: {
      title: "Research Library",
      description: "Saved resources grouped into useful command-center sections."
    },
    followups: {
      title: "Research Follow-Ups",
      description: "Research that looks worth reviewing, building from, learning, or connecting to a project."
    },
    topics: {
      title: "Categories / Tags",
      description: "The recurring categories, sources, and tags across saved research."
    }
  };
}

function loadResearchPanelMeta() {
  const defaults = getDefaultResearchPanelMeta();
  const savedMeta = localStorage.getItem(RESEARCH_PANEL_META_KEY);

  if (!savedMeta) return defaults;

  try {
    const parsedMeta = JSON.parse(savedMeta);
    return Object.keys(defaults).reduce((meta, key) => {
      const savedSection = isPlainObject(parsedMeta[key]) ? parsedMeta[key] : {};
      meta[key] = {
        title: typeof savedSection.title === "string" && savedSection.title.trim() ? savedSection.title.trim() : defaults[key].title,
        description: typeof savedSection.description === "string" && savedSection.description.trim() ? savedSection.description.trim() : defaults[key].description
      };
      return meta;
    }, {});
  } catch (error) {
    return defaults;
  }
}

function saveResearchPanelMeta() {
  localStorage.setItem(RESEARCH_PANEL_META_KEY, JSON.stringify(researchPanelMeta));
}

function getDefaultAutomationPanelMeta() {
  return {
    status: {
      title: "Automation Lab Header",
      description: "A quick read on captured automation ideas, ready candidates, and high-value workflow opportunities."
    },
    ready: {
      title: "Ready for Codex",
      description: "Ideas with enough clarity to become a Codex task or build experiment."
    },
    pipeline: {
      title: "Automation Pipeline",
      description: "Move ideas from inbox to research, build, Codex handoff, testing, or done."
    },
    ideas: {
      title: "Automation Ideas",
      description: "Compact automation cards with trigger, action, tool, value, difficulty, and next-step context."
    },
    add: {
      title: "Add Automation Idea",
      description: "Capture a new automation with trigger, action, tool, value, difficulty, status, and notes."
    },
    blueprint: {
      title: "Automation Blueprint",
      description: "A simple planning shape for turning one idea into a clear workflow."
    },
    filters: {
      title: "Filters / Categories",
      description: "Filter by build readiness, value, difficulty, project connection, or completion."
    }
  };
}

function loadAutomationPanelMeta() {
  const defaults = getDefaultAutomationPanelMeta();
  const savedMeta = localStorage.getItem(AUTOMATION_PANEL_META_KEY);

  if (!savedMeta) return defaults;

  try {
    const parsedMeta = JSON.parse(savedMeta);
    return Object.keys(defaults).reduce((meta, key) => {
      const savedSection = isPlainObject(parsedMeta[key]) ? parsedMeta[key] : {};
      meta[key] = {
        title: typeof savedSection.title === "string" && savedSection.title.trim() ? savedSection.title.trim() : defaults[key].title,
        description: typeof savedSection.description === "string" && savedSection.description.trim() ? savedSection.description.trim() : defaults[key].description
      };
      return meta;
    }, {});
  } catch (error) {
    return defaults;
  }
}

function saveAutomationPanelMeta() {
  localStorage.setItem(AUTOMATION_PANEL_META_KEY, JSON.stringify(automationPanelMeta));
}

function getDefaultMoneyLabPanelMeta() {
  return {
    status: {
      title: "Money Lab Header",
      description: "A quick read on captured money ideas, quick wins, high-potential ideas, and test candidates."
    },
    followups: {
      title: "Money Follow-Ups",
      description: "Ideas that need attention, testing, research, or project/content connection."
    },
    pipeline: {
      title: "Money Idea Pipeline",
      description: "Move ideas from inbox to research, quick win, testing, project, or done."
    },
    blueprint: {
      title: "Idea Blueprint",
      description: "Shape one idea into Problem, Offer, Audience, Test, and Next Step."
    },
    ideas: {
      title: "Money Ideas",
      description: "Compact money idea cards grouped by service, product, content, local, AI, template, side hustle, or other."
    },
    add: {
      title: "Add Money Idea",
      description: "Capture a money-making idea, offer, service, product, audience, smallest test, and next step."
    }
  };
}

function loadMoneyLabPanelMeta() {
  const defaults = getDefaultMoneyLabPanelMeta();
  const savedMeta = localStorage.getItem(MONEY_LAB_PANEL_META_KEY);
  if (!savedMeta) return defaults;

  try {
    const parsedMeta = JSON.parse(savedMeta);
    return Object.keys(defaults).reduce((meta, key) => {
      const savedSection = isPlainObject(parsedMeta[key]) ? parsedMeta[key] : {};
      meta[key] = {
        title: typeof savedSection.title === "string" && savedSection.title.trim() ? savedSection.title.trim() : defaults[key].title,
        description: typeof savedSection.description === "string" && savedSection.description.trim() ? savedSection.description.trim() : defaults[key].description
      };
      return meta;
    }, {});
  } catch (error) {
    return defaults;
  }
}

function saveMoneyLabPanelMeta() {
  localStorage.setItem(MONEY_LAB_PANEL_META_KEY, JSON.stringify(moneyLabPanelMeta));
}

function getDefaultContentStudioPanelMeta() {
  return {
    header: {
      title: "Content Studio",
      description: "Capture, organize, and turn ideas into posts, videos, pages, or content experiments."
    },
    followups: {
      title: "Content Follow-Ups",
      description: "Ideas that are ready to draft, ready to post, connected to other work, or missing useful metadata."
    },
    pipeline: {
      title: "Content Pipeline",
      description: "A compact status row for seeing what is captured, researched, outlined, drafted, ready, or archived."
    },
    ideas: {
      title: "Content Ideas",
      description: "Saved content ideas as compact cards with previews, chips, project links, and actions."
    },
    groups: {
      title: "Content Groups",
      description: "Rows of real saved ideas grouped by format, business angle, AI learning, tutorials, or uncategorized notes."
    },
    blueprint: {
      title: "Content Blueprint",
      description: "Shape one selected idea into Hook, Main Point, Format, Platform, and Next Step."
    }
  };
}

function loadContentStudioPanelMeta() {
  const defaults = getDefaultContentStudioPanelMeta();
  const savedMeta = localStorage.getItem(CONTENT_STUDIO_PANEL_META_KEY);
  if (!savedMeta) return defaults;

  try {
    const parsedMeta = JSON.parse(savedMeta);
    return Object.keys(defaults).reduce((meta, key) => {
      const savedSection = isPlainObject(parsedMeta[key]) ? parsedMeta[key] : {};
      meta[key] = {
        title: typeof savedSection.title === "string" && savedSection.title.trim() ? savedSection.title.trim() : defaults[key].title,
        description: typeof savedSection.description === "string" && savedSection.description.trim() ? savedSection.description.trim() : defaults[key].description
      };
      return meta;
    }, {});
  } catch (error) {
    return defaults;
  }
}

function saveContentStudioPanelMeta() {
  localStorage.setItem(CONTENT_STUDIO_PANEL_META_KEY, JSON.stringify(contentStudioPanelMeta));
}

function getDefaultJournalPanelMeta() {
  return {
    featured: {
      title: "Pinned / Most Recent Progress",
      description: "The progress entry worth seeing first.",
      collapsed: false
    },
    weeklyGoals: {
      title: "Weekly Goals & Deadlines",
      description: "Deadlines, targets, and follow-ups for this week.",
      collapsed: false
    },
    entries: {
      title: "Journal Entries",
      description: "Compact progress blocks with previews instead of long text walls.",
      collapsed: false
    },
    reflection: {
      title: "Reflection / Notes",
      description: "Add a progress note, decision, win, blocker, lesson, or follow-up.",
      collapsed: false
    }
  };
}

function loadJournalPanelMeta() {
  const defaults = getDefaultJournalPanelMeta();
  const savedMeta = localStorage.getItem(JOURNAL_PANEL_META_KEY);

  if (!savedMeta) {
    return defaults;
  }

  try {
    const parsedMeta = JSON.parse(savedMeta);
    return Object.keys(defaults).reduce((meta, key) => {
      const savedSection = isPlainObject(parsedMeta[key]) ? parsedMeta[key] : {};
      meta[key] = {
        title: typeof savedSection.title === "string" && savedSection.title.trim() ? savedSection.title.trim() : defaults[key].title,
        description: typeof savedSection.description === "string" && savedSection.description.trim() ? savedSection.description.trim() : defaults[key].description,
        collapsed: savedSection.collapsed === true
      };
      return meta;
    }, {});
  } catch (error) {
    return defaults;
  }
}

function saveJournalPanelMeta() {
  localStorage.setItem(JOURNAL_PANEL_META_KEY, JSON.stringify(journalPanelMeta));
}

function getDefaultNextActionsPanelMeta() {
  return {
    header: {
      title: "Next Actions",
      description: "A command panel for deciding what to do next, what is urgent, and what can wait.",
      collapsed: false
    },
    overview: {
      title: "Priority / Status Overview",
      description: "Real counts across priority, overdue work, and completed tasks.",
      collapsed: false
    },
    focus: {
      title: "Focus View",
      description: "Do Now, Schedule, Quick Wins, and Later lanes from existing actions.",
      collapsed: false
    },
    dueToday: {
      title: "Due Today",
      description: "Actions dated for today.",
      collapsed: false
    },
    overdue: {
      title: "Overdue",
      description: "Unfinished actions past their due date.",
      collapsed: false
    },
    highPriority: {
      title: "High Priority",
      description: "Important open actions that need attention.",
      collapsed: false
    },
    projectActions: {
      title: "Project Actions",
      description: "Open actions connected to a project.",
      collapsed: false
    },
    later: {
      title: "Later / Low Priority",
      description: "Low-priority or undated work to keep available without crowding today.",
      collapsed: false
    },
    completed: {
      title: "Completed / Done",
      description: "Finished actions kept visible for review.",
      collapsed: false
    },
    add: {
      title: "Add Action",
      description: "Capture a concrete next step with priority, due date, project, tags, and notes.",
      collapsed: false
    }
  };
}

function loadNextActionsPanelMeta() {
  const defaults = getDefaultNextActionsPanelMeta();
  const savedMeta = localStorage.getItem(NEXT_ACTIONS_PANEL_META_KEY);

  if (!savedMeta) {
    return defaults;
  }

  try {
    const parsedMeta = JSON.parse(savedMeta);
    return Object.keys(defaults).reduce((meta, key) => {
      const savedSection = isPlainObject(parsedMeta[key]) ? parsedMeta[key] : {};
      meta[key] = {
        title: typeof savedSection.title === "string" && savedSection.title.trim() ? savedSection.title.trim() : defaults[key].title,
        description: typeof savedSection.description === "string" && savedSection.description.trim() ? savedSection.description.trim() : defaults[key].description,
        collapsed: savedSection.collapsed === true
      };
      return meta;
    }, {});
  } catch (error) {
    return defaults;
  }
}

function saveNextActionsPanelMeta() {
  localStorage.setItem(NEXT_ACTIONS_PANEL_META_KEY, JSON.stringify(nextActionsPanelMeta));
}

function loadWeeklyGoals() {
  const savedGoals = localStorage.getItem(WEEKLY_GOALS_KEY);

  if (!savedGoals) {
    return [];
  }

  try {
    const parsedGoals = JSON.parse(savedGoals);
    return Array.isArray(parsedGoals) ? parsedGoals.map(normalizeWeeklyGoal) : [];
  } catch (error) {
    return [];
  }
}

function normalizeWeeklyGoal(goal) {
  return {
    id: goal.id || Date.now().toString() + Math.random().toString(16).slice(2),
    title: goal.title || "Untitled Goal",
    deadline: goal.deadline || "",
    priority: goal.priority || "Medium",
    relatedProject: goal.relatedProject || "",
    status: goal.status || "Not Started",
    notes: goal.notes || "",
    createdAt: goal.createdAt || new Date().toLocaleString(),
    updatedAt: goal.updatedAt || goal.createdAt || new Date().toLocaleString()
  };
}

function saveWeeklyGoals() {
  localStorage.setItem(WEEKLY_GOALS_KEY, JSON.stringify(weeklyGoals));
}

function loadProjectWorkspaces() {
  const savedWorkspaces = localStorage.getItem(PROJECT_WORKSPACES_KEY);

  if (!savedWorkspaces) {
    return {};
  }

  try {
    const parsedWorkspaces = JSON.parse(savedWorkspaces);
    return isPlainObject(parsedWorkspaces) ? parsedWorkspaces : {};
  } catch (error) {
    return {};
  }
}

function saveProjectWorkspaces() {
  localStorage.setItem(PROJECT_WORKSPACES_KEY, JSON.stringify(projectWorkspaces));
}

function getProjectWorkspace(projectId) {
  if (!isPlainObject(projectWorkspaces[projectId])) {
    projectWorkspaces[projectId] = {};
  }

  projectWorkspaces[projectId] = {
    brief: {},
    resources: [],
    stepsTaken: [],
    nextSteps: [],
    notes: [],
    brainstorming: [],
    rules: [],
    codexPrompts: [],
    workflowItems: [],
    buildLogs: [],
    bugs: [],
    sectionUi: { collapsed: {}, overrides: {} },
    updatedAt: "",
    ...projectWorkspaces[projectId]
  };

  if (!isPlainObject(projectWorkspaces[projectId].brief)) projectWorkspaces[projectId].brief = {};
  if (!isPlainObject(projectWorkspaces[projectId].sectionUi)) projectWorkspaces[projectId].sectionUi = { collapsed: {}, overrides: {} };
  if (!isPlainObject(projectWorkspaces[projectId].sectionUi.collapsed)) projectWorkspaces[projectId].sectionUi.collapsed = {};
  if (!isPlainObject(projectWorkspaces[projectId].sectionUi.overrides)) projectWorkspaces[projectId].sectionUi.overrides = {};
  ["resources", "stepsTaken", "nextSteps", "notes", "brainstorming", "rules", "codexPrompts", "workflowItems", "buildLogs", "bugs"].forEach((key) => {
    if (!Array.isArray(projectWorkspaces[projectId][key])) projectWorkspaces[projectId][key] = [];
  });

  return projectWorkspaces[projectId];
}

function createDefaultDashboardWidgets() {
  return {
    reminders: [
      createDashboardWidgetItem("Test mission save flow", "Today, 11:00 AM", "green"),
      createDashboardWidgetItem("Review UI component library", "Today, 2:00 PM", "blue"),
      createDashboardWidgetItem("Daily learning session", "Today, 6:00 PM", "purple"),
      createDashboardWidgetItem("Weekly review & plan", "Tomorrow, 10:00 AM", "amber")
    ],
    weekFocus: [
      createDashboardWidgetItem("Ship Dashboard V2", "", "green"),
      createDashboardWidgetItem("Test Current Mission save", "", "green"),
      createDashboardWidgetItem("Clean UI components", "", "blue"),
      createDashboardWidgetItem("Log lessons learned", "", "purple")
    ],
    flow: [
      createDashboardWidgetItem("Prompt saved", "Capture idea or task", "green"),
      createDashboardWidgetItem("Codex task created", "Convert to actionable task", "blue"),
      createDashboardWidgetItem("Test task", "Run, test & validate output", "amber"),
      createDashboardWidgetItem("Log lesson", "Document result & insight", "purple")
    ]
  };
}

function createDashboardWidgetItem(title, detail = "", tone = "green") {
  return {
    id: Date.now().toString() + Math.random().toString(16).slice(2),
    title: title,
    detail: detail,
    tone: tone
  };
}

function loadModuleConfig() {
  const savedConfig = localStorage.getItem(MODULE_CONFIG_KEY);

  if (!savedConfig) {
    return {};
  }

  try {
    const parsedConfig = JSON.parse(savedConfig);
    return parsedConfig && typeof parsedConfig === "object" && !Array.isArray(parsedConfig) ? parsedConfig : {};
  } catch (error) {
    return {};
  }
}

function saveModuleConfig() {
  localStorage.setItem(MODULE_CONFIG_KEY, JSON.stringify(moduleConfig));
}

function loadPromptLibraryPanelMeta() {
  const savedMeta = localStorage.getItem(PROMPT_LIBRARY_PANEL_META_KEY);

  if (!savedMeta) {
    return { overrides: {}, custom: [] };
  }

  try {
    const parsedMeta = JSON.parse(savedMeta);
    return {
      overrides: isPlainObject(parsedMeta.overrides) ? parsedMeta.overrides : {},
      custom: Array.isArray(parsedMeta.custom) ? parsedMeta.custom.filter(isPlainObject) : []
    };
  } catch (error) {
    return { overrides: {}, custom: [] };
  }
}

function savePromptLibraryPanelMeta() {
  localStorage.setItem(PROMPT_LIBRARY_PANEL_META_KEY, JSON.stringify(promptLibraryPanelMeta));
}

function loadQuickCapturePanelMeta() {
  const savedMeta = localStorage.getItem(QUICK_CAPTURE_PANEL_META_KEY);

  if (!savedMeta) {
    return { overrides: {} };
  }

  try {
    const parsedMeta = JSON.parse(savedMeta);
    return {
      overrides: isPlainObject(parsedMeta.overrides) ? parsedMeta.overrides : {}
    };
  } catch (error) {
    return { overrides: {} };
  }
}

function saveQuickCapturePanelMeta() {
  localStorage.setItem(QUICK_CAPTURE_PANEL_META_KEY, JSON.stringify(quickCapturePanelMeta));
}

function loadProjectsPanelMeta() {
  const savedMeta = localStorage.getItem(PROJECTS_PANEL_META_KEY);

  if (!savedMeta) {
    return { overrides: {}, collapsed: {} };
  }

  try {
    const parsedMeta = JSON.parse(savedMeta);
    return isPlainObject(parsedMeta)
      ? {
          overrides: isPlainObject(parsedMeta.overrides) ? parsedMeta.overrides : {},
          collapsed: isPlainObject(parsedMeta.collapsed) ? parsedMeta.collapsed : {}
        }
      : { overrides: {}, collapsed: {} };
  } catch (error) {
    return { overrides: {}, collapsed: {} };
  }
}

function saveProjectsPanelMeta() {
  localStorage.setItem(PROJECTS_PANEL_META_KEY, JSON.stringify(projectsPanelMeta));
}

function loadCustomModules() {
  const savedModules = localStorage.getItem(CUSTOM_MODULES_KEY);

  if (!savedModules) {
    return [];
  }

  try {
    const parsedModules = JSON.parse(savedModules);
    return Array.isArray(parsedModules) ? parsedModules : [];
  } catch (error) {
    return [];
  }
}

function saveCustomModules() {
  localStorage.setItem(CUSTOM_MODULES_KEY, JSON.stringify(customModules));
}

function loadScheduleItems() {
  const savedItems = localStorage.getItem(SCHEDULE_ITEMS_KEY);

  if (!savedItems) {
    return [];
  }

  try {
    const parsedItems = JSON.parse(savedItems);
    return Array.isArray(parsedItems) ? parsedItems.map(migrateScheduleItem) : [];
  } catch (error) {
    return [];
  }
}

function saveScheduleItems() {
  localStorage.setItem(SCHEDULE_ITEMS_KEY, JSON.stringify(scheduleItems));
}

function migrateScheduleItem(item) {
  const now = new Date().toLocaleString();

  return {
    id: item.id || Date.now().toString() + Math.random().toString(16).slice(2),
    title: item.title || item.text || "Untitled Schedule Item",
    date: normalizeDateValue(item.date) || getLocalDateValue(),
    startTime: item.startTime || "",
    endTime: item.endTime || "",
    type: item.type || "Work Block",
    relatedProject: item.relatedProject || "",
    priority: item.priority || "Medium",
    notes: item.notes || "",
    done: typeof item.done === "boolean" ? item.done : false,
    createdAt: item.createdAt || now,
    updatedAt: item.updatedAt || item.createdAt || now
  };
}

function loadMoneyEntries() {
  return loadMoneyTrackerArray(MONEY_ENTRIES_KEY, migrateMoneyTrackerEntry);
}

function saveMoneyEntries() {
  localStorage.setItem(MONEY_ENTRIES_KEY, JSON.stringify(moneyEntries));
}

function loadMoneyGoals() {
  return loadMoneyTrackerArray(MONEY_GOALS_KEY, migrateMoneyGoal);
}

function saveMoneyGoals() {
  localStorage.setItem(MONEY_GOALS_KEY, JSON.stringify(moneyGoals));
}

function loadMoneyBudgets() {
  return loadMoneyTrackerArray(MONEY_BUDGETS_KEY, migrateMoneyBudget);
}

function saveMoneyBudgets() {
  localStorage.setItem(MONEY_BUDGETS_KEY, JSON.stringify(moneyBudgets));
}

function loadMoneyBills() {
  return loadMoneyTrackerArray(MONEY_BILLS_KEY, migrateMoneyBill);
}

function saveMoneyBills() {
  localStorage.setItem(MONEY_BILLS_KEY, JSON.stringify(moneyBills));
}

function loadMoneyTrackerArray(storageKey, migrateItem) {
  const savedItems = localStorage.getItem(storageKey);

  if (!savedItems) {
    return [];
  }

  try {
    const parsedItems = JSON.parse(savedItems);
    return Array.isArray(parsedItems) ? parsedItems.map(migrateItem) : [];
  } catch (error) {
    return [];
  }
}

function loadMoneySettings() {
  const savedSettings = localStorage.getItem(MONEY_SETTINGS_KEY);

  if (!savedSettings) {
    return { selectedMonth: getLocalMonthValue(), collapsedSections: {}, sectionMeta: {} };
  }

  try {
    const parsedSettings = JSON.parse(savedSettings);
    return isPlainObject(parsedSettings)
      ? {
          selectedMonth: parsedSettings.selectedMonth || getLocalMonthValue(),
          collapsedSections: isPlainObject(parsedSettings.collapsedSections) ? parsedSettings.collapsedSections : {},
          sectionMeta: isPlainObject(parsedSettings.sectionMeta) ? parsedSettings.sectionMeta : {}
        }
      : { selectedMonth: getLocalMonthValue(), collapsedSections: {}, sectionMeta: {} };
  } catch (error) {
    return { selectedMonth: getLocalMonthValue(), collapsedSections: {}, sectionMeta: {} };
  }
}

function saveMoneySettings() {
  moneySettings.selectedMonth = selectedMoneyMonth;
  if (!isPlainObject(moneySettings.collapsedSections)) moneySettings.collapsedSections = {};
  if (!isPlainObject(moneySettings.sectionMeta)) moneySettings.sectionMeta = {};
  localStorage.setItem(MONEY_SETTINGS_KEY, JSON.stringify(moneySettings));
}

function migrateMoneyTrackerEntry(entry) {
  const now = new Date().toLocaleString();
  const type = entry.type === "income" ? "income" : "expense";

  return {
    id: entry.id || Date.now().toString() + Math.random().toString(16).slice(2),
    type,
    title: entry.title || entry.name || "Untitled Money Entry",
    amount: normalizeMoneyAmount(entry.amount),
    date: normalizeDateValue(entry.date) || getLocalDateValue(),
    category: entry.category || (type === "income" ? "Other" : "Other"),
    relatedProject: entry.relatedProject || "",
    paymentMethod: entry.paymentMethod || "",
    recurring: normalizeOption(entry.recurring, ["one-time", "weekly", "monthly", "yearly"], "one-time"),
    notes: entry.notes || "",
    createdAt: entry.createdAt || now,
    updatedAt: entry.updatedAt || entry.createdAt || now
  };
}

function migrateMoneyGoal(goal) {
  const now = new Date().toLocaleString();

  return {
    id: goal.id || Date.now().toString() + Math.random().toString(16).slice(2),
    name: goal.name || goal.title || "Untitled Goal",
    targetAmount: normalizeMoneyAmount(goal.targetAmount),
    currentAmount: normalizeMoneyAmount(goal.currentAmount),
    category: goal.category || "Savings",
    deadline: normalizeDateValue(goal.deadline) || "",
    notes: goal.notes || "",
    createdAt: goal.createdAt || now,
    updatedAt: goal.updatedAt || goal.createdAt || now
  };
}

function migrateMoneyBudget(budget) {
  const now = new Date().toLocaleString();

  return {
    id: budget.id || Date.now().toString() + Math.random().toString(16).slice(2),
    category: budget.category || "Other",
    monthlyBudget: normalizeMoneyAmount(budget.monthlyBudget),
    createdAt: budget.createdAt || now,
    updatedAt: budget.updatedAt || budget.createdAt || now
  };
}

function migrateMoneyBill(bill) {
  const now = new Date().toLocaleString();

  return {
    id: bill.id || Date.now().toString() + Math.random().toString(16).slice(2),
    name: bill.name || bill.title || "Untitled Bill",
    amount: normalizeMoneyAmount(bill.amount),
    dueDate: normalizeDateValue(bill.dueDate) || getLocalDateValue(),
    category: bill.category || "Bills",
    frequency: normalizeOption(bill.frequency, ["one-time", "weekly", "monthly", "yearly"], "monthly"),
    paymentMethod: bill.paymentMethod || "",
    status: normalizeOption(bill.status, ["Upcoming", "Renewal", "Paid", "Review", "Cancel"], "Upcoming"),
    notes: bill.notes || "",
    createdAt: bill.createdAt || now,
    updatedAt: bill.updatedAt || bill.createdAt || now
  };
}

function normalizeMoneyAmount(value) {
  const amount = Number.parseFloat(value);
  return Number.isFinite(amount) && amount >= 0 ? amount : 0;
}

function loadCollapseState() {
  const savedState = localStorage.getItem(COLLAPSE_STATE_KEY);
  if (!savedState) {
    return {};
  }
  try {
    return JSON.parse(savedState);
  } catch (error) {
    return {};
  }
}

function saveCollapseState() {
  localStorage.setItem(COLLAPSE_STATE_KEY, JSON.stringify(collapseState));
}

function getSectionControls(sectionKey) {
  if (!controlState[sectionKey]) {
    controlState[sectionKey] = {};
  }

  return controlState[sectionKey];
}

function renderSectionControls() {
  const config = sectionControlConfig[currentSection];

  if (!config) {
    sortControlWrap.classList.add("hidden");
    statusControlWrap.classList.add("hidden");
    priorityControlWrap.classList.add("hidden");
    typeControlWrap.classList.add("hidden");
    return;
  }

  const controls = getSectionControls(currentSection);

  renderSelectControl(sortControlWrap, sortSelect, config.sort || [], controls.sort || appPreferences.defaultSort, "sort");
  renderSelectControl(statusControlWrap, statusFilter, config.status || [], controls.status || "", "status", "All statuses");
  renderSelectControl(priorityControlWrap, priorityFilter, config.priority || [], controls.priority || "", "priority", "All priorities");
  typeFilterLabel.textContent = config.typeLabel || "Type";
  renderSelectControl(typeControlWrap, typeFilter, config.type || [], controls.type || "", "type", `All ${config.typeLabel || "types"}`);
}

function renderSelectControl(wrapper, select, options, selectedValue, controlName, emptyLabel = "") {
  if (options.length === 0) {
    wrapper.classList.add("hidden");
    return;
  }

  wrapper.classList.remove("hidden");
  select.dataset.controlName = controlName;

  const optionMarkup = emptyLabel
    ? [`<option value="">${emptyLabel}</option>`]
    : [];

  options.forEach((option) => {
    const value = typeof option === "string" ? option : option.value;
    const label = typeof option === "string" ? option : option.label;
    optionMarkup.push(`<option value="${escapeHTML(value)}">${escapeHTML(label)}</option>`);
  });

  select.innerHTML = optionMarkup.join("");
  select.value = options.some((option) => {
    const value = typeof option === "string" ? option : option.value;
    return value === selectedValue;
  }) || selectedValue === "" ? selectedValue : "";
}

function createEntry(text, tags = []) {
  return {
    id: Date.now().toString() + Math.random().toString(16).slice(2),
    text: text,
    tags: tags,
    createdAt: new Date().toLocaleString(),
    done: false,
    pinned: false
  };
}

function createAutomationIdea(ideaData) {
  const body = [
    ideaData.description,
    ideaData.trigger ? `Trigger: ${ideaData.trigger}` : "",
    ideaData.action ? `Action: ${ideaData.action}` : "",
    ideaData.notes
  ].filter(Boolean).join("\n\n");

  return {
    ...createEntry(combineTitleAndDetails(ideaData.title, body), ideaData.tags),
    title: ideaData.title,
    description: ideaData.description,
    trigger: ideaData.trigger,
    action: ideaData.action,
    tool: ideaData.tool,
    relatedProject: ideaData.relatedProject,
    value: ideaData.value,
    difficulty: ideaData.difficulty,
    status: ideaData.status,
    notes: ideaData.notes,
    updatedAt: new Date().toLocaleString()
  };
}

function createDefaultMission() {
  return {
    activeProject: "",
    lastActiveStep: "",
    nextRecommendedAction: "",
    reminders: ""
  };
}

function createMissionLog(logData) {
  return {
    id: Date.now().toString() + Math.random().toString(16).slice(2),
    date: logData.date,
    project: logData.project,
    doing: logData.doing,
    leftOff: logData.leftOff,
    nextStep: logData.nextStep,
    reminder: logData.reminder,
    createdAt: new Date().toLocaleString()
  };
}

function isCardExpanded(sectionKey, itemId) {
  return expandedCards[`${sectionKey}:${itemId}`] === true;
}

function toggleCardDetails(sectionKey, itemId) {
  const cardKey = `${sectionKey}:${itemId}`;
  expandedCards[cardKey] = !expandedCards[cardKey];
  renderAll();
}

function getCardExpandClass(sectionKey, itemId) {
  return isCardExpanded(sectionKey, itemId) ? "is-expanded" : "";
}

function renderDetailsToggle(sectionKey, itemId) {
  const isExpanded = isCardExpanded(sectionKey, itemId);

  return `<button class="details-toggle" data-toggle-card-section="${sectionKey}" data-toggle-card-id="${itemId}" type="button">${isExpanded ? "Hide Details" : "View Details"}</button>`;
}

function createProject(projectData) {
  return {
    id: Date.now().toString() + Math.random().toString(16).slice(2),
    name: projectData.name,
    status: projectData.status,
    priority: projectData.priority,
    description: projectData.description,
    nextAction: projectData.nextAction,
    notes: projectData.notes,
    tags: projectData.tags,
    createdAt: new Date().toLocaleString(),
    pinned: false,
    progressLogs: []
  };
}

function createProgressLog(logData) {
  return {
    id: Date.now().toString() + Math.random().toString(16).slice(2),
    date: logData.date,
    updateType: logData.updateType,
    title: logData.title,
    notes: logData.notes,
    createdAt: new Date().toLocaleString()
  };
}

function createTask(taskData) {
  return {
    id: Date.now().toString() + Math.random().toString(16).slice(2),
    title: taskData.title,
    relatedProject: taskData.relatedProject,
    priority: taskData.priority,
    dueDate: taskData.dueDate,
    notes: taskData.notes,
    tags: taskData.tags,
    createdAt: new Date().toLocaleString(),
    done: false,
    pinned: false
  };
}

function createContentIdea(contentData) {
  return {
    id: Date.now().toString() + Math.random().toString(16).slice(2),
    title: contentData.title,
    contentType: contentData.contentType,
    platform: contentData.platform,
    status: contentData.status,
    hook: contentData.hook,
    outline: contentData.outline,
    relatedProject: contentData.relatedProject,
    tags: contentData.tags,
    createdAt: new Date().toLocaleString(),
    pinned: false
  };
}

function createMoneyIdea(moneyData) {
  return {
    id: Date.now().toString() + Math.random().toString(16).slice(2),
    title: moneyData.title,
    type: moneyData.type,
    status: moneyData.status,
    difficulty: moneyData.difficulty,
    potential: moneyData.potential,
    audience: moneyData.audience || "",
    offer: moneyData.offer || "",
    firstStep: moneyData.firstStep,
    notes: moneyData.notes,
    relatedProject: moneyData.relatedProject,
    relatedContentIdea: moneyData.relatedContentIdea,
    tags: moneyData.tags,
    createdAt: new Date().toLocaleString(),
    pinned: false
  };
}

function createExperiment(experimentData) {
  return {
    id: Date.now().toString() + Math.random().toString(16).slice(2),
    name: experimentData.name,
    date: experimentData.date,
    toolUsed: experimentData.toolUsed,
    promptUsed: experimentData.promptUsed,
    goal: experimentData.goal,
    result: experimentData.result,
    worked: experimentData.worked,
    failed: experimentData.failed,
    lesson: experimentData.lesson,
    nextStep: experimentData.nextStep,
    relatedProject: experimentData.relatedProject,
    tags: experimentData.tags,
    createdAt: new Date().toLocaleString(),
    pinned: false
  };
}

function createPipelineItem(pipelineData) {
  return {
    id: Date.now().toString() + Math.random().toString(16).slice(2),
    title: pipelineData.title,
    sourceType: pipelineData.sourceType,
    contentFormat: pipelineData.contentFormat,
    status: pipelineData.status,
    mainIdea: pipelineData.mainIdea,
    draftNotes: pipelineData.draftNotes,
    relatedProject: pipelineData.relatedProject,
    relatedAiLibraryNote: pipelineData.relatedAiLibraryNote,
    relatedContentIdea: pipelineData.relatedContentIdea,
    tags: pipelineData.tags,
    createdAt: new Date().toLocaleString(),
    pinned: false
  };
}

function createResource(resourceData) {
  return {
    id: Date.now().toString() + Math.random().toString(16).slice(2),
    title: resourceData.title,
    url: resourceData.url,
    category: resourceData.category,
    description: resourceData.description,
    relatedProject: resourceData.relatedProject,
    tags: resourceData.tags,
    createdAt: new Date().toLocaleString(),
    pinned: false
  };
}

function createDailyLog(logData) {
  return {
    id: Date.now().toString() + Math.random().toString(16).slice(2),
    date: logData.date,
    focus: logData.focus,
    learned: logData.learned,
    built: logData.built,
    confused: logData.confused,
    remember: logData.remember,
    nextSteps: logData.nextSteps,
    createdAt: new Date().toLocaleString()
  };
}

function createDailyNote() {
  return {
    id: Date.now().toString() + Math.random().toString(16).slice(2),
    title: "",
    body: "",
    createdAt: new Date().toLocaleString()
  };
}


const workspacePageMeta = {
  dailyLog: {
    icon: "◇",
    eyebrow: "Daily Command Log",
    title: "Daily Learning",
    description: "Capture what you learned, what you built, what confused you, and the next move so every session becomes useful data.",
    stats: ["Learning", "Build Log", "Memory"],
    actionLabel: "Add Daily Log"
  },
  projects: {
    icon: "◎",
    eyebrow: "Build System",
    title: "Mission Control",
    description: "Run active projects like mission files: status, priority, next action, blockers, progress logs, and related notes.",
    stats: ["Active Builds", "Progress Logs", "Resume Work"],
    actionLabel: "Add Project"
  },
  ideas: {
    icon: "ϟ",
    eyebrow: "Automation Radar",
    title: "Automation Ideas",
    description: "Collect raw ideas before they disappear, then decide what becomes an automation, content piece, Codex task, or parked idea.",
    stats: ["Capture", "Validate", "Route"],
    actionLabel: "Capture Idea"
  },
  notes: {
    icon: "▤",
    eyebrow: "Knowledge Vault",
    title: "Notes / Lessons",
    description: "Store useful lessons, rules, reminders, patterns, and discoveries that should feed the rest of the system.",
    stats: ["Lessons", "Patterns", "Recall"],
    actionLabel: "Add Lesson"
  },
  links: {
    icon: "◉",
    eyebrow: "Research Tracker",
    title: "GitHub Research Tracker",
    description: "Save GitHub repos, tools, websites, articles, and references with context so research becomes actionable.",
    stats: ["GitHub", "Tools", "References"],
    actionLabel: "Add Resource"
  },
  journal: {
    icon: "▣",
    eyebrow: "Progress Memory",
    title: "Progress Journal",
    description: "A clean timeline of wins, decisions, blockers, and lessons so you can see how the system is compounding.",
    stats: ["Wins", "Decisions", "Reflection"],
    actionLabel: "Add Journal Entry"
  },
  content: {
    icon: "✎",
    eyebrow: "Creative OS",
    title: "Creative Workflow Tracker",
    description: "Turn what you learn and build into videos, posts, guides, hooks, outlines, and publishing-ready ideas.",
    stats: ["Hooks", "Outlines", "Publish"],
    actionLabel: "Add Content Idea"
  },
  money: {
    icon: "◇",
    eyebrow: "Experiment Lab",
    title: "Money Lab",
    description: "Explore public-safe offers, templates, apps, services, and monetization experiments without mixing them into your daily work.",
    stats: ["Offers", "Templates", "Tests"],
    actionLabel: "Add Experiment"
  },
  experiments: {
    icon: "⌘",
    eyebrow: "AI Worker Queue",
    title: "Retired Build Log",
    description: "Older build-work records are preserved for backup compatibility. Use Projects and Next Actions for current work.",
    stats: ["Prompt", "Build", "Test"],
    actionLabel: "Add Build Note"
  },
  websitePipeline: {
    icon: "◍",
    eyebrow: "Public Version Pipeline",
    title: "Website Pipeline",
    description: "Convert private lessons and build notes into clean public-safe drafts, guides, and website content ideas.",
    stats: ["Idea", "Outline", "Publish"],
    actionLabel: "Add Pipeline Item"
  },
  archiveLibrary: {
    icon: "▥",
    eyebrow: "Knowledge Archive",
    title: "Library",
    description: "A long-term archive for saved lessons, notes, useful resources, workflows, research discoveries, app ideas, build lessons, and reusable references.",
    stats: ["Knowledge", "References", "Archive"],
    actionLabel: "Add Library Item"
  },
  actions: {
    icon: "☑",
    eyebrow: "Execution Queue",
    title: "Next Actions",
    description: "Keep the next concrete moves visible, prioritized, and connected to the project or system they belong to.",
    stats: ["Priority", "Due Date", "Done"],
    actionLabel: "Add Task"
  },
  library: {
    icon: "▰",
    eyebrow: "Reusable AI Memory",
    title: "Prompt Library",
    description: "Save prompts, workflows, AI tools, Codex notes, and reusable lessons so every experiment improves the next one.",
    stats: ["Prompts", "Workflows", "Lessons"],
    actionLabel: "Add Prompt"
  },
  settings: {
    icon: "⚙",
    eyebrow: "Control Room",
    title: "Settings / Backup",
    description: "Manage backups, restore data, reset demo information, and tune the app behavior without touching the workspace data.",
    stats: ["Backup", "Restore", "Preferences"],
    actionLabel: "Review Backup"
  }
};

function decorateWorkspacePanels() {
  Object.keys(workspacePageMeta).forEach((sectionKey) => {
    const panel = document.querySelector(`#${sectionKey}`);
    if (!panel || panel.dataset.v2Decorated === "true") {
      return;
    }

    const meta = workspacePageMeta[sectionKey];
    const originalMarkup = panel.innerHTML;
    const appLinks = buildWorkspaceSwitchboard(sectionKey);
    panel.classList.add("workspace-v2-page");
    panel.dataset.v2Decorated = "true";
    panel.innerHTML = `
      <div class="workspace-v2-shell">
        <section class="workspace-v2-hero page-command-hero">
          <div class="page-command-icon">${meta.icon || "◎"}</div>
          <div>
            <p class="eyebrow">${escapeHTML(meta.eyebrow)}</p>
            <h2>${escapeHTML(meta.title)}</h2>
            <p>${escapeHTML(meta.description)}</p>
          </div>
          <div class="workspace-v2-stats" data-workspace-metrics="${sectionKey}">
            ${renderWorkspaceMetricPlaceholders(meta.stats)}
          </div>
        </section>
        <section class="workspace-v2-intelligence" data-workspace-insights="${sectionKey}"></section>
        <section class="workspace-v2-content">
          <aside class="workspace-v2-control-card">
            <div class="v2-panel-head"><h3>Module Controls</h3><span>•••</span></div>
            <p>${escapeHTML(meta.actionLabel)} lives in the main work panel. The switchboard keeps nearby systems one click away.</p>
            <div class="workspace-mini-grid">${appLinks}</div>
          </aside>
          <div class="workspace-v2-main-card">
            ${originalMarkup}
          </div>
        </section>
      </div>
    `;
  });
}

function renderWorkspaceMetricPlaceholders(stats) {
  return stats.map((stat) => `<span><strong>--</strong>${escapeHTML(stat)}</span>`).join("");
}

function buildWorkspaceSwitchboard(activeSection) {
  const modules = [
    ["dashboard", "◎", "Mission"],
    ["appHub", "▦", "Apps"],
    ["projects", "▧", "Projects"],
    ["dailyLog", "◈", "Learning"],
    ["library", "▰", "Prompts"],
    ["experiments", "⌘", "Codex"],
    ["content", "✎", "Create"],
    ["actions", "☑", "Actions"]
  ];

  return modules.map(([section, icon, label]) => `
    <button class="workspace-mini-app ${section === activeSection ? "active" : ""}" data-go-section="${section}" type="button">
      <i>${icon}</i><span>${label}</span>
    </button>
  `).join("");
}

function renderWorkspaceIntelligence() {
  Object.keys(workspacePageMeta).forEach((sectionKey) => {
    const metricsTarget = document.querySelector(`[data-workspace-metrics="${sectionKey}"]`);
    const insightsTarget = document.querySelector(`[data-workspace-insights="${sectionKey}"]`);

    if (!metricsTarget || !insightsTarget) {
      return;
    }

    metricsTarget.innerHTML = getWorkspaceMetrics(sectionKey)
      .map((metric) => renderWorkspaceMetric(metric))
      .join("");

    insightsTarget.innerHTML = getWorkspaceInsightCards(sectionKey)
      .map((card) => renderWorkspaceInsightCard(card))
      .join("");
  });
}

function toggleCollapse(collapseId) {
  collapseState[collapseId] = !collapseState[collapseId];
  saveCollapseState();
  applyCollapseState();
}

function applyCollapseState() {
  document.querySelectorAll(".v2-card, .v2-panel, .workspace-v2-hero, .workspace-v2-control-card, .workspace-v2-main-card, .custom-module-builder, .prompt-panel-card, .prompt-handoff-panel, .quick-capture-info-panel, .daily-learning-summary, .daily-learning-form-section, .daily-learning-featured, .daily-learning-section, .research-panel, .research-form-panel, .automation-panel, .automation-form-panel, .money-lab-panel, .money-lab-form-panel, .content-studio-panel").forEach((section, index) => {
    const collapseId = section.dataset.collapseId || createCollapseId(section, index);
    section.dataset.collapseId = collapseId;

    if (!section.querySelector(":scope > .collapse-toggle") && !section.querySelector(":scope > .collapse-header .collapse-toggle")) {
      const button = document.createElement("button");
      button.className = "collapse-toggle floating-collapse-toggle";
      button.type = "button";
      button.dataset.collapseToggle = collapseId;
      section.appendChild(button);
    }

    const isCollapsed = collapseState[collapseId] === true;
    section.classList.toggle("is-collapsed", isCollapsed);
    section.querySelectorAll(`:scope > .collapse-toggle, :scope > .collapse-header .collapse-toggle`).forEach((button) => {
      button.textContent = isCollapsed ? "Expand" : "Collapse";
    });
  });
}

function createCollapseId(section, index) {
  const page = section.closest(".page");
  const heading = section.querySelector("h2, h3, h4, strong");
  const pageId = page ? page.id : "global";
  const title = heading ? heading.textContent.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-") : `section-${index}`;

  return `${pageId}:${title || index}`;
}

function renderWorkspaceMetric(metric) {
  return `
    <span>
      <strong>${escapeHTML(String(metric.value))}</strong>
      ${escapeHTML(metric.label)}
    </span>
  `;
}

function renderWorkspaceInsightCard(card) {
  const progressMarkup = typeof card.progress === "number"
    ? `<div class="v2-progress ${card.tone || ""}"><i style="width:${Math.max(0, Math.min(100, card.progress))}%"></i></div>`
    : "";
  const listMarkup = Array.isArray(card.items) && card.items.length > 0
    ? `<ul>${card.items.slice(0, 4).map((item) => `<li>${escapeHTML(item)}</li>`).join("")}</ul>`
    : "";
  const emptyMarkup = card.empty ? `<p class="workspace-insight-empty">${escapeHTML(card.empty)}</p>` : "";
  const actionMarkup = card.sectionKey
    ? `<button class="workspace-insight-action" data-go-section="${escapeHTML(card.sectionKey)}" type="button">${escapeHTML(card.actionLabel || "Open")}</button>`
    : "";

  return `
    <article class="workspace-insight-card ${card.tone || ""}">
      <div class="workspace-insight-head">
        <i>${escapeHTML(card.icon || "◎")}</i>
        <span>${escapeHTML(card.kicker || "Status")}</span>
      </div>
      <strong>${escapeHTML(card.title)}</strong>
      <p>${escapeHTML(card.body)}</p>
      ${progressMarkup}
      ${listMarkup}
      ${emptyMarkup}
      ${actionMarkup}
    </article>
  `;
}

function getWorkspaceMetrics(sectionKey) {
  const metricMap = {
    dailyLog: [
      { value: appData.dailyLogs.length, label: "Learning Logs" },
      { value: appData.dailyNotes.length, label: "Quick Notes" },
      { value: countItemsWithWords("dailyLog", ["next"]), label: "Next-Step Logs" }
    ],
    projects: [
      { value: appData.projects.filter((project) => project.status === "Active").length, label: "Active Missions" },
      { value: getProjectProgressLogCount(), label: "Progress Logs" },
      { value: appData.projects.filter((project) => ["Waiting", "Later"].includes(project.status)).length, label: "Paused" }
    ],
    ideas: [
      { value: appData.ideas.length, label: "Captured Ideas" },
      { value: countItemsWithWords("ideas", ["automation", "workflow", "agent", "zapier", "n8n"]), label: "Automation Signals" },
      { value: countPinnedItems("ideas"), label: "Pinned" }
    ],
    notes: [
      { value: appData.notes.length, label: "Saved Lessons" },
      { value: countItemsWithWords("notes", ["lesson", "remember", "pattern"]), label: "Reusable" },
      { value: countPinnedItems("notes"), label: "Pinned" }
    ],
    links: [
      { value: appData.links.length, label: "Research Targets" },
      { value: appData.links.filter((item) => String(item.category || "").includes("Coding") || String(item.url || "").toLowerCase().includes("github")).length, label: "Build References" },
      { value: countPinnedItems("links"), label: "Pinned" }
    ],
    journal: [
      { value: appData.journal.length, label: "Journal Entries" },
      { value: countItemsWithWords("journal", ["win", "shipped", "finished", "done"]), label: "Wins Logged" },
      { value: countPinnedItems("journal"), label: "Pinned" }
    ],
    content: [
      { value: appData.content.length, label: "Creative Ideas" },
      { value: appData.content.filter((item) => ["Drafting", "Ready"].includes(item.status)).length, label: "In Pipeline" },
      { value: appData.content.filter((item) => item.status === "Posted").length, label: "Published" }
    ],
    money: [
      { value: appData.money.length, label: "Concepts" },
      { value: appData.money.filter((item) => item.potential === "High").length, label: "High Potential" },
      { value: appData.money.filter((item) => ["Testing", "Active"].includes(item.status)).length, label: "Active Tests" }
    ],
    experiments: [
      { value: appData.experiments.length, label: "Codex Tasks" },
      { value: appData.experiments.filter((item) => item.lesson).length, label: "Lessons Captured" },
      { value: appData.experiments.filter((item) => item.nextStep).length, label: "Next Steps" }
    ],
    websitePipeline: [
      { value: appData.websitePipeline.length, label: "Pipeline Items" },
      { value: appData.websitePipeline.filter((item) => ["Outline", "Drafting"].includes(item.status)).length, label: "In Draft" },
      { value: appData.websitePipeline.filter((item) => ["Ready to Publish", "Published"].includes(item.status)).length, label: "Ready/Live" }
    ],
    actions: [
      { value: appData.actions.filter((task) => !task.done).length, label: "Open Tasks" },
      { value: appData.actions.filter((task) => !task.done && task.priority === "High").length, label: "High Priority" },
      { value: appData.actions.filter((task) => task.done).length, label: "Completed" }
    ],
    library: [
      { value: appData.library.length, label: "Saved Prompts" },
      { value: countItemsWithWords("library", ["prompt"]), label: "Prompt Assets" },
      { value: countItemsWithWords("library", ["workflow", "system", "codex"]), label: "Reusable Systems" }
    ],
    archiveLibrary: [
      { value: appData.archiveLibrary.length, label: "Saved Items" },
      { value: countItemsWithWords("archiveLibrary", ["lesson", "build", "workflow"]), label: "Reusable Knowledge" },
      { value: countPinnedItems("archiveLibrary"), label: "Pinned" }
    ],
    settings: [
      { value: backupMeta.lastBackupAt ? "Yes" : "No", label: "Backup Exported" },
      { value: backupMeta.entriesChangedSinceBackup || 0, label: "Last Backup Count" },
      { value: appPreferences.showBackupReminder ? "On" : "Off", label: "Reminder" }
    ]
  };

  return metricMap[sectionKey] || [];
}

function getWorkspaceInsightCards(sectionKey) {
  const latestDailyLog = getLatestDailyLog();
  const nextTask = appData.actions.filter((task) => !task.done).sort((firstTask, secondTask) => comparePriority(firstTask.priority, secondTask.priority) || compareDates(secondTask.createdAt, firstTask.createdAt))[0];
  const activeProject = getCurrentMissionProject();
  const cardsBySection = {
    dailyLog: [
      createInsight("◇", "Today", "Learning Focus", latestDailyLog ? latestDailyLog.focus || "Latest log is saved." : "No learning log saved yet.", "dailyLog", "Add Log", latestDailyLog ? 70 : 18),
      createInsight("⚗", "Build", "What You Built", latestDailyLog ? latestDailyLog.built || "Add build notes to make this useful." : "Record shipped work, tests, or practice.", "projects", "Open Projects"),
      createInsight("▰", "Memory", "Lessons to Reuse", latestDailyLog ? latestDailyLog.learned || latestDailyLog.remember || "No lesson recorded yet." : "Turn today's learning into future prompts and tasks.", "library", "Open Library"),
      createInsight("☑", "Next", "Next Step Signal", latestDailyLog ? latestDailyLog.nextSteps || "No next step captured." : "End each log with the next move.", "actions", "Open Actions")
    ],
    projects: [
      createInsight("◎", "Mission", "Active Objective", appData.currentMission.activeProject || (activeProject ? activeProject.name : "Choose the mission that matters now."), "dashboard", "Open Dashboard", activeProject ? 78 : 22),
      createInsight("☑", "Priority", "Next Action", appData.currentMission.nextRecommendedAction || (nextTask ? nextTask.title : "Add one concrete next action."), "actions", "Open Queue"),
      createInsight("▣", "Blockers", "Paused Work", getPausedProjectTitles(), "projects", "Review Paused"),
      createInsight("✓", "Wins", "Recent Progress", getLatestProjectLogText(), "projects", "Open Logs")
    ],
    ideas: [
      createInsight("ϟ", "Capture", "Workflow Lab", getLatestBasicEntryText("ideas") || "Capture n8n, Zapier, agent, or repeatable workflow concepts here.", "ideas", "Add Idea", appData.ideas.length ? 55 : 15, "amber"),
      createInsight("☑", "Validate", "Build Candidate", getAutomationCandidateText(), "actions", "Create Task"),
      createInsight("◎", "Route", "Project Handoff", "Promising ideas can become project notes or Next Actions when the first test is clear.", "projects", "Open Projects"),
      createInsight("▰", "Memory", "Reusable Pattern", "Keep validation notes here before promoting an idea into a project or system.", "library", "Open Library")
    ],
    notes: [
      createInsight("▤", "Archive", "Latest Lesson", getLatestBasicEntryText("notes") || "Save a pattern, reminder, or lesson worth seeing again.", "notes", "Add Lesson", appData.notes.length ? 64 : 16),
      createInsight("▰", "Prompts", "Knowledge to Prompt", "Strong lessons can become reusable prompts in the Prompt Library.", "library", "Open Library"),
      createInsight("◎", "Project", "Turn Into Project Work", "Lessons with clear examples can become project notes, next actions, or library references.", "projects", "Open Projects"),
      createInsight("⌕", "Search", "Recall Layer", "Use search and tags to connect lessons back to projects, resources, and tasks.", "notes", "Review Notes")
    ],
    links: [
      createInsight("◉", "Research", "Latest Target", getLatestResourceText() || "Save GitHub repos, AI tools, guides, and implementation references.", "links", "Add Resource", appData.links.length ? 72 : 18),
      createInsight("⚗", "Review", "Research Queue", getResourceCategorySummary(), "links", "Review Links"),
      createInsight("◎", "Implement", "Feature Candidates", "Useful research should become a project note or next action.", "projects", "Open Projects"),
      createInsight("▰", "Reference", "Knowledge Link", "Add why a repo or tool matters so it is useful when you return.", "library", "Open Library")
    ],
    journal: [
      createInsight("▣", "Timeline", "Latest Entry", getLatestBasicEntryText("journal") || "Log wins, decisions, blockers, and shifts in direction.", "journal", "Add Entry", appData.journal.length ? 62 : 15),
      createInsight("✓", "Wins", "Momentum Memory", getJournalWinText(), "projects", "Open Projects"),
      createInsight("◎", "Mission", "Decision Trail", "Use journal entries to explain why the mission changed.", "dashboard", "Open Mission"),
      createInsight("▰", "Library", "Lessons Extracted", "Promote repeatable lessons into Notes or Prompt Library.", "notes", "Open Notes")
    ],
    content: [
      createInsight("✎", "Studio", "Next Creative Asset", getLatestContentText() || "Capture hooks, outlines, platforms, and publish status.", "content", "Add Idea", appData.content.length ? 58 : 12, "pink"),
      createInsight("◎", "Source", "Project-to-Content", getContentSourceText(), "projects", "Open Projects"),
      createInsight("◍", "Pipeline", "Website Drafts", `${appData.websitePipeline.filter((item) => item.status !== "Published").length} website pipeline items can feed posts, guides, or videos.`, "websitePipeline", "Open Pipeline"),
      createInsight("◇", "Learning", "Lesson to Content", "Daily lessons make better content than random ideas.", "dailyLog", "Open Learning")
    ],
    money: [
      createInsight("◇", "Lab", "Best Candidate", getMoneyCandidateText(), "money", "Review Ideas", appData.money.length ? 52 : 12, "amber"),
      createInsight("⚗", "Test", "Validation Step", "Capture the first small validation step before turning any concept into a project.", "actions", "Add Action"),
      createInsight("☑", "Validate", "Action Link", "Money ideas become stronger when tied to a real problem and a concrete validation task.", "actions", "Open Actions"),
      createInsight("▣", "Status", "Active Tests", `${appData.money.filter((item) => ["Testing", "Active"].includes(item.status)).length} concepts are currently marked Testing or Active.`, "money", "Open Lab")
    ],
    experiments: [
      createInsight("⌘", "Build", "Current Codex Task", getLatestExperimentText() || "Log prompts, results, lessons, and next steps from AI build sessions.", "experiments", "Add Task", appData.experiments.length ? 76 : 18),
      createInsight("▰", "Prompt", "Prompt Assets", `${countItemsWithWords("library", ["prompt"])} saved prompt assets are available for reuse.`, "library", "Open Prompts"),
      createInsight("✓", "Test", "Testing Checklist", "Record what worked, what failed, and what needs to be verified before shipping.", "experiments", "Review Tasks"),
      createInsight("◎", "Ship", "Project Link", activeProject ? `Connect experiments back to ${activeProject.name}.` : "Relate each task to a project so shipped work is traceable.", "projects", "Open Projects")
    ],
    websitePipeline: [
      createInsight("◍", "Pipeline", "Next Draft", getLatestPipelineText() || "Promote lessons, prompts, and project updates into public-safe drafts.", "websitePipeline", "Add Item", appData.websitePipeline.length ? 60 : 15),
      createInsight("▥", "Library", "Reusable Bridge", `${appData.archiveLibrary.length} library items can feed reusable notes, guides, or project references.`, "archiveLibrary", "Open Library"),
      createInsight("◇", "Learning", "Lesson Source", latestDailyLog ? latestDailyLog.learned || "Latest daily log can become a post idea." : "Daily logs are a strong source for public-safe writing.", "dailyLog", "Open Learning"),
      createInsight("✓", "Publish", "Ready Queue", `${appData.websitePipeline.filter((item) => ["Ready to Publish", "Published"].includes(item.status)).length} items are ready or published.`, "websitePipeline", "Review Queue")
    ],
    actions: [
      createInsight("☑", "Queue", "Next Best Action", nextTask ? nextTask.title : "Add one concrete task to restart momentum.", "actions", "Add Task", getActionCompletionPercent()),
      createInsight("!", "Priority", "High Priority Stack", getHighPriorityTaskTitles(), "actions", "Review Priority", undefined, "red"),
      createInsight("◎", "Mission", "Connected Work", nextTask && nextTask.relatedProject ? nextTask.relatedProject : "Tie tasks to projects so the queue stays meaningful.", "projects", "Open Projects"),
      createInsight("✓", "Done", "Shipped Tasks", `${appData.actions.filter((task) => task.done).length} tasks are marked complete.`, "actions", "Review Done")
    ],
    library: [
      createInsight("▰", "Prompt OS", "Reusable Prompt", getLatestBasicEntryText("library") || "Save prompts, workflows, tools, and reusable Codex handoffs.", "library", "Add Prompt", appData.library.length ? 82 : 18),
      createInsight("☑", "Action", "Prompt to Task Flow", "Turn strong prompts into Next Actions or project notes when they are ready to run.", "actions", "Open Actions"),
      createInsight("◇", "Lessons", "Knowledge Feed", `${appData.notes.length + appData.dailyLogs.length} lesson sources can become prompt assets.`, "dailyLog", "Open Learning"),
      createInsight("▤", "Capture", "Quick Capture", "Route one note, task, prompt, link, or reminder into the right command module.", "archiveLibrary", "Quick Capture")
    ],
    archiveLibrary: [
      createInsight("▥", "Archive", "Long-Term Knowledge", getLatestBasicEntryText("archiveLibrary") || "Save lessons, references, workflows, discoveries, and reusable knowledge.", "archiveLibrary", "Add Item", appData.archiveLibrary.length ? 64 : 14, "purple"),
      createInsight("◇", "Learning", "Lesson Source", `${appData.dailyLogs.length + appData.notes.length} learning and note sources can feed this archive.`, "dailyLog", "Open Learning"),
      createInsight("⌕", "Research", "Reference Layer", `${appData.links.length} saved resources can be connected back to Library notes.`, "links", "Open Research"),
      createInsight("◎", "Build", "Build Lessons", "Use this archive for decisions, patterns, and lessons you want available long term.", "projects", "Open Projects")
    ],
    settings: [
      createInsight("⚙", "Backup", "Data Safety", getBackupReminderText() || "Backup status is current.", "settings", "Review Backup", backupMeta.lastBackupAt ? 80 : 20),
      createInsight("▣", "Storage", "Saved Items", `${countAllSavedItems()} total saved records across the command center.`, "settings", "Export Data"),
      createInsight("◎", "Preferences", "Default Landing", `Current landing section: ${getSectionLabel(appPreferences.landingSection)}.`, "settings", "Edit Settings"),
      createInsight("!", "Reset", "Demo Reset", "Reset only when you want to restore the public-safe sample dataset.", "settings", "Review", undefined, "red")
    ]
  };

  return cardsBySection[sectionKey] || [];
}

function createInsight(icon, kicker, title, body, sectionKey, actionLabel, progress, tone) {
  const isList = Array.isArray(body);

  return {
    icon: icon,
    kicker: kicker,
    title: title,
    body: isList ? "Items needing attention are listed below." : String(body || ""),
    items: isList ? body : [],
    empty: isList && body.length === 0 ? "Nothing needs attention in this lane yet." : "",
    sectionKey: sectionKey,
    actionLabel: actionLabel,
    progress: progress,
    tone: tone
  };
}

function countPinnedItems(sectionKey) {
  return (appData[sectionKey] || []).filter((item) => item.pinned).length;
}

function countItemsWithWords(sectionKey, words) {
  return (appData[sectionKey] || []).filter((item) => itemMatchesWords(item, words)).length;
}

function getProjectProgressLogCount() {
  return appData.projects.reduce((total, project) => total + (Array.isArray(project.progressLogs) ? project.progressLogs.length : 0), 0);
}

function getCurrentMissionProject() {
  const missionName = String(appData.currentMission.activeProject || "").toLowerCase();

  return appData.projects.find((project) => String(project.name || "").toLowerCase() === missionName)
    || appData.projects.find((project) => project.status === "Active")
    || null;
}

function getLatestBasicEntryText(sectionKey) {
  const latest = (appData[sectionKey] || [])[0];

  return latest ? makeSnippet(getFirstLine(latest.text || "") || latest.text || "") : "";
}

function getPausedProjectTitles() {
  return appData.projects
    .filter((project) => ["Waiting", "Later"].includes(project.status))
    .slice(0, 4)
    .map((project) => `${project.name} · ${project.status}`);
}

function getLatestProjectLogText() {
  const latest = getRecentProjectProgressLogs(1)[0];

  return latest ? `${latest.title} · ${latest.preview}` : "Add progress logs to preserve recent wins, blockers, and decisions.";
}

function getAutomationCandidateText() {
  const candidate = appData.ideas.find((entry) => itemMatchesWords(entry, ["automation", "workflow", "agent", "zapier", "n8n"]));

  return candidate ? getFirstLine(candidate.text) : "No automation candidate identified yet.";
}

function getLatestResourceText() {
  const latest = appData.links[0];

  return latest ? `${latest.title} · ${latest.category || "Resource"}` : "";
}

function getResourceCategorySummary() {
  const categories = appData.links.reduce((totals, item) => {
    const category = item.category || "Other";
    totals[category] = (totals[category] || 0) + 1;
    return totals;
  }, {});
  const categoryText = Object.entries(categories).slice(0, 3).map(([category, count]) => `${category}: ${count}`).join(" · ");

  return categoryText || "Add why each repo, tool, or link matters before you need it.";
}

function getJournalWinText() {
  const win = appData.journal.find((entry) => itemMatchesWords(entry, ["win", "shipped", "finished", "done"]));

  return win ? getFirstLine(win.text) : "No explicit wins logged yet.";
}

function getLatestContentText() {
  const latest = appData.content[0];

  return latest ? `${latest.title} · ${latest.status || "Idea"} · ${latest.contentType || "Content"}` : "";
}

function getContentSourceText() {
  const linked = appData.content.find((item) => item.relatedProject);

  return linked ? `${linked.title} is linked to ${linked.relatedProject}.` : "Connect ideas to projects or lessons so content has a source.";
}

function getMoneyCandidateText() {
  const candidate = appData.money.find((item) => item.potential === "High") || appData.money[0];

  return candidate ? `${candidate.title} · ${candidate.status || "Idea"} · ${candidate.potential || "Medium"} potential` : "Capture concepts with difficulty, potential, and first validation step.";
}

function getLatestExperimentText() {
  const latest = appData.experiments[0];

  return latest ? `${latest.name} · ${latest.toolUsed || "AI Tool"}` : "";
}

function getLatestPipelineText() {
  const latest = appData.websitePipeline[0];

  return latest ? `${latest.title} · ${latest.status || "Idea"} · ${latest.contentFormat || "Website Post"}` : "";
}

function getHighPriorityTaskTitles() {
  return appData.actions
    .filter((task) => !task.done && task.priority === "High")
    .slice(0, 4)
    .map((task) => task.title);
}

function getActionCompletionPercent() {
  if (appData.actions.length === 0) {
    return 12;
  }

  return Math.round((appData.actions.filter((task) => task.done).length / appData.actions.length) * 100);
}

// Build each section panel with a form and list area.
function buildSectionPanels() {
  Object.keys(sections).forEach((sectionKey) => {
    const section = sections[sectionKey];
    const panel = document.querySelector(`#${sectionKey}`);
    const tagSuggestions = suggestedTags.join(", ");

    if (sectionKey === "projects") {
      panel.innerHTML = `
        <div class="projects-command-shell">
          <section class="projects-command-hero" id="projectsCommandHero"></section>
          <section class="projects-workspace-grid">
            <div id="projectsIntakeSection"></div>
            <div id="projectsActiveSection"></div>
            <div id="projectsRulesSection"></div>
            <div id="projectsCodexRulesSection"></div>
            <div id="projectsBuildLogsSection"></div>
            <div id="projectsBugsSection"></div>
            <div id="projectsNextActionsSection"></div>
            <div id="projectsRelatedNotesSection"></div>
          </section>
        </div>
      `;
      return;
    }

    if (sectionKey === "actions") {
      panel.innerHTML = `
        <div class="actions-command-shell">
          <section id="actionsCommandHeader"></section>
          <section id="actionsOverviewSection"></section>
          <section id="actionsFocusSection"></section>
          <section id="actionsAddSection"></section>
          <section id="actionsDueTodaySection"></section>
          <section id="actionsOverdueSection"></section>
          <section id="actionsHighPrioritySection"></section>
          <section id="actionsProjectSection"></section>
          <section id="actionsLaterSection"></section>
          <section id="actionsCompletedSection"></section>
          <div class="hidden" data-task-list="true"></div>
        </div>
      `;
      return;
    }

    if (sectionKey === "content") {
      panel.innerHTML = `
        <div class="content-studio-shell">
          <section class="content-studio-panel content-studio-header collapsible-section" data-collapse-id="contentStudio:header" id="contentStudioHeader"></section>
          <section class="content-studio-panel collapsible-section" data-collapse-id="contentStudio:followups" id="contentStudioFollowupsPanel">
            ${renderContentStudioSectionHeader("followups", "contentStudio:followups")}
            <div class="content-followup-grid" id="contentStudioFollowups"></div>
          </section>
          <section class="content-studio-panel collapsible-section" data-collapse-id="contentStudio:pipeline" id="contentStudioPipelinePanel">
            ${renderContentStudioSectionHeader("pipeline", "contentStudio:pipeline")}
            <div class="content-pipeline-row" id="contentStudioPipeline"></div>
          </section>
          <section class="content-studio-panel collapsible-section" data-collapse-id="contentStudio:ideas" id="contentStudioIdeasPanel">
            ${renderContentStudioSectionHeader("ideas", "contentStudio:ideas")}
            <div class="content-studio-workbench">
              <form class="project-form content-studio-form" data-content-form="true">
                <label>
                  Title
                  <input name="title" type="text" placeholder="Content idea title" required>
                </label>
                <label>
                  Content Type
                  <select name="contentType">
                    <option>YouTube Video</option>
                    <option>YouTube Short</option>
                    <option>TikTok/Reel</option>
                    <option>Website Post</option>
                    <option>Guide</option>
                    <option>Social Post</option>
                  </select>
                </label>
                <label>
                  Platform
                  <input name="platform" type="text" placeholder="YouTube, TikTok, website, X...">
                </label>
                <label>
                  Status
                  <select name="status">
                    <option>Idea</option>
                    <option>Drafting</option>
                    <option>Ready</option>
                    <option>Posted</option>
                    <option>Later</option>
                  </select>
                </label>
                <label class="full-width">
                  Hook / Opening
                  <textarea name="hook" rows="2" placeholder="Opening line, angle, or promise..."></textarea>
                </label>
                <label class="full-width">
                  Notes / Outline
                  <textarea name="outline" rows="4" placeholder="Main points, examples, clips, or structure..."></textarea>
                </label>
                <label>
                  Related Project
                  <input name="relatedProject" type="text" placeholder="Project name">
                </label>
                <label>
                  Related Tags
                  <input name="tags" type="text" placeholder="Tags: Content, Lesson, Website">
                </label>
                <div class="suggested-tags">Suggested tags: ${tagSuggestions}</div>
                <button class="primary-btn full-width" type="submit">Add Content Idea</button>
              </form>
              <div class="content-card-grid" data-content-list="true"></div>
            </div>
          </section>
          <section class="content-studio-panel collapsible-section" data-collapse-id="contentStudio:groups" id="contentStudioGroupsPanel">
            ${renderContentStudioSectionHeader("groups", "contentStudio:groups")}
            <div class="content-group-stack" id="contentStudioGroups"></div>
          </section>
          <section class="content-studio-panel collapsible-section" data-collapse-id="contentStudio:blueprint" id="contentStudioBlueprintPanel">
            ${renderContentStudioSectionHeader("blueprint", "contentStudio:blueprint")}
            <div class="content-blueprint" id="contentStudioBlueprint"></div>
          </section>
        </div>
      `;
      return;
    }

    if (sectionKey === "money") {
      panel.innerHTML = `
        <div class="money-lab-shell">
          <section class="money-lab-panel collapsible-section" data-collapse-id="moneyLab:status" id="moneyLabStatusPanel"></section>

          <section class="money-lab-panel collapsible-section" data-collapse-id="moneyLab:followups" id="moneyLabFollowupsPanel">
            ${renderMoneyLabSectionHeader("followups", "moneyLab:followups")}
            <div class="money-lab-followup-grid" id="moneyLabFollowupsList"></div>
          </section>

          <section class="money-lab-panel collapsible-section" data-collapse-id="moneyLab:pipeline" id="moneyLabPipelinePanel">
            ${renderMoneyLabSectionHeader("pipeline", "moneyLab:pipeline")}
            <div class="money-lab-pipeline-board" id="moneyLabPipelineBoard"></div>
          </section>

          <section class="money-lab-panel collapsible-section" data-collapse-id="moneyLab:ideas" id="moneyLabIdeasPanel">
            ${renderMoneyLabSectionHeader("ideas", "moneyLab:ideas")}
            <div class="money-lab-filter-bar" id="moneyLabFilterBar"></div>
            <div class="money-lab-group-list" data-money-list="true"></div>
          </section>

          <section class="money-lab-panel collapsible-section" data-collapse-id="moneyLab:blueprint" id="moneyLabBlueprintPanel">
            ${renderMoneyLabSectionHeader("blueprint", "moneyLab:blueprint")}
            <div class="money-lab-blueprint" id="moneyLabBlueprint"></div>
          </section>

          <section class="money-lab-form-panel collapsible-section" data-collapse-id="moneyLab:add">
            ${renderMoneyLabSectionHeader("add", "moneyLab:add")}
            <form class="project-form money-lab-form" data-money-form="true">
              <label>
                Title
                <input name="title" type="text" placeholder="Money idea or experiment" required>
              </label>
              <label>
                Type
                <select name="type">
                  ${renderProjectOptions(getMoneyLabTypes(), "Service")}
                </select>
              </label>
              <label>
                Status
                <select name="status">
                  ${renderProjectOptions(getMoneyLabStatuses(), "Idea Inbox")}
                </select>
              </label>
              <label>
                Difficulty
                <select name="difficulty">
                  ${renderProjectOptions(["Easy", "Medium", "Hard"], "Medium")}
                </select>
              </label>
              <label>
                Potential
                <select name="potential">
                  ${renderProjectOptions(["Low", "Medium", "High"], "Medium")}
                </select>
              </label>
              <label>
                Audience / Customer
                <input name="audience" type="text" placeholder="Who is this for?">
              </label>
              <label>
                Offer
                <input name="offer" type="text" placeholder="What could you sell or build?">
              </label>
              <label>
                Related Project
                <input name="relatedProject" type="text" placeholder="Project name">
              </label>
              <label>
                Related Content Idea
                <input name="relatedContentIdea" type="text" placeholder="Content idea title">
              </label>
              <label class="full-width">
                Smallest Test / First Step
                <textarea name="firstStep" rows="2" placeholder="The first small test or action..."></textarea>
              </label>
              <label class="full-width">
                Notes
                <textarea name="notes" rows="4" placeholder="Assumptions, audience, pricing, validation notes..."></textarea>
              </label>
              <label class="full-width">
                Tags
                <input name="tags" type="text" placeholder="Tags: Money, Content, Important">
              </label>
              <div class="suggested-tags">Suggested tags: ${tagSuggestions}</div>
              <button class="primary-btn full-width" type="submit">Add Money Idea</button>
            </form>
          </section>
        </div>
      `;
      return;
    }

    if (sectionKey === "experiments") {
      panel.innerHTML = `
        <div class="section-layout">
          <form class="project-form" data-experiment-form="true">
            <label>
              Experiment Name
              <input name="name" type="text" placeholder="Experiment name" required>
            </label>
            <label>
              Date
              <input name="date" type="date">
            </label>
            <label>
              Tool Used
              <select name="toolUsed">
                <option>ChatGPT</option>
                <option>Codex</option>
                <option selected>ChatGPT + Codex</option>
                <option>Other AI Tool</option>
              </select>
            </label>
            <label>
              Related Project
              <input name="relatedProject" type="text" placeholder="Project name">
            </label>
            <label class="full-width">
              Prompt Used
              <textarea name="promptUsed" rows="3" placeholder="Paste or summarize the prompt..."></textarea>
            </label>
            <label class="full-width">
              Goal
              <textarea name="goal" rows="2" placeholder="What were you trying to test or build?"></textarea>
            </label>
            <label class="full-width">
              Result
              <textarea name="result" rows="3" placeholder="What happened?"></textarea>
            </label>
            <label>
              Tags
              <input name="tags" type="text" placeholder="Tags: Codex, Prompt, Lesson">
            </label>
            <label class="full-width">
              What Worked
              <textarea name="worked" rows="3" placeholder="What was useful, repeatable, or surprising?"></textarea>
            </label>
            <label class="full-width">
              What Failed / Got Confusing
              <textarea name="failed" rows="3" placeholder="What broke, confused you, or needs improvement?"></textarea>
            </label>
            <label class="full-width">
              Lesson Learned
              <textarea name="lesson" rows="3" placeholder="What should you remember next time?"></textarea>
            </label>
            <label class="full-width">
              Next Step
              <textarea name="nextStep" rows="2" placeholder="What should you try next?"></textarea>
            </label>
            <div class="suggested-tags">Suggested tags: ${tagSuggestions}</div>
            <button class="primary-btn full-width" type="submit">Add Experiment</button>
          </form>
          <div class="entry-list" data-experiment-list="true"></div>
        </div>
      `;

      panel.querySelector('[name="date"]').value = getTodayDateValue();
      return;
    }

    if (sectionKey === "websitePipeline") {
      panel.innerHTML = `
        <div class="section-layout">
          <form class="project-form" data-pipeline-form="true">
            <label>
              Title
              <input name="title" type="text" placeholder="Pipeline item title" required>
            </label>
            <label>
              Source Type
              <select name="sourceType">
                <option>AI Library Note</option>
                <option>Daily Learning Log</option>
                <option>Codex Experiment</option>
                <option>Project Update</option>
                <option>Content Idea</option>
                <option>Money Lab Idea</option>
                <option>Other</option>
              </select>
            </label>
            <label>
              Content Format
              <select name="contentFormat">
                <option>Website Post</option>
                <option>Beginner Guide</option>
                <option>Project Update</option>
                <option>YouTube Video</option>
                <option>Short/Reel/TikTok</option>
                <option>Social Post</option>
                <option>Newsletter</option>
              </select>
            </label>
            <label>
              Status
              <select name="status">
                <option>Idea</option>
                <option>Outline</option>
                <option>Drafting</option>
                <option>Ready to Publish</option>
                <option>Published</option>
                <option>Later</option>
              </select>
            </label>
            <label class="full-width">
              Main Idea
              <textarea name="mainIdea" rows="3" placeholder="What is the public-facing idea?"></textarea>
            </label>
            <label class="full-width">
              Draft Notes
              <textarea name="draftNotes" rows="4" placeholder="Private notes, outline fragments, examples, or rough draft material..."></textarea>
            </label>
            <label>
              Related Project
              <input name="relatedProject" type="text" placeholder="Project name">
            </label>
            <label>
              Related AI Library Note
              <input name="relatedAiLibraryNote" type="text" placeholder="AI Library note title">
            </label>
            <label>
              Related Content Idea
              <input name="relatedContentIdea" type="text" placeholder="Content Studio idea title">
            </label>
            <label>
              Tags
              <input name="tags" type="text" placeholder="Tags: Website, Lesson, Important">
            </label>
            <div class="suggested-tags">Suggested tags: ${tagSuggestions}</div>
            <button class="primary-btn full-width" type="submit">Add Pipeline Item</button>
          </form>
          <div class="entry-list" data-pipeline-list="true"></div>
        </div>
      `;
      return;
    }

    if (sectionKey === "links") {
      panel.innerHTML = `
        <div class="research-command-shell">
          <section class="research-panel research-status-panel collapsible-section" data-collapse-id="research:status" id="researchStatusPanel"></section>

          <section class="research-panel collapsible-section" data-collapse-id="research:followups" id="researchFollowupsPanel">
            ${renderResearchSectionHeader("followups", "research:followups")}
            <div class="research-followup-grid" id="researchFollowupsList"></div>
          </section>

          <section class="research-panel collapsible-section" data-collapse-id="research:pinned" id="researchPinnedPanel">
            ${renderResearchSectionHeader("pinned", "research:pinned")}
            <div class="research-card-grid" id="researchPinnedList"></div>
          </section>

          <section class="research-panel collapsible-section" data-collapse-id="research:library" id="researchLibraryPanel">
            ${renderResearchSectionHeader("library", "research:library")}
            <div class="research-filter-bar" id="researchFilterBar"></div>
            <div class="research-group-list" data-resource-list="true"></div>
          </section>

          <section class="research-panel collapsible-section" data-collapse-id="research:topics" id="researchTopicsPanel">
            ${renderResearchSectionHeader("topics", "research:topics")}
            <div class="research-topic-grid" id="researchTopicsList"></div>
          </section>

          <section class="research-form-panel collapsible-section" data-collapse-id="research:add">
            ${renderResearchSectionHeader("add", "research:add")}
            <form class="project-form research-form" data-resource-form="true">
              <label>
                Title
                <input name="title" type="text" placeholder="Resource title" required>
              </label>
              <label>
                URL
                <input name="url" type="url" placeholder="https://example.com">
              </label>
              <label>
                Category
                <select name="category">
                  <option>AI Tool</option>
                  <option>Coding</option>
                  <option>Website / Blogging</option>
                  <option>Content Creation</option>
                  <option>Business</option>
                  <option>Tech Help</option>
                  <option>Learning Resource</option>
                  <option>Reference</option>
                  <option>Other</option>
                </select>
              </label>
              <label>
                Related Project
                <input name="relatedProject" type="text" placeholder="Project name">
              </label>
              <label class="full-width">
                Description / Notes
                <textarea name="description" rows="4" placeholder="Why this is useful, how to use it, or what to remember..."></textarea>
              </label>
              <label class="full-width">
                Tags
                <input name="tags" type="text" placeholder="Tags: AI Tool, Coding, Important">
              </label>
              <div class="suggested-tags">Suggested tags: ${tagSuggestions}</div>
              <button class="primary-btn full-width" type="submit">Add Resource</button>
            </form>
          </section>
        </div>
      `;
      return;
    }

    if (sectionKey === "library") {
      panel.innerHTML = `
        <div class="prompt-library-shell">
          <section class="library-hero prompt-library-hero">
            <div>
              <p class="eyebrow">Prompt Library</p>
              <h2>Prompt Operating System</h2>
              <p>Reusable prompts, Codex handoffs, AI workflows, and command templates.</p>
            </div>
            <div class="library-stat-grid">
              <span><strong id="promptTotalCount">0</strong>Total Prompts</span>
              <span><strong id="promptCodexCount">0</strong>Codex Prompts</span>
              <span><strong id="promptPinnedCount">0</strong>Favorites</span>
              <span><strong id="promptTagCount">0</strong>Tags</span>
            </div>
          </section>

          <section class="prompt-handoff-panel">
            <div class="prompt-handoff-content" id="promptHandoffPanel"></div>
          </section>

          <section class="library-command-panels" id="promptCommandPanels"></section>

          <section class="library-entry-command">
            <div class="library-command-head">
              <div>
                <p class="eyebrow">Save Prompt</p>
                <h3>Add Command Template</h3>
              </div>
              <div class="prompt-import-actions">
                <button class="secondary-btn" id="importAiLibraryBtn" type="button">Import Prompt Files</button>
                <button class="secondary-btn" id="pasteStructuredNoteBtn" type="button">Quick Capture</button>
                <input class="hidden-input" id="aiLibraryFileInput" type="file" accept=".txt,.md,.rtf,.json,text/plain,text/markdown,application/rtf,text/rtf,application/json" multiple>
              </div>
            </div>
            <form class="library-form" data-prompt-library-form="true">
              <label>
                Prompt Title
                <input name="title" type="text" placeholder="Reusable prompt or Codex handoff title" required>
              </label>
              <label>
                Prompt Type
                <select name="category">
                  ${PROMPT_CATEGORIES.map((category) => `<option>${category}</option>`).join("")}
                </select>
              </label>
              <label class="full-width">
                Prompt Body
                <textarea name="body" rows="6" placeholder="Paste the prompt, role, constraints, expected output, and context..."></textarea>
              </label>
              <label>
                Related Project
                <input name="relatedProject" type="text" placeholder="Optional project or workflow">
              </label>
              <label>
                Tags
                <input name="tags" type="text" placeholder="Tags: Prompt, Codex, Content">
              </label>
              <label class="library-pin-field">
                <input name="pinned" type="checkbox">
                Favorite / pin this prompt
              </label>
              <div class="suggested-tags full-width">Prompt types: ${PROMPT_CATEGORIES.join(", ")}</div>
              <button class="primary-btn full-width" type="submit">Save Prompt</button>
            </form>
          </section>

          <section class="library-filter-panel">
            <div class="library-command-head">
              <div>
                <p class="eyebrow">Prompt Shelf</p>
                <h3>Reusable Command Cards</h3>
              </div>
              <span id="promptVisibleCount">0 visible</span>
            </div>
            <div class="library-category-chips prompt-category-chips" id="promptCategoryChips"></div>
            <div class="library-card-grid prompt-card-grid" data-list="${sectionKey}"></div>
          </section>
        </div>
      `;
      return;
    }

    if (sectionKey === "archiveLibrary") {
      panel.innerHTML = `
        <div class="library-command-shell">
          <section class="library-hero">
            <div>
              <p class="eyebrow">Library</p>
              <h2>Knowledge Archive</h2>
              <p>The long-term knowledge archive for lessons, workflows, references, and reusable ideas.</p>
            </div>
            <div class="library-stat-grid">
              <span><strong id="libraryTotalCount">0</strong>Total Items</span>
              <span><strong id="libraryPinnedCount">0</strong>Pinned</span>
              <span><strong id="libraryRecentCount">0</strong>Recent</span>
              <span><strong id="libraryTagCount">0</strong>Tags</span>
            </div>
          </section>

          <section class="library-command-panels" id="libraryCommandPanels"></section>

          <section class="library-entry-command">
            <div class="library-command-head">
              <div>
                <p class="eyebrow">Save Knowledge</p>
                <h3>Add to Library</h3>
              </div>
              <button class="secondary-btn" data-sidebar-paste-note="true" type="button">Quick Capture</button>
            </div>
            <form class="library-form" data-library-form="true">
              <label>
                Title
                <input name="title" type="text" placeholder="Lesson, workflow, reference, or idea title" required>
              </label>
              <label>
                Category
                <select name="category">
                  ${LIBRARY_CATEGORIES.map((category) => `<option>${category}</option>`).join("")}
                </select>
              </label>
              <label class="full-width">
                Notes / Body
                <textarea name="body" rows="5" placeholder="Save the context, lesson, workflow, reference, or reusable idea..."></textarea>
              </label>
              <label>
                Tags
                <input name="tags" type="text" placeholder="Tags: Lesson, Build, Reference">
              </label>
              <label class="library-pin-field">
                <input name="pinned" type="checkbox">
                Pin / favorite this knowledge
              </label>
              <div class="suggested-tags full-width">Suggested categories: ${LIBRARY_CATEGORIES.join(", ")}</div>
              <button class="primary-btn full-width" type="submit">Save Library Item</button>
            </form>
          </section>

          <section class="library-filter-panel">
            <div class="library-command-head">
              <div>
                <p class="eyebrow">Browse Archive</p>
                <h3>Knowledge Cards</h3>
              </div>
              <span id="libraryVisibleCount">0 visible</span>
            </div>
            <div class="library-category-chips" id="libraryCategoryChips"></div>
            <div class="library-card-grid" data-list="${sectionKey}"></div>
          </section>
        </div>
      `;
      return;
    }

    if (sectionKey === "journal") {
      panel.innerHTML = `
        <div class="journal-command-shell">
          <section class="journal-hero">
            <div>
              <p class="eyebrow">Progress Memory</p>
              <h2>Progress Journal</h2>
              <p>Wins, decisions, blockers, lessons, and follow-ups in one reflection command panel.</p>
            </div>
            <div class="journal-stat-grid">
              <span><strong id="journalEntryCount">0</strong>Entries</span>
              <span><strong id="journalPinnedCount">0</strong>Pinned</span>
              <span><strong id="journalWeeklyGoalCount">0</strong>Weekly Goals</span>
              <span><strong id="journalDoneGoalCount">0</strong>Done</span>
            </div>
          </section>

          <section id="journalFeaturedSection"></section>
          <section id="journalWeeklyGoalsSection"></section>
          <section id="journalReflectionSection"></section>
          <section id="journalEntriesSection"></section>
        </div>
      `;
      return;
    }

    if (sectionKey === "ideas") {
      panel.innerHTML = `
        <div class="automation-command-shell">
          <section class="automation-panel automation-status-panel collapsible-section" data-collapse-id="automation:status" id="automationStatusPanel"></section>

          <section class="automation-panel collapsible-section" data-collapse-id="automation:ready" id="automationReadyPanel">
            ${renderAutomationSectionHeader("ready", "automation:ready")}
            <div class="automation-ready-grid" id="automationReadyList"></div>
          </section>

          <section class="automation-panel collapsible-section" data-collapse-id="automation:pipeline" id="automationPipelinePanel">
            ${renderAutomationSectionHeader("pipeline", "automation:pipeline")}
            <div class="automation-pipeline-board" id="automationPipelineBoard"></div>
          </section>

          <section class="automation-panel collapsible-section" data-collapse-id="automation:blueprint" id="automationBlueprintPanel">
            ${renderAutomationSectionHeader("blueprint", "automation:blueprint")}
            <div class="automation-blueprint" id="automationBlueprint"></div>
          </section>

          <section class="automation-panel collapsible-section" data-collapse-id="automation:ideas" id="automationIdeasPanel">
            ${renderAutomationSectionHeader("ideas", "automation:ideas")}
            <div class="automation-filter-bar" id="automationFilterBar"></div>
            <div class="automation-card-grid" data-automation-list="true"></div>
          </section>

          <section class="automation-form-panel collapsible-section" data-collapse-id="automation:add">
            ${renderAutomationSectionHeader("add", "automation:add")}
            <form class="project-form automation-form" data-automation-form="true">
              <label>
                Title
                <input name="title" type="text" placeholder="Automation idea title" required>
              </label>
              <label>
                Status
                <select name="status">
                  ${renderProjectOptions(getAutomationStatuses(), "Idea Inbox")}
                </select>
              </label>
              <label>
                Value
                <select name="value">
                  ${renderProjectOptions(["Low", "Medium", "High"], "Medium")}
                </select>
              </label>
              <label>
                Difficulty
                <select name="difficulty">
                  ${renderProjectOptions(["Easy", "Medium", "Hard"], "Medium")}
                </select>
              </label>
              <label>
                Tool / Platform
                <input name="tool" type="text" placeholder="ChatGPT, Codex, n8n, Zapier, local app...">
              </label>
              <label>
                Related Project
                <input name="relatedProject" type="text" placeholder="Project name">
              </label>
              <label>
                Trigger
                <input name="trigger" type="text" placeholder="What starts it?">
              </label>
              <label>
                Action
                <input name="action" type="text" placeholder="What should happen?">
              </label>
              <label class="full-width">
                Idea / Description
                <textarea name="description" rows="4" placeholder="What should this automate and why?"></textarea>
              </label>
              <label class="full-width">
                Notes
                <textarea name="notes" rows="3" placeholder="Constraints, next step, workflow details, or Codex handoff notes..."></textarea>
              </label>
              <label class="full-width">
                Tags
                <input name="tags" type="text" placeholder="Tags: Automation, Codex, Workflow">
              </label>
              <div class="suggested-tags">Suggested tags: ${tagSuggestions}</div>
              <button class="primary-btn full-width" type="submit">Add Automation Idea</button>
            </form>
          </section>
        </div>
      `;
      return;
    }

    panel.innerHTML = `
      <div class="section-layout">
        <form class="entry-form" data-form="${sectionKey}">
          <textarea rows="3" placeholder="${section.placeholder}" aria-label="${section.title} entry"></textarea>
          <input class="tag-input" type="text" placeholder="Tags: ChatGPT, Codex, Website" aria-label="${section.title} tags">
          <div class="suggested-tags">Suggested tags: ${tagSuggestions}</div>
          <button class="primary-btn" type="submit">Add Entry</button>
        </form>
        <div class="entry-list" data-list="${sectionKey}"></div>
      </div>
    `;
  });
}

function buildQuickCapturePage() {
  const panel = document.querySelector("#quickCapture");

  if (!panel) {
    return;
  }

  panel.innerHTML = `
    <div class="quick-capture-page-shell">
      <section class="library-hero quick-capture-hero">
        <div>
          <p class="eyebrow">Quick Capture</p>
          <h2>Command Intake Station</h2>
          <p>Fast intake for ideas, notes, prompts, tasks, Codex work, content, research, and lessons.</p>
        </div>
        <div class="library-stat-grid">
          <span><strong id="captureWeekCount">0</strong>This Week</span>
          <span><strong id="captureHistoryCount">0</strong>Total Captures</span>
          <span><strong id="captureTopDestination">None</strong>Top Destination</span>
          <span><strong id="captureDestinationCount">0</strong>Destinations</span>
        </div>
      </section>

      <section class="quick-capture-panel-grid" id="quickCapturePanels"></section>

      <section class="library-entry-command quick-capture-command-panel">
        <div class="library-command-head">
          <div>
            <p class="eyebrow">Capture Command</p>
            <h3>Paste once. Route to notes, tasks, prompts, Codex, content, or Library.</h3>
          </div>
          <button class="secondary-btn" id="openQuickCapturePageModal" type="button">Open Modal</button>
        </div>
        ${renderQuickCaptureFormMarkup("quickCapturePageForm", "data-quick-capture-page-form=\"true\"", "Save Capture")}
      </section>

      <section class="library-filter-panel quick-capture-history-panel">
        <div class="library-command-head">
          <div>
            <p class="eyebrow">Capture History</p>
            <h3>Recent Capture Routes</h3>
          </div>
          <span id="captureHistoryVisibleCount">0 visible</span>
        </div>
        <div class="quick-capture-history-grid" id="quickCaptureHistoryList"></div>
      </section>
    </div>
  `;
}

function renderQuickCaptureFormMarkup(formId, datasetAttribute, buttonLabel) {
  return `
    <form class="quick-capture-form quick-capture-page-form" id="${escapeHTML(formId)}" ${datasetAttribute}>
      <label>
        Capture Type
          <select name="captureIntent" required>
            <option value="note">Note / Lesson</option>
            <option value="task">Task</option>
            <option value="prompt">Prompt</option>
            <option value="project">Project Update</option>
            <option value="research">Research Link</option>
            <option value="reminder">Reminder</option>
          </select>
      </label>
      <label>
        Title
        <input name="title" type="text" placeholder="Short title" required>
      </label>
      <label class="full-width">
        Main Note / Details
        <textarea name="details" rows="6" placeholder="Paste or write the idea, task, prompt, lesson, link, update, or context..."></textarea>
      </label>
      <fieldset class="capture-destinations full-width">
        <legend>Destinations</legend>
        ${QUICK_CAPTURE_DESTINATIONS.map((destination) => `
          <label><input type="checkbox" name="destinations" value="${escapeHTML(destination.value)}"> ${escapeHTML(destination.label)}</label>
        `).join("")}
      </fieldset>
      <label>
        Priority
        <select name="priority">
          <option>Medium</option>
          <option>High</option>
          <option>Low</option>
        </select>
      </label>
      <label>
        Due Date
        <input name="dueDate" type="date">
      </label>
      <label>
        Related Project
        <select name="relatedProject">
          ${renderQuickCaptureProjectRouteOptions()}
        </select>
      </label>
      <label>
        Note Type
        <select name="noteType">
          ${renderQuickCaptureNoteTypeOptions()}
        </select>
      </label>
      <label>
        Tags
        <input name="tags" type="text" placeholder="Tags: ChatGPT, Codex, Important">
      </label>
      <div class="structured-preview full-width hidden" data-capture-preview></div>
      <div class="modal-actions full-width">
        <button class="secondary-btn" data-preview-page-capture type="button">Preview Routes</button>
        <button class="primary-btn" type="submit">${escapeHTML(buttonLabel)}</button>
      </div>
    </form>
  `;
}

function renderQuickCaptureProjectRouteOptions(selectedValue = "") {
  return QUICK_CAPTURE_PROJECT_ROUTES.map((route) => `
    <option value="${escapeHTML(route.value)}" ${route.value === selectedValue ? "selected" : ""}>${escapeHTML(route.label)}</option>
  `).join("");
}

function renderQuickCaptureNoteTypeOptions(selectedValue = "Project Note") {
  return QUICK_CAPTURE_NOTE_TYPES.map((type) => `
    <option ${type === selectedValue ? "selected" : ""}>${escapeHTML(type)}</option>
  `).join("");
}

function buildDailyLogPanel() {
  const panel = document.querySelector("#dailyLog");

  panel.innerHTML = `
    <div class="section-layout daily-learning-layout">
      <section class="overview-card daily-learning-summary collapsible-section" data-collapse-id="dailyLearning:status" id="dailyLearningStatusSection"></section>

      <section class="overview-card daily-learning-section collapsible-section" data-collapse-id="dailyLearning:controls" id="dailyLearningControlsSection">
        ${renderDailyLearningSectionHeader("logs", "dailyLearning:controls")}
        <div class="daily-learning-filter-bar" id="dailyLearningFilterBar"></div>
      </section>

      <section class="overview-card daily-learning-section collapsible-section" data-collapse-id="dailyLearning:followups" id="dailyLearningFollowUpsSection">
        ${renderDailyLearningSectionHeader("followups", "dailyLearning:followups")}
        <div class="daily-learning-followup-grid" id="dailyLearningFollowUpsList"></div>
      </section>

      <section class="overview-card daily-learning-section collapsible-section" data-collapse-id="dailyLearning:logs" id="dailyLearningLogsSection">
        <div class="daily-learning-log-list" id="dailyLearningUnifiedList" data-daily-log-list="true"></div>
      </section>

      <section class="project-form daily-learning-form-section collapsible-section" data-collapse-id="dailyLearning:addLog">
        <div class="collapse-header full-width">
          <div>
            <p class="eyebrow">Formal log</p>
            <h3>Add Daily Learning Log</h3>
          </div>
          <button class="collapse-toggle" data-collapse-toggle="dailyLearning:addLog" type="button">Collapse</button>
        </div>
        <form class="daily-learning-log-form" data-daily-log-form="true">
          <label>
            Date
            <input name="date" type="date" required>
          </label>
          <label>
            Today's Focus
            <input name="focus" type="text" placeholder="Main focus for the day">
          </label>
          <label class="full-width">
            What I Learned
            <textarea name="learned" rows="3" placeholder="Important lessons, discoveries, or patterns..."></textarea>
          </label>
          <label class="full-width">
            What I Built
            <textarea name="built" rows="3" placeholder="Things shipped, prototyped, fixed, or practiced..."></textarea>
          </label>
          <label class="full-width">
            What Confused Me
            <textarea name="confused" rows="3" placeholder="Questions, blockers, or fuzzy ideas..."></textarea>
          </label>
          <label class="full-width">
            What I Want to Remember
            <textarea name="remember" rows="3" placeholder="Rules, reminders, decisions, or useful phrasing..."></textarea>
          </label>
          <label class="full-width">
            Next Steps
            <textarea name="nextSteps" rows="3" placeholder="What should happen next?"></textarea>
          </label>
          <button class="primary-btn full-width" type="submit">Add Daily Log</button>
        </form>
      </section>
    </div>
  `;

  panel.querySelector('[name="date"]').value = getTodayDateValue();
}

function buildSchedulerPanel() {
  const panel = document.querySelector("#scheduler");

  if (!panel) {
    return;
  }

  panel.innerHTML = `
    <div class="section-layout scheduler-layout">
      <section class="scheduler-command-grid">
        <article class="scheduler-focus-panel">
          <div>
            <p class="eyebrow">Today Focus</p>
            <h3 id="schedulerNextToday">No scheduled item next</h3>
          </div>
          <div class="scheduler-focus-stats">
            <span><strong id="schedulerTodayCount">0</strong>Today</span>
            <span><strong id="schedulerOverdueCount">0</strong>Overdue</span>
            <span><strong id="schedulerDoneTodayCount">0</strong>Done Today</span>
          </div>
        </article>

        <article class="scheduler-calendar-panel">
          <div class="scheduler-calendar-head">
            <button data-scheduler-month="prev" type="button">‹</button>
            <strong id="schedulerCalendarTitle">Month</strong>
            <button data-scheduler-month="next" type="button">›</button>
          </div>
          <div class="scheduler-calendar-grid" id="schedulerCalendarGrid"></div>
        </article>
      </section>

      <section class="scheduler-filter-bar" id="schedulerFilters" aria-label="Scheduler filters"></section>

      <form class="project-form scheduler-form collapsible-section" data-collapse-id="scheduler:add" data-schedule-form="true">
        <div class="collapse-header full-width">
          <div>
            <p class="eyebrow">Add Schedule Item</p>
            <h3>Plan a time block, review, reminder, or meeting.</h3>
          </div>
          <button class="collapse-toggle" data-collapse-toggle="scheduler:add" type="button">Collapse</button>
        </div>
        <label>
          Title
          <input name="title" type="text" placeholder="Schedule item title" required>
        </label>
        <label>
          Date
          <input name="date" type="date" required>
        </label>
        <label>
          Start Time
          <input name="startTime" type="time">
        </label>
        <label>
          End Time
          <input name="endTime" type="time">
        </label>
        <label>
          Type
          <select name="type">
            <option>Work Block</option>
            <option>Review</option>
            <option>Reminder</option>
            <option>Meeting</option>
            <option>Learning</option>
            <option>Admin</option>
          </select>
        </label>
        <label>
          Related Project
          <input name="relatedProject" type="text" placeholder="Optional project">
        </label>
        <label>
          Priority
          <select name="priority">
            <option>Medium</option>
            <option>High</option>
            <option>Low</option>
          </select>
        </label>
        <label class="full-width">
          Notes
          <textarea name="notes" rows="3" placeholder="Context, link, or prep notes..."></textarea>
        </label>
        <button class="primary-btn full-width" type="submit">Add Schedule Item</button>
      </form>

      <section class="scheduler-section-grid">
        <article class="overview-card scheduler-list-section" data-scheduler-section="Today">
          <div class="section-heading">
            <div>
              <p class="eyebrow">Today</p>
              <h3>Today's Schedule</h3>
            </div>
          </div>
          <div class="entry-list" id="scheduleTodayList"></div>
        </article>
        <article class="overview-card scheduler-list-section" data-scheduler-section="Selected Day">
          <div class="section-heading">
            <div>
              <p class="eyebrow">Selected Day</p>
              <h3 id="schedulerSelectedDayTitle">Selected Day</h3>
            </div>
          </div>
          <div class="entry-list" id="scheduleSelectedDayList"></div>
        </article>
        <article class="overview-card scheduler-list-section" data-scheduler-section="Upcoming">
          <div class="section-heading">
            <div>
              <p class="eyebrow">Upcoming</p>
              <h3>Upcoming</h3>
            </div>
          </div>
          <div class="entry-list" id="scheduleUpcomingList"></div>
        </article>
        <article class="overview-card scheduler-list-section" data-scheduler-section="Overdue">
          <div class="section-heading">
            <div>
              <p class="eyebrow">Overdue</p>
              <h3>Overdue</h3>
            </div>
          </div>
          <div class="entry-list" id="scheduleOverdueList"></div>
        </article>
      </section>
    </div>
  `;

  panel.querySelector('[name="date"]').value = getLocalDateValue();
}

function buildSettingsPanel() {
  const panel = document.querySelector("#settings");
  const backupText = backupMeta.lastBackupAt
    ? `Last backup exported: ${new Date(backupMeta.lastBackupAt).toLocaleString()}`
    : "No backup exported yet.";
  const backupSummary = getBackupSummary();

  panel.innerHTML = `
    <div class="settings-grid">
      <article class="settings-card">
        <div>
          <p class="eyebrow">Backup</p>
          <h3>Export / Download JSON Backup</h3>
        </div>
        <p>Download a JSON backup of the data saved in this browser.</p>
        <p id="lastBackupText">${backupText}</p>
        <p id="backupSummaryText">Backup includes ${backupSummary.keyCount} keys / ${backupSummary.recordCount} records.</p>
        <div class="backup-actions">
          <button class="primary-btn" id="exportBackupBtn" type="button">Export Backup</button>
        </div>
      </article>

      <article class="settings-card">
        <div>
          <p class="eyebrow">Restore</p>
          <h3>Import / Restore JSON Backup</h3>
        </div>
        <p>Choose a previously exported Command Center JSON backup. Importing can replace the current local data.</p>
        <p id="importBackupStatus">No import running.</p>
        <input class="file-input" id="importBackupInput" type="file" accept="application/json,.json">
      </article>

      <article class="settings-card">
        <div>
          <p class="eyebrow">Preferences</p>
          <h3>App Preferences</h3>
        </div>
        <label>
          Default Landing Section
          <select id="prefLandingSection">
            <option value="dashboard">Dashboard</option>
            <option value="projects">Projects</option>
            <option value="library">AI Library</option>
            <option value="dailyLog">Daily Notes / Learning Log</option>
            <option value="actions">Next Actions</option>
          </select>
        </label>
        <label>
          Dashboard Density
          <select id="prefDashboardDensity">
            <option value="minimal">Minimal</option>
            <option value="standard">Standard</option>
          </select>
        </label>
        <label>
          Default Sort Order
          <select id="prefDefaultSort">
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
            <option value="pinned">Pinned first</option>
          </select>
        </label>
        <label class="checkbox-row">
          <input id="prefShowBackupReminder" type="checkbox">
          Show backup reminder on Dashboard
        </label>
        <div class="backup-actions">
          <button class="primary-btn" id="savePreferencesBtn" type="button">Save Preferences</button>
        </div>
      </article>

      <article class="settings-card">
        <div>
          <p class="eyebrow">Help</p>
          <h3>Note Template Guide</h3>
        </div>
        <p>Review the recommended note format for Projects, Library, Learning Log, Recent Activity, and search.</p>
        <div class="backup-actions">
          <button class="secondary-btn" id="showNoteTemplateGuideBtn" type="button">Show Note Template Guide</button>
        </div>
      </article>

      <article class="settings-card">
        <div>
          <p class="eyebrow">Danger zone</p>
          <h3>Reset Demo Data</h3>
        </div>
        <p>This removes saved data for this public copy and restores public-safe sample data.</p>
        <div class="backup-actions">
          <button class="danger-btn" id="clearAllDataBtn" type="button">Reset Demo Data</button>
        </div>
      </article>
    </div>
  `;

  const landingSelect = panel.querySelector("#prefLandingSection");
  const densitySelect = panel.querySelector("#prefDashboardDensity");
  const sortSelect = panel.querySelector("#prefDefaultSort");
  const backupReminderInput = panel.querySelector("#prefShowBackupReminder");

  if (landingSelect) landingSelect.value = appPreferences.landingSection;
  if (densitySelect) densitySelect.value = appPreferences.dashboardDensity;
  if (sortSelect) sortSelect.value = appPreferences.defaultSort;
  if (backupReminderInput) backupReminderInput.checked = appPreferences.showBackupReminder;
}

// Show one page at a time when the user clicks the sidebar.
function showSection(sectionKey) {
  if (!FINAL_VISIBLE_SECTIONS.has(sectionKey) && !getCustomModuleTitle(sectionKey)) {
    sectionKey = "dashboard";
  }

  currentSection = sectionKey;
  renderCustomModulePages();
  pageTitle.textContent = pageTitles[sectionKey] || (sections[sectionKey] ? sections[sectionKey].title : getCustomModuleTitle(sectionKey) || "Workspace");

  navItems.forEach((item) => {
    item.classList.toggle("active", item.dataset.section === sectionKey);
  });

  document.querySelectorAll(".page").forEach((page) => {
    page.classList.toggle("active", page.id === sectionKey);
  });

  renderSectionControls();
  renderAll();
}

function addEntry(sectionKey, text) {
  const form = document.querySelector(`[data-form="${sectionKey}"]`);
  const tagInput = form.querySelector(".tag-input");
  const tags = parseTags(tagInput.value);

  appData[sectionKey].unshift(createEntry(text, tags));
  saveData();
  renderAll();
}

function getCustomModuleTitle(sectionKey) {
  const customModule = customModules.find((module) => getCustomModuleSectionId(module.id) === sectionKey);
  return customModule ? customModule.title : "";
}

function getCustomModuleSectionId(moduleId) {
  return `customModule-${moduleId}`;
}

function createCustomModule(form) {
  const formData = new FormData(form);
  const customModule = {
    id: Date.now().toString() + Math.random().toString(16).slice(2),
    title: formData.get("title").trim(),
    icon: formData.get("icon").trim() || "□",
    category: formData.get("category").trim() || "Custom",
    status: formData.get("status").trim() || "Custom",
    description: formData.get("description").trim(),
    notes: formData.get("notes").trim(),
    tone: "purple",
    createdAt: new Date().toLocaleString(),
    items: []
  };

  customModules.unshift(customModule);
  saveCustomModules();
  form.reset();
  renderCustomModulePages();
  renderAll();
}

function renderCustomModulePages() {
  const mainContent = document.querySelector(".main-content");

  customModules.forEach((customModule) => {
    const sectionId = getCustomModuleSectionId(customModule.id);
    let panel = document.querySelector(`#${sectionId}`);

    if (!panel) {
      panel = document.createElement("section");
      panel.className = "panel page workspace-v2-page custom-module-page";
      panel.id = sectionId;
      mainContent.insertBefore(panel, document.querySelector("#settings").nextSibling);
    }

    panel.innerHTML = renderCustomModulePage(customModule);
  });
}

function renderCustomModulePage(customModule) {
  const items = Array.isArray(customModule.items) ? customModule.items : [];

  return `
    <div class="workspace-v2-shell">
      <section class="workspace-v2-hero page-command-hero collapsible-section" data-collapse-id="custom:${customModule.id}:hero">
        <div class="page-command-icon">${escapeHTML(customModule.icon || "□")}</div>
        <div>
          <p class="eyebrow">${escapeHTML(customModule.category || "Custom Module")}</p>
          <h2>${escapeHTML(customModule.title || "Custom Module")}</h2>
          <p>${escapeHTML(customModule.description || "A custom Command Center module for notes, systems, and saved cards.")}</p>
        </div>
        <div class="workspace-v2-stats">
          <span><strong>${items.length}</strong> Saved Cards</span>
          <span><strong>${escapeHTML(customModule.status || "Custom")}</strong>Status</span>
          <span><strong>${escapeHTML(formatLatestActivityLabel(items.map((item) => item.createdAt)) || "None")}</strong>Last Activity</span>
        </div>
      </section>
      <section class="workspace-v2-content">
        <aside class="workspace-v2-control-card collapsible-section" data-collapse-id="custom:${customModule.id}:meta">
          <div class="v2-panel-head"><h3>Module Metadata</h3><span>•••</span></div>
          <form class="custom-module-form" data-edit-custom-module="${escapeHTML(customModule.id)}">
            <input name="title" type="text" value="${escapeHTML(customModule.title)}" placeholder="Title">
            <input name="icon" type="text" maxlength="2" value="${escapeHTML(customModule.icon)}" placeholder="Icon">
            <input name="category" type="text" value="${escapeHTML(customModule.category)}" placeholder="Category">
            <input name="status" type="text" value="${escapeHTML(customModule.status)}" placeholder="Status">
            <textarea name="description" rows="3" placeholder="Description">${escapeHTML(customModule.description)}</textarea>
            <textarea name="notes" rows="3" placeholder="Purpose / notes">${escapeHTML(customModule.notes || "")}</textarea>
            <button class="primary-btn" type="submit">Save Module</button>
          </form>
        </aside>
        <div class="workspace-v2-main-card collapsible-section" data-collapse-id="custom:${customModule.id}:items">
          <div class="v2-panel-head"><h3>Saved Cards</h3><span>${items.length}</span></div>
          <form class="entry-form" data-custom-module-item-form="${escapeHTML(customModule.id)}">
            <textarea rows="3" placeholder="Add a note, link, idea, checklist, or saved reference..."></textarea>
            <input class="tag-input" type="text" placeholder="Tags: Important, Reference, Idea">
            <button class="primary-btn" type="submit">Add Card</button>
          </form>
          <div class="entry-list custom-module-list">
            ${items.length ? items.map((item) => renderCustomModuleItem(customModule.id, item)).join("") : `<div class="empty-state">No cards yet. Add the first saved item for this module.</div>`}
          </div>
        </div>
      </section>
    </div>
  `;
}

function renderCustomModuleItem(moduleId, item) {
  const tags = Array.isArray(item.tags) ? item.tags : [];

  return `
    <article class="entry-card">
      <div class="card-summary">
        <div>
          <h3>${escapeHTML(getFirstLine(item.text))}</h3>
          <div class="entry-meta">Added ${escapeHTML(item.createdAt || "")}</div>
          ${tags.length ? `<div class="tag-list">${tags.map((tag) => `<span class="tag-pill">${escapeHTML(tag)}</span>`).join("")}</div>` : ""}
        </div>
      </div>
      <div class="entry-text">${escapeHTML(item.text)}</div>
      <div class="entry-actions">
        <button class="delete-btn" data-delete-custom-module-id="${escapeHTML(moduleId)}" data-delete-custom-item-id="${escapeHTML(item.id)}" type="button">Delete</button>
      </div>
    </article>
  `;
}

function saveEditedCustomModule(moduleId, form) {
  const customModule = customModules.find((module) => module.id === moduleId);

  if (!customModule) {
    return;
  }

  const formData = new FormData(form);
  customModule.title = formData.get("title").trim() || customModule.title;
  customModule.icon = formData.get("icon").trim() || customModule.icon;
  customModule.category = formData.get("category").trim() || customModule.category;
  customModule.status = formData.get("status").trim() || customModule.status;
  customModule.description = formData.get("description").trim();
  customModule.notes = formData.get("notes").trim();

  saveCustomModules();
  renderCustomModulePages();
  renderAll();
  showToast("Custom module saved.");
}

function addCustomModuleItem(moduleId, form) {
  const customModule = customModules.find((module) => module.id === moduleId);
  const textarea = form.querySelector("textarea");
  const tagInput = form.querySelector(".tag-input");
  const text = textarea.value.trim();

  if (!customModule || !text) {
    return;
  }

  if (!Array.isArray(customModule.items)) {
    customModule.items = [];
  }

  customModule.items.unshift({
    id: Date.now().toString() + Math.random().toString(16).slice(2),
    text: text,
    tags: parseTags(tagInput.value),
    createdAt: new Date().toLocaleString()
  });

  saveCustomModules();
  textarea.value = "";
  tagInput.value = "";
  renderCustomModulePages();
  renderAll();
}

function deleteCustomModuleItem(moduleId, itemId) {
  const customModule = customModules.find((module) => module.id === moduleId);

  if (!customModule || !Array.isArray(customModule.items)) {
    return;
  }

  customModule.items = customModule.items.filter((item) => item.id !== itemId);
  saveCustomModules();
  renderCustomModulePages();
  renderAll();
}

function openCustomModule(moduleId) {
  renderCustomModulePages();
  showSection(getCustomModuleSectionId(moduleId));
}

function openModuleEditor(configKey) {
  const currentModules = getAppLauncherModules();
  const module = currentModules.find((item) => item.configKey === configKey);

  if (!module) {
    return;
  }

  const title = prompt("Module title", module.title);
  if (title === null) return;

  const icon = prompt("Icon or symbol", module.icon);
  if (icon === null) return;

  const description = prompt("Short description", module.description);
  if (description === null) return;

  const status = prompt("Status chip", module.status);
  if (status === null) return;

  const category = prompt("Category / type", module.category || module.status || "Module");
  if (category === null) return;

  const tone = prompt("Accent: green, cyan, amber, pink, purple, red", module.tone || "green");
  if (tone === null) return;

  const visibleAnswer = prompt("Show in launcher? Type yes or no.", module.hidden ? "no" : "yes");
  if (visibleAnswer === null) return;

  moduleConfig[configKey] = {
    ...(moduleConfig[configKey] || {}),
    title: title.trim() || module.title,
    icon: icon.trim() || module.icon,
    description: description.trim() || module.description,
    status: status.trim() || module.status,
    category: category.trim() || category,
    tone: tone.trim() || module.tone || "green",
    visible: visibleAnswer.trim().toLowerCase() !== "no"
  };

  saveModuleConfig();
  renderAll();
  showToast("Module card updated.");
}

function addProject(form) {
  const formData = new FormData(form);
  const project = createProject({
    name: formData.get("name").trim(),
    status: formData.get("status"),
    priority: formData.get("priority"),
    description: formData.get("description").trim(),
    nextAction: formData.get("nextAction").trim(),
    notes: formData.get("notes").trim(),
    tags: parseTags(formData.get("tags"))
  });

  appData.projects.unshift(project);
  saveData();
  form.reset();
  renderAll();
}

function addTask(form) {
  const formData = new FormData(form);
  const task = createTask({
    title: formData.get("title").trim(),
    relatedProject: formData.get("relatedProject").trim(),
    priority: formData.get("priority"),
    dueDate: formData.get("dueDate"),
    notes: formData.get("notes").trim(),
    tags: parseTags(formData.get("tags"))
  });

  appData.actions.unshift(task);
  saveData();
  form.reset();
  renderAll();
}

function addContentIdea(form) {
  const formData = new FormData(form);
  const contentIdea = createContentIdea({
    title: formData.get("title").trim(),
    contentType: formData.get("contentType"),
    platform: formData.get("platform").trim(),
    status: formData.get("status"),
    hook: formData.get("hook").trim(),
    outline: formData.get("outline").trim(),
    relatedProject: formData.get("relatedProject").trim(),
    tags: parseTags(formData.get("tags"))
  });

  appData.content.unshift(contentIdea);
  saveData();
  form.reset();
  renderAll();
}

function addMoneyIdea(form) {
  const formData = new FormData(form);
  const moneyIdea = createMoneyIdea({
    title: formData.get("title").trim(),
    type: formData.get("type"),
    status: formData.get("status"),
    difficulty: formData.get("difficulty"),
    potential: formData.get("potential"),
    audience: String(formData.get("audience") || "").trim(),
    offer: String(formData.get("offer") || "").trim(),
    firstStep: formData.get("firstStep").trim(),
    notes: formData.get("notes").trim(),
    relatedProject: formData.get("relatedProject").trim(),
    relatedContentIdea: formData.get("relatedContentIdea").trim(),
    tags: parseTags(formData.get("tags"))
  });

  appData.money.unshift(moneyIdea);
  saveData();
  form.reset();
  renderAll();
}

function addExperiment(form) {
  const formData = new FormData(form);
  const experiment = createExperiment({
    name: formData.get("name").trim(),
    date: formData.get("date"),
    toolUsed: formData.get("toolUsed"),
    promptUsed: formData.get("promptUsed").trim(),
    goal: formData.get("goal").trim(),
    result: formData.get("result").trim(),
    worked: formData.get("worked").trim(),
    failed: formData.get("failed").trim(),
    lesson: formData.get("lesson").trim(),
    nextStep: formData.get("nextStep").trim(),
    relatedProject: formData.get("relatedProject").trim(),
    tags: parseTags(formData.get("tags"))
  });

  appData.experiments.unshift(experiment);
  saveData();
  form.reset();
  form.querySelector('[name="date"]').value = getTodayDateValue();
  renderAll();
}

function addPipelineItem(form) {
  const formData = new FormData(form);
  const pipelineItem = createPipelineItem({
    title: formData.get("title").trim(),
    sourceType: formData.get("sourceType"),
    contentFormat: formData.get("contentFormat"),
    status: formData.get("status"),
    mainIdea: formData.get("mainIdea").trim(),
    draftNotes: formData.get("draftNotes").trim(),
    relatedProject: formData.get("relatedProject").trim(),
    relatedAiLibraryNote: formData.get("relatedAiLibraryNote").trim(),
    relatedContentIdea: formData.get("relatedContentIdea").trim(),
    tags: parseTags(formData.get("tags"))
  });

  appData.websitePipeline.unshift(pipelineItem);
  saveData();
  form.reset();
  renderAll();
}

function addResource(form) {
  const formData = new FormData(form);
  const resource = createResource({
    title: formData.get("title").trim(),
    url: formData.get("url").trim(),
    category: formData.get("category"),
    description: formData.get("description").trim(),
    relatedProject: formData.get("relatedProject").trim(),
    tags: parseTags(formData.get("tags"))
  });

  appData.links.unshift(resource);
  saveData();
  form.reset();
  renderAll();
}

function addAutomationIdea(form) {
  const formData = new FormData(form);
  const title = String(formData.get("title") || "").trim();

  if (!title) {
    return;
  }

  appData.ideas.unshift(createAutomationIdea({
    title,
    description: String(formData.get("description") || "").trim(),
    trigger: String(formData.get("trigger") || "").trim(),
    action: String(formData.get("action") || "").trim(),
    tool: String(formData.get("tool") || "").trim(),
    relatedProject: String(formData.get("relatedProject") || "").trim(),
    value: String(formData.get("value") || "Medium").trim(),
    difficulty: String(formData.get("difficulty") || "Medium").trim(),
    status: String(formData.get("status") || "Idea Inbox").trim(),
    notes: String(formData.get("notes") || "").trim(),
    tags: parseTags(formData.get("tags"))
  }));

  saveData();
  form.reset();
  renderAll();
}

function addArchiveLibraryEntry(form) {
  const formData = new FormData(form);
  const title = formData.get("title").trim();
  const body = formData.get("body").trim();

  if (!title) {
    return;
  }

  const entry = createEntry(combineTitleAndDetails(title, body), parseTags(formData.get("tags")));
  entry.category = formData.get("category") || "Other";
  entry.pinned = formData.get("pinned") === "on";

  appData.archiveLibrary.unshift(entry);
  saveData();
  form.reset();
  renderAll();
}

function addPromptLibraryEntry(form) {
  const formData = new FormData(form);
  const title = formData.get("title").trim();
  const body = formData.get("body").trim();

  if (!title) {
    return;
  }

  const tags = parseTags(formData.get("tags"));
  if (!tags.some((tag) => tag.toLowerCase() === "prompt")) {
    tags.push("Prompt");
  }

  const relatedProject = formData.get("relatedProject").trim();
  const detailParts = [
    body,
    relatedProject ? `Related Project:\n${relatedProject}` : ""
  ].filter(Boolean);
  const entry = createEntry(combineTitleAndDetails(title, detailParts.join("\n\n")), tags);
  entry.category = formData.get("category") || "Other";
  entry.relatedProject = relatedProject;
  entry.pinned = formData.get("pinned") === "on";

  appData.library.unshift(entry);
  saveData();
  form.reset();
  renderAll();
}

// Quick Capture routes one capture into one or more existing app modules.
function saveQuickCapture(form) {
  const capture = getQuickCapturePayload(form);

  if (!capture.title) {
    return;
  }

  if (capture.destinations.length === 0) {
    showToast("Choose at least one capture destination.");
    return;
  }

  const savedDestinations = capture.destinations
    .map((destination) => saveCaptureToDestination(capture, destination))
    .filter(Boolean);

  appData.captureHistory.unshift(createCaptureHistoryItem(capture, savedDestinations));
  appData.captureHistory = appData.captureHistory.slice(0, 40);

  saveData();
  form.reset();
  applyQuickCaptureIntentDefaultsForForm(form);
  if (form === quickCaptureForm) {
    closeQuickCapture();
  }
  renderAll();
  showToast(`Captured to: ${savedDestinations.map(getCaptureDestinationLabel).join(", ")}.`);
}

function getQuickCapturePayload(form) {
  const formData = new FormData(form);
  const title = (formData.get("title") || "").trim();
  const details = (formData.get("details") || "").trim();
  const intent = formData.get("captureIntent") || "note";
  const selectedDestinations = formData.getAll("destinations");
  const tags = parseTags(formData.get("tags"));

  return {
    title: title,
    details: details,
    intent: intent,
    destinations: selectedDestinations,
    tags: enrichCaptureTags(intent, tags),
    priority: normalizeOption(formData.get("priority"), ["High", "Medium", "Low"], "Medium"),
    dueDate: formData.get("dueDate") || "",
    relatedProject: (formData.get("relatedProject") || "").trim(),
    noteType: normalizeOption(formData.get("noteType"), QUICK_CAPTURE_NOTE_TYPES, "Project Note"),
    detectedUrl: detectUrl(`${title} ${details}`)
  };
}

function enrichCaptureTags(intent, tags) {
  const enrichedTags = [...tags];
  const intentTagMap = {
    prompt: "Prompt",
    codex: "Codex",
    content: "Content",
    research: "Research",
    reminder: "Reminder",
    journal: "Journal",
    task: "Task",
    project: "Project",
    note: "Lesson"
  };
  const intentTag = intentTagMap[intent];

  if (intentTag && !enrichedTags.some((tag) => tag.toLowerCase() === intentTag.toLowerCase())) {
    enrichedTags.push(intentTag);
  }

  return enrichedTags;
}

function saveCaptureToDestination(capture, destination) {
  const entryText = combineTitleAndDetails(capture.title, capture.details);

  if (destination === "dailyNote") {
    appData.dailyNotes.unshift({
      id: Date.now().toString() + Math.random().toString(16).slice(2),
      title: capture.title,
      body: capture.details,
      tags: capture.tags,
      category: capture.intent || "note",
      relatedProject: capture.relatedProject,
      createdAt: new Date().toLocaleString()
    });
    return destination;
  }

  if (["notes", "library", "archiveLibrary", "ideas", "journal"].includes(destination)) {
    appData[destination].unshift(createEntry(entryText, capture.tags));
    return destination;
  }

  if (destination === "actions") {
    appData.actions.unshift(createTask({
      title: capture.title,
      relatedProject: capture.relatedProject,
      priority: capture.priority,
      dueDate: capture.dueDate,
      notes: capture.details,
      tags: capture.tags
    }));
    return destination;
  }

  if (destination === "projects") {
    return saveCaptureToProjects(capture) ? destination : "";
  }

  if (destination === "content") {
    appData.content.unshift(createContentIdea({
      title: capture.title,
      contentType: "Website Post",
      platform: "",
      status: "Idea",
      hook: capture.intent === "content" ? capture.title : "",
      outline: capture.details,
      relatedProject: capture.relatedProject,
      tags: capture.tags
    }));
    return destination;
  }

  if (destination === "money") {
    appData.money.unshift(createMoneyIdea({
      title: capture.title,
      type: "Other",
      status: "Idea",
      difficulty: "Medium",
      potential: "Medium",
      firstStep: capture.details,
      notes: "",
      relatedProject: capture.relatedProject,
      relatedContentIdea: "",
      tags: capture.tags
    }));
    return destination;
  }

  if (destination === "moneyTracker") {
    moneyEntries.unshift(createMoneyTrackerEntryFromCapture(capture));
    saveMoneyEntries();
    return destination;
  }

  if (destination === "experiments") {
    appData.experiments.unshift(createExperiment({
      name: capture.title,
      date: getTodayDateValue(),
      toolUsed: "ChatGPT + Codex",
      promptUsed: capture.intent === "codex" || capture.intent === "prompt" ? capture.details : "",
      goal: capture.intent === "codex" ? capture.title : "",
      result: "",
      worked: "",
      failed: "",
      lesson: capture.intent === "note" ? capture.details : "",
      nextStep: "",
      relatedProject: capture.relatedProject,
      tags: capture.tags
    }));
    return destination;
  }

  if (destination === "websitePipeline") {
    appData.websitePipeline.unshift(createPipelineItem({
      title: capture.title,
      sourceType: "Other",
      contentFormat: "Website Post",
      status: "Idea",
      mainIdea: capture.details || capture.title,
      draftNotes: "",
      relatedProject: capture.relatedProject,
      relatedAiLibraryNote: "",
      relatedContentIdea: "",
      tags: capture.tags
    }));
    return destination;
  }

  if (destination === "links") {
    appData.links.unshift(createResource({
      title: capture.title,
      url: capture.detectedUrl || "",
      category: capture.intent === "research" ? "Reference" : "Other",
      description: capture.details,
      relatedProject: capture.relatedProject,
      tags: capture.tags
    }));
    return destination;
  }

  if (destination === "reminders") {
    dashboardWidgets.reminders.unshift(createDashboardWidgetItem(
      capture.title,
      capture.dueDate ? formatDateForDisplay(capture.dueDate) : capture.details,
      capture.priority === "High" ? "amber" : "green"
    ));
    saveDashboardWidgets();
    return destination;
  }

  if (destination === "scheduler") {
    scheduleItems.unshift(createScheduleItemFromCapture(capture));
    saveScheduleItems();
    return destination;
  }

  return "";
}

function createScheduleItemFromCapture(capture) {
  return createScheduleItem({
    title: capture.title,
    date: normalizeDateValue(capture.dueDate) || getLocalDateValue(),
    startTime: "",
    endTime: "",
    type: "Reminder",
    relatedProject: capture.relatedProject,
    priority: capture.priority,
    notes: capture.details
  });
}

function createMoneyTrackerEntryFromCapture(capture) {
  const text = `${capture.title} ${capture.details}`.toLowerCase();
  const isIncome = ["income", "paid", "payment", "paycheck", "refund", "earned", "revenue"].some((word) => text.includes(word));
  const amountMatch = `${capture.title} ${capture.details}`.match(/\$?\b(\d+(?:\.\d{1,2})?)\b/);

  return migrateMoneyTrackerEntry({
    type: isIncome ? "income" : "expense",
    title: capture.title,
    amount: amountMatch ? amountMatch[1] : 0,
    date: normalizeDateValue(capture.dueDate) || getLocalDateValue(),
    category: isIncome ? "Other" : "Other",
    relatedProject: capture.relatedProject,
    paymentMethod: "",
    recurring: "one-time",
    notes: capture.details
  });
}

function saveCaptureToProjects(capture) {
  const matchingProject = findProjectForCaptureRoute(capture.relatedProject);

  if (matchingProject) {
    saveCaptureToProjectWorkspace(matchingProject, capture);
    return true;
  }

  appData.projects.unshift(createProject({
    name: capture.relatedProject || capture.title,
    status: "Active",
    priority: capture.priority,
    description: capture.details,
    nextAction: capture.intent === "task" ? capture.title : "",
    notes: capture.details,
    tags: capture.tags
  }));
  return true;
}

function findProjectForCaptureRoute(relatedProject) {
  const routeName = String(relatedProject || "").trim();
  if (!routeName) return null;

  const route = QUICK_CAPTURE_PROJECT_ROUTES.find((item) => item.value.toLowerCase() === routeName.toLowerCase());
  const matchTerms = [routeName, ...(route?.aliases || [])].map((item) => item.toLowerCase());

  return appData.projects.find((project) => {
    const projectName = String(project.name || "").toLowerCase();
    const projectDescription = String(project.description || project.notes || "").toLowerCase();
    return matchTerms.some((term) => projectName.includes(term) || projectDescription.includes(term));
  }) || null;
}

function saveCaptureToProjectWorkspace(project, capture) {
  const workspace = getProjectWorkspace(project.id);
  const itemType = getWorkspaceTypeForCaptureNote(capture.noteType);
  if (!Array.isArray(workspace[itemType])) workspace[itemType] = [];

  const now = new Date().toLocaleString();
  workspace[itemType].unshift(createProjectWorkspaceItemFromCapture(capture, itemType, now));
  workspace.updatedAt = now;
  project.updatedAt = now;
  saveProjectWorkspaces();
}

function getWorkspaceTypeForCaptureNote(noteType) {
  const typeMap = {
    "Project Note": "notes",
    "Build Log": "buildLogs",
    "Bug / Fix": "bugs",
    "Next Action": "nextSteps",
    "Idea": "brainstorming",
    "Research": "resources",
    "Decision": "notes",
    "Reminder": "nextSteps"
  };

  return typeMap[noteType] || "notes";
}

function createProjectWorkspaceItemFromCapture(capture, itemType, now) {
  const baseItem = {
    id: Date.now().toString() + Math.random().toString(16).slice(2),
    title: capture.title || getFirstLine(capture.details),
    text: "",
    body: "",
    notes: capture.details,
    purpose: "",
    url: capture.detectedUrl || "",
    type: capture.noteType || "Project Note",
    priority: capture.priority || "Medium",
    dueDate: capture.dueDate || "",
    stage: "",
    result: "",
    status: itemType === "nextSteps" ? "Open" : "",
    severity: capture.noteType === "Bug / Fix" ? "Medium" : "",
    date: getTodayDateValue(),
    fixNotes: capture.noteType === "Bug / Fix" ? capture.details : "",
    createdAt: now,
    updatedAt: now
  };

  if (itemType === "notes") {
    baseItem.body = capture.details;
  }

  if (itemType === "brainstorming") {
    baseItem.body = capture.details;
  }

  if (itemType === "buildLogs") {
    baseItem.result = capture.details;
  }

  if (itemType === "resources") {
    baseItem.purpose = capture.details;
    baseItem.type = "Research";
  }

  return baseItem;
}

function createCaptureHistoryItem(capture, destinations) {
  return {
    id: Date.now().toString() + Math.random().toString(16).slice(2),
    title: capture.title,
    bodyPreview: capture.details.slice(0, 180),
    destinations: destinations,
    tags: capture.tags,
    intent: capture.intent,
    createdAt: new Date().toLocaleString()
  };
}

function detectUrl(text) {
  const match = text.match(/https?:\/\/[^\s)]+/i);
  return match ? match[0] : "";
}

function getCaptureDestinationLabel(destination) {
  const destinationMeta = QUICK_CAPTURE_DESTINATIONS.find((item) => item.value === destination);
  return destinationMeta ? destinationMeta.label : getSectionLabel(destination);
}

function combineTitleAndDetails(title, details) {
  if (!details) {
    return title;
  }

  return `${title}\n\n${details}`;
}

function openQuickCapture() {
  quickCaptureModal.classList.remove("hidden");
  quickCaptureModal.setAttribute("aria-hidden", "false");
  applyQuickCaptureIntentDefaults();
  renderRecentCaptures();
  quickCaptureForm.querySelector('[name="title"]').focus();
}

function closeQuickCapture() {
  quickCaptureModal.classList.add("hidden");
  quickCaptureModal.setAttribute("aria-hidden", "true");
  if (quickCapturePreview) {
    quickCapturePreview.classList.add("hidden");
    quickCapturePreview.innerHTML = "";
  }
}

function applyQuickCaptureIntentDefaults() {
  applyQuickCaptureIntentDefaultsForForm(quickCaptureForm);
}

function applyQuickCaptureIntentDefaultsForForm(form) {
  if (!form) {
    return;
  }

  const intent = form.querySelector('[name="captureIntent"]')?.value || "note";
  const defaults = {
    note: ["dailyNote", "archiveLibrary"],
    task: ["actions"],
    prompt: ["library"],
    project: ["projects"],
    research: ["links", "archiveLibrary"],
    reminder: ["scheduler", "reminders"]
  };

  form.querySelectorAll('[name="destinations"]').forEach((checkbox) => {
    checkbox.checked = (defaults[intent] || ["archiveLibrary"]).includes(checkbox.value);
  });
}

function previewQuickCaptureRoutes() {
  previewQuickCaptureRoutesForForm(quickCaptureForm, quickCapturePreview);
}

function previewQuickCaptureRoutesForForm(form, previewTarget) {
  const capture = getQuickCapturePayload(form);

  if (!previewTarget) {
    return;
  }

  previewTarget.classList.remove("hidden");
  previewTarget.innerHTML = `
    <strong>${escapeHTML(capture.title || "Untitled capture")}</strong>
    <span>Intent: ${escapeHTML(capture.intent)}</span>
    <span>Related Project: ${escapeHTML(capture.relatedProject || "None")}</span>
    <span>Note Type: ${escapeHTML(capture.noteType || "Project Note")}</span>
    <span>Routes: ${capture.destinations.length ? escapeHTML(capture.destinations.map(getCaptureDestinationLabel).join(", ")) : "Choose at least one destination"}</span>
    <span>Tags: ${escapeHTML(capture.tags.join(", ") || "None")}</span>
  `;
}

function renderRecentCaptures() {
  if (!recentCapturesList || !recentCapturesCount) {
    return;
  }

  const captures = getRecentCaptureHistory(5);
  recentCapturesCount.textContent = `${captures.length} recent`;
  recentCapturesList.innerHTML = renderCaptureHistoryCards(captures, "modal");
}

function getRecentCaptureHistory(limit = 5) {
  return Array.isArray(appData.captureHistory) ? appData.captureHistory.slice(0, limit) : [];
}

function renderCaptureHistoryCards(captures, context = "page") {
  return captures.length
    ? captures.map((capture) => {
      const firstDestination = Array.isArray(capture.destinations) && capture.destinations.length ? capture.destinations[0] : "";
      const openSection = getCaptureDestinationSection(firstDestination);
      return `
        <article class="recent-capture-card">
          <div>
            <strong>${escapeHTML(capture.title)}</strong>
            <p>${escapeHTML(capture.bodyPreview || "No preview saved.")}</p>
          </div>
          <div class="recent-capture-meta">
            <span>${escapeHTML(capture.createdAt || "")}</span>
            <span>${escapeHTML((capture.destinations || []).map(getCaptureDestinationLabel).join(", "))}</span>
          </div>
          <div class="tag-list">${(capture.tags || []).slice(0, 4).map((tag) => `<span class="tag-pill">${escapeHTML(tag)}</span>`).join("")}</div>
          ${openSection ? `<button class="widget-inline-btn" data-go-section="${escapeHTML(openSection)}" type="button">Open destination</button>` : ""}
        </article>
      `;
    }).join("")
    : `<div class="widget-empty">${context === "page" ? "This is your intake station. Capture once, send it to the right parts of your command center, and keep moving." : "No capture history yet. Save a capture to see recent routes here."}</div>`;
}

function getCaptureDestinationSection(destination) {
  if (destination === "dailyNote") {
    return "dailyLog";
  }

  if (destination === "reminders") {
    return "dashboard";
  }

  return destination || "";
}

function exportBackup() {
  backupMeta.lastBackupAt = new Date().toISOString();
  backupMeta.entriesChangedSinceBackup = countAllSavedItems();
  saveBackupMeta();
  syncCurrentStateToStorage();

  const backupPayload = createBackupPayload();
  const backupText = JSON.stringify(backupPayload, null, 2);
  const backupBlob = new Blob([backupText], { type: "application/json" });
  const backupUrl = URL.createObjectURL(backupBlob);
  const downloadLink = document.createElement("a");
  const dateText = getTodayDateValue();

  downloadLink.href = backupUrl;
  downloadLink.download = `command-center-local-backup-${dateText}.json`;
  downloadLink.click();

  URL.revokeObjectURL(backupUrl);
  buildSettingsPanel();
  renderBackupReminder();
  showToast(`Backup exported: ${backupPayload.summary.keyCount} keys / ${backupPayload.summary.recordCount} records.`);
}

function importBackup(file) {
  if (!file) {
    return;
  }

  const shouldImport = confirm("Importing this backup may replace the current public demo data. Continue?");

  if (!shouldImport) {
    return;
  }

  const reader = new FileReader();

  reader.addEventListener("load", () => {
    try {
      const importedBackup = JSON.parse(reader.result);

      if (!importedBackup || typeof importedBackup !== "object" || Array.isArray(importedBackup)) {
        showImportBackupStatus("Import failed. This does not look like a valid Command Center backup file.");
        return;
      }

      const result = restoreBackupPayload(importedBackup);

      if (!result.ok) {
        showImportBackupStatus(result.message || "Import failed. The backup file could not be restored.");
        return;
      }

      reloadStateFromStorage();
      ensureDataShape();
      showSection("dashboard");
      renderAll();
      showImportBackupStatus(`Import successful. Restored ${result.keyCount} keys / ${result.recordCount} records.`);
      showToast(`Backup imported: ${result.keyCount} keys restored.`);
    } catch (error) {
      showImportBackupStatus("Import failed. Make sure the backup is valid JSON.");
    }
  });

  reader.addEventListener("error", () => {
    showImportBackupStatus("Import failed. The backup file could not be read.");
  });

  reader.readAsText(file);
}

function getBackupSummary() {
  syncCurrentStateToStorage();
  return summarizeBackupStorage(collectBackupStorage());
}

function createBackupPayload() {
  const storage = collectBackupStorage();
  const summary = summarizeBackupStorage(storage);

  return {
    format: BACKUP_FORMAT,
    version: 2,
    exportedAt: new Date().toISOString(),
    summary,
    storage
  };
}

function collectBackupStorage() {
  return BACKUP_STORAGE_KEYS.reduce((storage, key) => {
    const value = localStorage.getItem(key);

    if (value !== null) {
      storage[key] = value;
    }

    return storage;
  }, {});
}

function summarizeBackupStorage(storage) {
  return {
    keyCount: Object.keys(storage).length,
    recordCount: Object.values(storage).reduce((total, value) => total + countBackupRecords(value), 0)
  };
}

function countBackupRecords(rawValue) {
  try {
    return countBackupRecordsForValue(JSON.parse(rawValue));
  } catch (error) {
    return rawValue ? 1 : 0;
  }
}

function countBackupRecordsForValue(value) {
  if (Array.isArray(value)) {
    return value.length;
  }

  if (!value || typeof value !== "object") {
    return value ? 1 : 0;
  }

  return Object.values(value).reduce((total, childValue) => {
    return total + (Array.isArray(childValue) ? childValue.length : countBackupRecordsForValue(childValue));
  }, 0);
}

function restoreBackupPayload(importedBackup) {
  if (importedBackup.format === BACKUP_FORMAT && isPlainObject(importedBackup.storage)) {
    const storageEntries = Object.entries(importedBackup.storage).filter(([key, value]) => {
      return BACKUP_STORAGE_KEYS.includes(key) && typeof value === "string";
    });

    if (!storageEntries.length) {
      return { ok: false, message: "Import failed. The backup did not contain any recognized app storage keys." };
    }

    storageEntries.forEach(([key, value]) => localStorage.setItem(key, value));
    const summary = summarizeBackupStorage(Object.fromEntries(storageEntries));

    return {
      ok: true,
      keyCount: summary.keyCount,
      recordCount: summary.recordCount
    };
  }

  if (looksLikeLegacyAppDataBackup(importedBackup)) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(importedBackup));
    return {
      ok: true,
      keyCount: 1,
      recordCount: countBackupRecordsForValue(importedBackup)
    };
  }

  return { ok: false, message: "Import failed. This file is not a recognized Command Center backup." };
}

function looksLikeLegacyAppDataBackup(importedBackup) {
  return isPlainObject(importedBackup)
    && ["projects", "actions", "library", "dailyNotes", "content", "money", "experiments"].some((key) => Array.isArray(importedBackup[key]));
}

function reloadStateFromStorage() {
  backupMeta = loadBackupMeta();
  appPreferences = loadPreferences();
  controlState = loadControlState();
  dashboardWidgets = loadDashboardWidgets();
  dashboardStatusMeta = loadDashboardStatusMeta();
  dashboardFinancialMeta = loadDashboardFinancialMeta();
  dashboardQueueMeta = loadDashboardQueueMeta();
  journalPanelMeta = loadJournalPanelMeta();
  nextActionsPanelMeta = loadNextActionsPanelMeta();
  moduleConfig = loadModuleConfig();
  promptLibraryPanelMeta = loadPromptLibraryPanelMeta();
  quickCapturePanelMeta = loadQuickCapturePanelMeta();
  projectsPanelMeta = loadProjectsPanelMeta();
  dailyLearningPanelMeta = loadDailyLearningPanelMeta();
  researchPanelMeta = loadResearchPanelMeta();
  automationPanelMeta = loadAutomationPanelMeta();
  moneyLabPanelMeta = loadMoneyLabPanelMeta();
  contentStudioPanelMeta = loadContentStudioPanelMeta();
  customModules = loadCustomModules();
  collapseState = loadCollapseState();
  scheduleItems = loadScheduleItems();
  weeklyGoals = loadWeeklyGoals();
  projectWorkspaces = loadProjectWorkspaces();
  moneyEntries = loadMoneyEntries();
  moneyGoals = loadMoneyGoals();
  moneyBudgets = loadMoneyBudgets();
  moneyBills = loadMoneyBills();
  moneySettings = loadMoneySettings();
  commandNavigationSettings = loadCommandNavigationSettings();
  selectedMoneyMonth = moneySettings.selectedMonth || getLocalMonthValue();
  appData = loadData();
}

function syncCurrentStateToStorage() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(appData));
  localStorage.setItem(BACKUP_META_KEY, JSON.stringify(backupMeta));
  localStorage.setItem(PREFERENCES_KEY, JSON.stringify(appPreferences));
  localStorage.setItem(CONTROL_STORAGE_KEY, JSON.stringify(controlState));
  localStorage.setItem(DASHBOARD_WIDGETS_KEY, JSON.stringify(dashboardWidgets));
  localStorage.setItem(DASHBOARD_STATUS_META_KEY, JSON.stringify(dashboardStatusMeta));
  localStorage.setItem(DASHBOARD_FINANCIAL_META_KEY, JSON.stringify(dashboardFinancialMeta));
  localStorage.setItem(DASHBOARD_QUEUE_META_KEY, JSON.stringify(dashboardQueueMeta));
  localStorage.setItem(COMMAND_NAVIGATION_SETTINGS_KEY, JSON.stringify(commandNavigationSettings));
  localStorage.setItem(JOURNAL_PANEL_META_KEY, JSON.stringify(journalPanelMeta));
  localStorage.setItem(NEXT_ACTIONS_PANEL_META_KEY, JSON.stringify(nextActionsPanelMeta));
  localStorage.setItem(MODULE_CONFIG_KEY, JSON.stringify(moduleConfig));
  localStorage.setItem(PROMPT_LIBRARY_PANEL_META_KEY, JSON.stringify(promptLibraryPanelMeta));
  localStorage.setItem(QUICK_CAPTURE_PANEL_META_KEY, JSON.stringify(quickCapturePanelMeta));
  localStorage.setItem(PROJECTS_PANEL_META_KEY, JSON.stringify(projectsPanelMeta));
  localStorage.setItem(DAILY_LEARNING_PANEL_META_KEY, JSON.stringify(dailyLearningPanelMeta));
  localStorage.setItem(RESEARCH_PANEL_META_KEY, JSON.stringify(researchPanelMeta));
  localStorage.setItem(AUTOMATION_PANEL_META_KEY, JSON.stringify(automationPanelMeta));
  localStorage.setItem(MONEY_LAB_PANEL_META_KEY, JSON.stringify(moneyLabPanelMeta));
  localStorage.setItem(CONTENT_STUDIO_PANEL_META_KEY, JSON.stringify(contentStudioPanelMeta));
  localStorage.setItem(CUSTOM_MODULES_KEY, JSON.stringify(customModules));
  localStorage.setItem(COLLAPSE_STATE_KEY, JSON.stringify(collapseState));
  localStorage.setItem(SCHEDULE_ITEMS_KEY, JSON.stringify(scheduleItems));
  localStorage.setItem(WEEKLY_GOALS_KEY, JSON.stringify(weeklyGoals));
  localStorage.setItem(PROJECT_WORKSPACES_KEY, JSON.stringify(projectWorkspaces));
  localStorage.setItem(MONEY_ENTRIES_KEY, JSON.stringify(moneyEntries));
  localStorage.setItem(MONEY_GOALS_KEY, JSON.stringify(moneyGoals));
  localStorage.setItem(MONEY_BUDGETS_KEY, JSON.stringify(moneyBudgets));
  localStorage.setItem(MONEY_BILLS_KEY, JSON.stringify(moneyBills));
  localStorage.setItem(MONEY_SETTINGS_KEY, JSON.stringify(moneySettings));
}

function showImportBackupStatus(message) {
  const status = document.querySelector("#importBackupStatus");

  if (status) {
    status.textContent = message;
  }

  alert(message);
}

function clearAllData() {
  const confirmation = prompt("Type RESET to restore the public demo sample data.");

  if (confirmation !== "RESET") {
    return;
  }

  BACKUP_STORAGE_KEYS.forEach((key) => localStorage.removeItem(key));
  clearLegacyPrivateStorage();
  backupMeta = loadBackupMeta();
  appPreferences = loadPreferences();
  controlState = loadControlState();
  dashboardWidgets = loadDashboardWidgets();
  dashboardStatusMeta = loadDashboardStatusMeta();
  dashboardFinancialMeta = loadDashboardFinancialMeta();
  dashboardQueueMeta = loadDashboardQueueMeta();
  journalPanelMeta = loadJournalPanelMeta();
  nextActionsPanelMeta = loadNextActionsPanelMeta();
  moduleConfig = loadModuleConfig();
  promptLibraryPanelMeta = loadPromptLibraryPanelMeta();
  quickCapturePanelMeta = loadQuickCapturePanelMeta();
  projectsPanelMeta = loadProjectsPanelMeta();
  dailyLearningPanelMeta = loadDailyLearningPanelMeta();
  researchPanelMeta = loadResearchPanelMeta();
  automationPanelMeta = loadAutomationPanelMeta();
  moneyLabPanelMeta = loadMoneyLabPanelMeta();
  contentStudioPanelMeta = loadContentStudioPanelMeta();
  customModules = loadCustomModules();
  collapseState = loadCollapseState();
  scheduleItems = loadScheduleItems();
  weeklyGoals = loadWeeklyGoals();
  projectWorkspaces = loadProjectWorkspaces();
  moneyEntries = loadMoneyEntries();
  moneyGoals = loadMoneyGoals();
  moneyBudgets = loadMoneyBudgets();
  moneyBills = loadMoneyBills();
  moneySettings = loadMoneySettings();
  selectedMoneyMonth = moneySettings.selectedMonth || getLocalMonthValue();
  appData = loadData();
  ensureDataShape();
  showSection("dashboard");
  renderAll();
}

function saveAppPreferences() {
  appPreferences = {
    landingSection: document.querySelector("#prefLandingSection").value,
    dashboardDensity: document.querySelector("#prefDashboardDensity").value,
    defaultSort: document.querySelector("#prefDefaultSort").value,
    showBackupReminder: document.querySelector("#prefShowBackupReminder").checked
  };

  savePreferences();
  renderAll();
  showToast("Preferences saved.");
}

function addDailyLog(form) {
  const formData = new FormData(form);
  const dailyLog = createDailyLog({
    date: formData.get("date"),
    focus: formData.get("focus").trim(),
    learned: formData.get("learned").trim(),
    built: formData.get("built").trim(),
    confused: formData.get("confused").trim(),
    remember: formData.get("remember").trim(),
    nextSteps: formData.get("nextSteps").trim()
  });

  appData.dailyLogs.unshift(dailyLog);
  saveData();
  form.reset();
  form.querySelector('[name="date"]').value = getTodayDateValue();
  renderAll();
}

function deleteEntry(sectionKey, entryId) {
  appData[sectionKey] = appData[sectionKey].filter((entry) => entry.id !== entryId);

  if (editingEntry && editingEntry.id === entryId) {
    editingEntry = null;
  }

  if (editingProjectId === entryId) {
    editingProjectId = null;
  }

  if (editingTaskId === entryId) {
    editingTaskId = null;
  }

  if (editingContentId === entryId) {
    editingContentId = null;
  }

  if (editingMoneyId === entryId) {
    editingMoneyId = null;
  }

  if (editingExperimentId === entryId) {
    editingExperimentId = null;
  }

  if (editingPipelineId === entryId) {
    editingPipelineId = null;
  }

  if (editingResourceId === entryId) {
    editingResourceId = null;
  }

  saveData();
  renderAll();
}

function startEditingEntry(sectionKey, entryId) {
  editingEntry = {
    section: sectionKey,
    id: entryId
  };

  renderAll();
}

function cancelEditingEntry() {
  editingEntry = null;
  renderAll();
}

// Save the edited text back into the matching section entry.
function saveEditedEntry(sectionKey, entryId, newText, newTags) {
  const entry = appData[sectionKey].find((item) => item.id === entryId);

  if (!entry || !newText.trim()) {
    return;
  }

  entry.text = newText.trim();
  entry.tags = parseTags(newTags);
  const categoryInput = document.querySelector(`[data-save-edit-section="${sectionKey}"][data-save-edit-id="${entryId}"]`)?.closest(".entry-card")?.querySelector(".edit-category-input");
  if (categoryInput) {
    entry.category = categoryInput.value;
  }
  editingEntry = null;
  saveData();
  renderAll();
}

function startEditingProject(projectId) {
  editingProjectId = projectId;
  renderAll();
}

function cancelEditingProject() {
  editingProjectId = null;
  renderAll();
}

function saveEditedProject(projectId, card) {
  const project = appData.projects.find((item) => item.id === projectId);

  if (!project) {
    return;
  }

  const nameInput = card.querySelector('[name="editName"]');

  if (!nameInput.value.trim()) {
    return;
  }

  project.name = nameInput.value.trim();
  project.status = card.querySelector('[name="editStatus"]').value;
  project.priority = card.querySelector('[name="editPriority"]').value;
  project.description = card.querySelector('[name="editDescription"]').value.trim();
  project.nextAction = card.querySelector('[name="editNextAction"]').value.trim();
  project.notes = card.querySelector('[name="editNotes"]').value.trim();
  project.tags = parseTags(card.querySelector('[name="editTags"]').value);

  editingProjectId = null;
  saveData();
  renderAll();
}

function toggleProgressLogs(projectId) {
  openProgressProjectId = openProgressProjectId === projectId ? null : projectId;
  editingProgressLogId = null;
  renderProjects();
}

function addProgressLog(projectId, form) {
  const project = appData.projects.find((item) => item.id === projectId);

  if (!project) {
    return;
  }

  const formData = new FormData(form);
  const title = formData.get("title").trim();

  if (!title) {
    return;
  }

  project.progressLogs.unshift(createProgressLog({
    date: formData.get("date"),
    updateType: formData.get("updateType"),
    title: title,
    notes: formData.get("notes").trim()
  }));

  saveData();
  form.reset();
  form.querySelector('[name="date"]').value = getTodayDateValue();
  renderProjects();
}

function startEditingProgressLog(logId) {
  editingProgressLogId = logId;
  renderProjects();
}

function cancelEditingProgressLog() {
  editingProgressLogId = null;
  renderProjects();
}

function saveEditedProgressLog(projectId, logId, card) {
  const project = appData.projects.find((item) => item.id === projectId);
  const log = project ? project.progressLogs.find((item) => item.id === logId) : null;

  if (!log) {
    return;
  }

  const titleInput = card.querySelector('[name="editLogTitle"]');

  if (!titleInput.value.trim()) {
    return;
  }

  log.date = card.querySelector('[name="editLogDate"]').value;
  log.updateType = card.querySelector('[name="editLogType"]').value;
  log.title = titleInput.value.trim();
  log.notes = card.querySelector('[name="editLogNotes"]').value.trim();

  editingProgressLogId = null;
  saveData();
  renderProjects();
}

function deleteProgressLog(projectId, logId) {
  const project = appData.projects.find((item) => item.id === projectId);

  if (!project) {
    return;
  }

  project.progressLogs = project.progressLogs.filter((log) => log.id !== logId);

  if (editingProgressLogId === logId) {
    editingProgressLogId = null;
  }

  saveData();
  renderProjects();
}

function saveCurrentMission() {
  appData.currentMission = {
    activeProject: document.querySelector("#missionActiveProject").value.trim(),
    lastActiveStep: document.querySelector("#missionLastStep").value.trim(),
    nextRecommendedAction: document.querySelector("#missionNextAction").value.trim(),
    reminders: document.querySelector("#missionReminders").value.trim()
  };

  saveData();
  renderAll();
  showToast("Current Mission saved.");
}

function addCurrentMissionToLog() {
  const mission = appData.currentMission;

  if (!mission.activeProject && !mission.lastActiveStep && !mission.nextRecommendedAction && !mission.reminders) {
    showToast("Save a Current Mission before adding it to the log.");
    return;
  }

  appData.missionLogs.unshift(createMissionLog({
    date: getTodayDateValue(),
    project: mission.activeProject,
    doing: mission.lastActiveStep,
    leftOff: mission.lastActiveStep,
    nextStep: mission.nextRecommendedAction,
    reminder: mission.reminders
  }));

  saveData();
  renderAll();
  showToast("Current Mission added to Mission Log.");
}

function addMissionLog(form) {
  const formData = new FormData(form);

  appData.missionLogs.unshift(createMissionLog({
    date: formData.get("date"),
    project: formData.get("project").trim(),
    doing: formData.get("doing").trim(),
    leftOff: formData.get("leftOff").trim(),
    nextStep: formData.get("nextStep").trim(),
    reminder: formData.get("reminder").trim()
  }));

  saveData();
  renderAll();
}

function startEditingMissionLog(logId) {
  editingMissionLogId = logId;
  renderAll();
}

function cancelEditingMissionLog() {
  editingMissionLogId = null;
  renderAll();
}

function saveEditedMissionLog(logId, card) {
  const log = appData.missionLogs.find((item) => item.id === logId);

  if (!log) {
    return;
  }

  log.date = card.querySelector('[name="editMissionDate"]').value;
  log.project = card.querySelector('[name="editMissionProject"]').value.trim();
  log.doing = card.querySelector('[name="editMissionDoing"]').value.trim();
  log.leftOff = card.querySelector('[name="editMissionLeftOff"]').value.trim();
  log.nextStep = card.querySelector('[name="editMissionNextStep"]').value.trim();
  log.reminder = card.querySelector('[name="editMissionReminder"]').value.trim();

  editingMissionLogId = null;
  saveData();
  renderAll();
}

function deleteMissionLog(logId) {
  appData.missionLogs = appData.missionLogs.filter((log) => log.id !== logId);
  saveData();
  renderAll();
}

function startEditingTask(taskId) {
  editingTaskId = taskId;
  renderAll();
}

function openTaskEditor(taskId) {
  editingTaskId = taskId;
  showSection("actions");
}

function cancelEditingTask() {
  editingTaskId = null;
  renderAll();
}

function saveEditedTask(taskId, card) {
  const task = appData.actions.find((item) => item.id === taskId);

  if (!task) {
    return;
  }

  const titleInput = card.querySelector('[name="editTaskTitle"]');

  if (!titleInput.value.trim()) {
    return;
  }

  task.title = titleInput.value.trim();
  task.relatedProject = card.querySelector('[name="editRelatedProject"]').value.trim();
  task.priority = card.querySelector('[name="editTaskPriority"]').value;
  task.dueDate = card.querySelector('[name="editDueDate"]').value;
  task.notes = card.querySelector('[name="editTaskNotes"]').value.trim();
  task.tags = parseTags(card.querySelector('[name="editTaskTags"]').value);
  task.done = card.querySelector('[name="editTaskDone"]').value === "true";

  editingTaskId = null;
  saveData();
  renderAll();
}

function startEditingContentIdea(contentId) {
  editingContentId = contentId;
  renderAll();
}

function cancelEditingContentIdea() {
  editingContentId = null;
  renderAll();
}

function saveEditedContentIdea(contentId, card) {
  const contentIdea = appData.content.find((item) => item.id === contentId);

  if (!contentIdea) {
    return;
  }

  const titleInput = card.querySelector('[name="editContentTitle"]');

  if (!titleInput.value.trim()) {
    return;
  }

  contentIdea.title = titleInput.value.trim();
  contentIdea.contentType = card.querySelector('[name="editContentType"]').value;
  contentIdea.platform = card.querySelector('[name="editContentPlatform"]').value.trim();
  contentIdea.status = card.querySelector('[name="editContentStatus"]').value;
  contentIdea.hook = card.querySelector('[name="editContentHook"]').value.trim();
  contentIdea.outline = card.querySelector('[name="editContentOutline"]').value.trim();
  contentIdea.relatedProject = card.querySelector('[name="editContentProject"]').value.trim();
  contentIdea.tags = parseTags(card.querySelector('[name="editContentTags"]').value);

  editingContentId = null;
  saveData();
  renderAll();
}

function startEditingMoneyIdea(moneyId) {
  editingMoneyId = moneyId;
  renderAll();
}

function cancelEditingMoneyIdea() {
  editingMoneyId = null;
  renderAll();
}

function saveEditedMoneyIdea(moneyId, card) {
  const moneyIdea = appData.money.find((item) => item.id === moneyId);

  if (!moneyIdea) {
    return;
  }

  const titleInput = card.querySelector('[name="editMoneyTitle"]');

  if (!titleInput.value.trim()) {
    return;
  }

  moneyIdea.title = titleInput.value.trim();
  moneyIdea.type = card.querySelector('[name="editMoneyType"]').value;
  moneyIdea.status = card.querySelector('[name="editMoneyStatus"]').value;
  moneyIdea.difficulty = card.querySelector('[name="editMoneyDifficulty"]').value;
  moneyIdea.potential = card.querySelector('[name="editMoneyPotential"]').value;
  moneyIdea.audience = card.querySelector('[name="editMoneyAudience"]')?.value.trim() || "";
  moneyIdea.offer = card.querySelector('[name="editMoneyOffer"]')?.value.trim() || "";
  moneyIdea.firstStep = card.querySelector('[name="editMoneyFirstStep"]').value.trim();
  moneyIdea.notes = card.querySelector('[name="editMoneyNotes"]').value.trim();
  moneyIdea.relatedProject = card.querySelector('[name="editMoneyProject"]').value.trim();
  moneyIdea.relatedContentIdea = card.querySelector('[name="editMoneyContent"]').value.trim();
  moneyIdea.tags = parseTags(card.querySelector('[name="editMoneyTags"]').value);
  moneyIdea.updatedAt = new Date().toLocaleString();

  editingMoneyId = null;
  saveData();
  renderAll();
}

function startEditingExperiment(experimentId) {
  editingExperimentId = experimentId;
  renderAll();
}

function cancelEditingExperiment() {
  editingExperimentId = null;
  renderAll();
}

function saveEditedExperiment(experimentId, card) {
  const experiment = appData.experiments.find((item) => item.id === experimentId);

  if (!experiment) {
    return;
  }

  const nameInput = card.querySelector('[name="editExperimentName"]');

  if (!nameInput.value.trim()) {
    return;
  }

  experiment.name = nameInput.value.trim();
  experiment.date = card.querySelector('[name="editExperimentDate"]').value;
  experiment.toolUsed = card.querySelector('[name="editToolUsed"]').value;
  experiment.promptUsed = card.querySelector('[name="editPromptUsed"]').value.trim();
  experiment.goal = card.querySelector('[name="editGoal"]').value.trim();
  experiment.result = card.querySelector('[name="editResult"]').value.trim();
  experiment.worked = card.querySelector('[name="editWorked"]').value.trim();
  experiment.failed = card.querySelector('[name="editFailed"]').value.trim();
  experiment.lesson = card.querySelector('[name="editLesson"]').value.trim();
  experiment.nextStep = card.querySelector('[name="editNextStep"]').value.trim();
  experiment.relatedProject = card.querySelector('[name="editExperimentProject"]').value.trim();
  experiment.tags = parseTags(card.querySelector('[name="editExperimentTags"]').value);

  editingExperimentId = null;
  saveData();
  renderAll();
}

function startEditingPipelineItem(pipelineId) {
  editingPipelineId = pipelineId;
  renderAll();
}

function cancelEditingPipelineItem() {
  editingPipelineId = null;
  renderAll();
}

function saveEditedPipelineItem(pipelineId, card) {
  const item = appData.websitePipeline.find((pipelineItem) => pipelineItem.id === pipelineId);

  if (!item) {
    return;
  }

  const titleInput = card.querySelector('[name="editPipelineTitle"]');

  if (!titleInput.value.trim()) {
    return;
  }

  item.title = titleInput.value.trim();
  item.sourceType = card.querySelector('[name="editPipelineSourceType"]').value;
  item.contentFormat = card.querySelector('[name="editPipelineContentFormat"]').value;
  item.status = card.querySelector('[name="editPipelineStatus"]').value;
  item.mainIdea = card.querySelector('[name="editPipelineMainIdea"]').value.trim();
  item.draftNotes = card.querySelector('[name="editPipelineDraftNotes"]').value.trim();
  item.relatedProject = card.querySelector('[name="editPipelineProject"]').value.trim();
  item.relatedAiLibraryNote = card.querySelector('[name="editPipelineLibraryNote"]').value.trim();
  item.relatedContentIdea = card.querySelector('[name="editPipelineContentIdea"]').value.trim();
  item.tags = parseTags(card.querySelector('[name="editPipelineTags"]').value);

  editingPipelineId = null;
  saveData();
  renderAll();
}

function startEditingResource(resourceId) {
  editingResourceId = resourceId;
  renderAll();
}

function cancelEditingResource() {
  editingResourceId = null;
  renderAll();
}

function saveEditedResource(resourceId, card) {
  const resource = appData.links.find((item) => item.id === resourceId);

  if (!resource) {
    return;
  }

  const titleInput = card.querySelector('[name="editResourceTitle"]');

  if (!titleInput.value.trim()) {
    return;
  }

  resource.title = titleInput.value.trim();
  resource.url = card.querySelector('[name="editResourceUrl"]').value.trim();
  resource.category = card.querySelector('[name="editResourceCategory"]').value;
  resource.description = card.querySelector('[name="editResourceDescription"]').value.trim();
  resource.relatedProject = card.querySelector('[name="editResourceProject"]').value.trim();
  resource.tags = parseTags(card.querySelector('[name="editResourceTags"]').value);

  editingResourceId = null;
  saveData();
  renderAll();
}

function startEditingDailyLog(logId) {
  editingDailyLogId = logId;
  renderAll();
}

function cancelEditingDailyLog() {
  editingDailyLogId = null;
  renderAll();
}

function saveEditedDailyLog(logId, card) {
  const log = appData.dailyLogs.find((item) => item.id === logId);

  if (!log) {
    return;
  }

  log.date = card.querySelector('[name="editLogDate"]').value;
  log.focus = card.querySelector('[name="editLogFocus"]').value.trim();
  log.learned = card.querySelector('[name="editLogLearned"]').value.trim();
  log.built = card.querySelector('[name="editLogBuilt"]').value.trim();
  log.confused = card.querySelector('[name="editLogConfused"]').value.trim();
  log.remember = card.querySelector('[name="editLogRemember"]').value.trim();
  log.nextSteps = card.querySelector('[name="editLogNextSteps"]').value.trim();

  editingDailyLogId = null;
  saveData();
  renderAll();
}

function deleteDailyLog(logId) {
  appData.dailyLogs = appData.dailyLogs.filter((log) => log.id !== logId);

  if (editingDailyLogId === logId) {
    editingDailyLogId = null;
  }

  saveData();
  renderAll();
}

function toggleDone(entryId) {
  const action = appData.actions.find((entry) => entry.id === entryId);

  if (action) {
    action.done = !action.done;
    saveData();
    renderAll();
  }
}

function togglePinned(sectionKey, entryId) {
  const entry = appData[sectionKey].find((item) => item.id === entryId);

  if (entry) {
    entry.pinned = !entry.pinned;
    saveData();
    renderAll();
  }
}

function getFilteredEntries(sectionKey) {
  const searchTerm = searchInput.value.trim().toLowerCase();
  const selectedTag = tagFilter.value.toLowerCase();
  const controls = getSectionControls(sectionKey);

  return appData[sectionKey].filter((entry) => {
    const entryTags = Array.isArray(entry.tags) ? entry.tags : [];
    const entryText = [
      entry.title,
      entry.body,
      entry.content,
      entry.note,
      entry.text,
      entry.description,
      entry.summary,
      entry.details,
      entry.notes
    ].filter(Boolean).join(" ");
    const matchesSearch = !searchTerm
      || entryText.toLowerCase().includes(searchTerm)
      || String(entry.category || "").toLowerCase().includes(searchTerm)
      || entryTags.some((tag) => tag.toLowerCase().includes(searchTerm));
    const matchesTag = !selectedTag || entryTags.some((tag) => tag.toLowerCase() === selectedTag);

    return matchesSearch && matchesTag;
  }).sort((firstEntry, secondEntry) => sortBasicItems(firstEntry, secondEntry, controls.sort || appPreferences.defaultSort));
}

function getFilteredProjects() {
  const searchTerm = searchInput.value.trim().toLowerCase();
  const selectedTag = tagFilter.value.toLowerCase();

  return appData.projects.filter((project) => {
    const projectTags = Array.isArray(project.tags) ? project.tags : [];
    const searchableText = [
      project.name,
      project.status,
      project.priority,
      project.description,
      project.nextAction,
      project.notes
    ].join(" ").toLowerCase();

    const matchesSearch = !searchTerm
      || searchableText.includes(searchTerm)
      || projectTags.some((tag) => tag.toLowerCase().includes(searchTerm));
    const matchesTag = !selectedTag || projectTags.some((tag) => tag.toLowerCase() === selectedTag);

    return matchesSearch && matchesTag;
  }).sort((firstProject, secondProject) => {
    if (firstProject.pinned === secondProject.pinned) {
      return 0;
    }

    return firstProject.pinned ? -1 : 1;
  });
}

function getFilteredTasks() {
  const searchTerm = searchInput.value.trim().toLowerCase();
  const selectedTag = tagFilter.value.toLowerCase();
  const controls = getSectionControls("actions");

  return appData.actions.filter((task) => {
    const taskTags = Array.isArray(task.tags) ? task.tags : [];
    const searchableText = [
      task.title,
      task.relatedProject,
      task.priority,
      task.dueDate,
      task.notes,
      task.done ? "done" : "not done"
    ].join(" ").toLowerCase();

    const matchesSearch = !searchTerm
      || searchableText.includes(searchTerm)
      || taskTags.some((tag) => tag.toLowerCase().includes(searchTerm));
    const matchesTag = !selectedTag || taskTags.some((tag) => tag.toLowerCase() === selectedTag);
    const matchesPriority = !controls.priority || task.priority === controls.priority;
    const matchesStatus = !controls.status
      || (controls.status === "Done" && task.done)
      || (controls.status === "Not Done" && !task.done);

    return matchesSearch && matchesTag && matchesPriority && matchesStatus;
  }).sort((firstTask, secondTask) => sortStructuredItems(firstTask, secondTask, controls.sort || appPreferences.defaultSort, "title"));
}

function getFilteredContentIdeas() {
  const searchTerm = searchInput.value.trim().toLowerCase();
  const selectedTag = tagFilter.value.toLowerCase();
  const controls = getSectionControls("content");

  return appData.content.filter((contentIdea) => {
    const contentTags = Array.isArray(contentIdea.tags) ? contentIdea.tags : [];
    const searchableText = [
      contentIdea.title,
      contentIdea.contentType,
      contentIdea.platform,
      contentIdea.status,
      contentIdea.hook,
      contentIdea.outline,
      contentIdea.relatedProject
    ].join(" ").toLowerCase();

    const matchesSearch = !searchTerm
      || searchableText.includes(searchTerm)
      || contentTags.some((tag) => tag.toLowerCase().includes(searchTerm));
    const matchesTag = !selectedTag || contentTags.some((tag) => tag.toLowerCase() === selectedTag);
    const matchesStatus = !controls.status || contentIdea.status === controls.status;
    const matchesType = !controls.type || contentIdea.contentType === controls.type;

    return matchesSearch && matchesTag && matchesStatus && matchesType;
  }).sort((firstIdea, secondIdea) => sortStructuredItems(firstIdea, secondIdea, controls.sort || appPreferences.defaultSort, "title"));
}

function getFilteredMoneyIdeas() {
  const searchTerm = searchInput.value.trim().toLowerCase();
  const selectedTag = tagFilter.value.toLowerCase();
  const controls = getSectionControls("money");

  return appData.money.filter((moneyIdea) => {
    const moneyTags = Array.isArray(moneyIdea.tags) ? moneyIdea.tags : [];
    const searchableText = [
      moneyIdea.title,
      moneyIdea.type,
      moneyIdea.status,
      moneyIdea.difficulty,
      moneyIdea.potential,
      moneyIdea.audience,
      moneyIdea.offer,
      moneyIdea.firstStep,
      moneyIdea.notes,
      moneyIdea.relatedProject,
      moneyIdea.relatedContentIdea
    ].join(" ").toLowerCase();

    const matchesSearch = !searchTerm
      || searchableText.includes(searchTerm)
      || moneyTags.some((tag) => tag.toLowerCase().includes(searchTerm));
    const matchesTag = !selectedTag || moneyTags.some((tag) => tag.toLowerCase() === selectedTag);
    const matchesStatus = !controls.status || moneyIdea.status === controls.status;
    const matchesType = !controls.type || moneyIdea.type === controls.type;

    return matchesSearch && matchesTag && matchesStatus && matchesType;
  }).sort((firstIdea, secondIdea) => sortStructuredItems(firstIdea, secondIdea, controls.sort || appPreferences.defaultSort, "title"));
}

function getFilteredExperiments() {
  const searchTerm = searchInput.value.trim().toLowerCase();
  const selectedTag = tagFilter.value.toLowerCase();
  const controls = getSectionControls("experiments");

  return appData.experiments.filter((experiment) => {
    const experimentTags = Array.isArray(experiment.tags) ? experiment.tags : [];
    const searchableText = [
      experiment.name,
      experiment.date,
      experiment.toolUsed,
      experiment.promptUsed,
      experiment.goal,
      experiment.result,
      experiment.worked,
      experiment.failed,
      experiment.lesson,
      experiment.nextStep,
      experiment.relatedProject
    ].join(" ").toLowerCase();

    const matchesSearch = !searchTerm
      || searchableText.includes(searchTerm)
      || experimentTags.some((tag) => tag.toLowerCase().includes(searchTerm));
    const matchesTag = !selectedTag || experimentTags.some((tag) => tag.toLowerCase() === selectedTag);
    const matchesType = !controls.type || experiment.toolUsed === controls.type;

    return matchesSearch && matchesTag && matchesType;
  }).sort((firstExperiment, secondExperiment) => sortStructuredItems(firstExperiment, secondExperiment, controls.sort || appPreferences.defaultSort, "name"));
}

function getFilteredPipelineItems() {
  const searchTerm = searchInput.value.trim().toLowerCase();
  const selectedTag = tagFilter.value.toLowerCase();
  const controls = getSectionControls("websitePipeline");

  return appData.websitePipeline.filter((item) => {
    const itemTags = Array.isArray(item.tags) ? item.tags : [];
    const searchableText = [
      item.title,
      item.sourceType,
      item.contentFormat,
      item.status,
      item.mainIdea,
      item.draftNotes,
      item.relatedProject,
      item.relatedAiLibraryNote,
      item.relatedContentIdea
    ].join(" ").toLowerCase();

    const matchesSearch = !searchTerm
      || searchableText.includes(searchTerm)
      || itemTags.some((tag) => tag.toLowerCase().includes(searchTerm));
    const matchesTag = !selectedTag || itemTags.some((tag) => tag.toLowerCase() === selectedTag);
    const matchesStatus = !controls.status || item.status === controls.status;
    const matchesType = !controls.type || item.sourceType === controls.type;

    return matchesSearch && matchesTag && matchesStatus && matchesType;
  }).sort((firstItem, secondItem) => sortStructuredItems(firstItem, secondItem, controls.sort || appPreferences.defaultSort, "title"));
}

function getFilteredResources() {
  const searchTerm = searchInput.value.trim().toLowerCase();
  const selectedTag = tagFilter.value.toLowerCase();
  const controls = getSectionControls("links");

  return appData.links.filter((resource) => {
    const resourceTags = Array.isArray(resource.tags) ? resource.tags : [];
    const searchableText = [
      resource.title,
      resource.url,
      resource.category,
      resource.description,
      resource.relatedProject
    ].join(" ").toLowerCase();

    const matchesSearch = !searchTerm
      || searchableText.includes(searchTerm)
      || resourceTags.some((tag) => tag.toLowerCase().includes(searchTerm));
    const matchesTag = !selectedTag || resourceTags.some((tag) => tag.toLowerCase() === selectedTag);
    const matchesType = !controls.type || resource.category === controls.type;
    const matchesResourceFilter = matchesResearchFilter(resource, resourceFilter);

    return matchesSearch && matchesTag && matchesType && matchesResourceFilter;
  }).sort((firstResource, secondResource) => sortStructuredItems(firstResource, secondResource, controls.sort || appPreferences.defaultSort, "title"));
}

function matchesResearchFilter(resource, filter) {
  if (!filter || filter === "all") return true;
  const sourceType = getResearchSourceType(resource).toLowerCase();
  const status = getResearchStatus(resource).toLowerCase();
  const text = getResourceSearchText(resource);

  if (filter === "github") return sourceType === "github" || text.includes("github");
  if (filter === "tools") return ["tool", "ai tool"].includes(sourceType) || text.includes("tool") || text.includes("automation");
  if (filter === "learning") return sourceType === "learning" || text.includes("learning") || text.includes("tutorial") || text.includes("guide");
  if (filter === "build") return status === "implement later" || text.includes("build") || text.includes("codex") || text.includes("app idea");
  if (filter === "project") return Boolean(String(resource.relatedProject || "").trim());
  if (filter === "favorites") return resource.pinned === true;
  return true;
}

function getFilteredDailyLogs() {
  const searchTerm = searchInput.value.trim().toLowerCase();
  const controls = getSectionControls("dailyLog");

  return appData.dailyLogs.filter((log) => {
    const searchableText = [
      log.date,
      log.focus,
      log.learned,
      log.built,
      log.confused,
      log.remember,
      log.nextSteps
    ].join(" ").toLowerCase();

    return !searchTerm || searchableText.includes(searchTerm);
  }).sort((firstLog, secondLog) => {
    if (controls.sort === "oldest") {
      return firstLog.date.localeCompare(secondLog.date);
    }

    if (controls.sort === "title") {
      return formatDateForDisplay(firstLog.date).localeCompare(formatDateForDisplay(secondLog.date));
    }

    return secondLog.date.localeCompare(firstLog.date);
  });
}

function renderArchiveLibraryPage() {
  renderArchiveLibraryStats();
  renderArchiveLibraryPanels();
  renderArchiveLibraryChips();
  renderArchiveLibraryCards();
}

function renderQuickCapturePage() {
  renderQuickCaptureStats();
  renderQuickCapturePanels();
  renderQuickCaptureHistory();
  const pageForm = document.querySelector("#quickCapturePageForm");
  if (pageForm && !pageForm.dataset.defaultsApplied) {
    applyQuickCaptureIntentDefaultsForForm(pageForm);
    pageForm.dataset.defaultsApplied = "true";
  }
  applyCollapseState();
}

function renderQuickCaptureStats() {
  const history = Array.isArray(appData.captureHistory) ? appData.captureHistory : [];
  const weekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
  const weekCount = history.filter((capture) => {
    const time = new Date(capture.createdAt).getTime();
    return !Number.isNaN(time) && time >= weekAgo;
  }).length;
  const destinationCounts = getCaptureDestinationCounts(history);
  const topDestination = Object.entries(destinationCounts).sort((a, b) => b[1] - a[1])[0];

  setText("#captureWeekCount", weekCount);
  setText("#captureHistoryCount", history.length);
  setText("#captureTopDestination", topDestination ? getCaptureDestinationLabel(topDestination[0]) : "None");
  setText("#captureDestinationCount", QUICK_CAPTURE_DESTINATIONS.length);
}

function getCaptureDestinationCounts(history) {
  return history.reduce((counts, capture) => {
    (capture.destinations || []).forEach((destination) => {
      counts[destination] = (counts[destination] || 0) + 1;
    });
    return counts;
  }, {});
}

function getQuickCapturePanels() {
  return DEFAULT_QUICK_CAPTURE_PANELS.map((panel) => {
    const override = isPlainObject(quickCapturePanelMeta.overrides[panel.id]) ? quickCapturePanelMeta.overrides[panel.id] : {};
    return {
      ...panel,
      title: typeof override.title === "string" && override.title.trim() ? override.title.trim() : panel.title,
      description: typeof override.description === "string" && override.description.trim() ? override.description.trim() : panel.description,
      icon: typeof override.icon === "string" && override.icon.trim() ? override.icon.trim() : panel.icon
    };
  });
}

function renderQuickCapturePanels() {
  const target = document.querySelector("#quickCapturePanels");

  if (!target) {
    return;
  }

  target.innerHTML = getQuickCapturePanels().map(renderQuickCapturePanel).join("");
}

function renderQuickCapturePanel(panel) {
  const collapseId = `quickCapture:panel:${panel.id}`;
  const summary = getQuickCapturePanelSummary(panel.id);
  const body = getQuickCapturePanelBody(panel.id);
  const isCollapsed = collapseState[collapseId] === true;

  return `
    <article class="library-command-card quick-capture-info-panel collapsible-section" data-collapse-id="${escapeHTML(collapseId)}">
      <div class="prompt-panel-header collapse-header">
        <div>
          <p class="eyebrow">${escapeHTML(panel.icon)} ${escapeHTML(panel.title)}</p>
          <h3>${escapeHTML(panel.description)}</h3>
          <span>${escapeHTML(summary)}</span>
        </div>
        <div class="prompt-panel-actions">
          <button class="app-card-edit" data-edit-capture-panel="${escapeHTML(panel.id)}" type="button">Edit</button>
          <button class="collapse-toggle" data-collapse-toggle="${escapeHTML(collapseId)}" type="button">${isCollapsed ? "Expand" : "Collapse"}</button>
        </div>
      </div>
      ${body}
    </article>
  `;
}

function getQuickCapturePanelSummary(panelId) {
  const history = Array.isArray(appData.captureHistory) ? appData.captureHistory : [];
  const intentCounts = getCaptureIntentCounts(history);

  if (panelId === "recent") return `${Math.min(history.length, 3)} recent`;
  if (panelId === "destinations") return `${QUICK_CAPTURE_DESTINATIONS.length} supported`;
  if (panelId === "types") return `${Object.keys(intentCounts).length || 9} intents`;
  if (panelId === "routes") return "6 routes";
  if (panelId === "review") return `${getReviewLaterCaptures().length} to review`;
  if (panelId === "multi") return `${history.filter((capture) => (capture.destinations || []).length > 1).length} multi-save`;
  return "Ready";
}

function getQuickCapturePanelBody(panelId) {
  const history = Array.isArray(appData.captureHistory) ? appData.captureHistory : [];

  if (panelId === "recent") {
    return `<div class="quick-panel-list">${renderCaptureMiniItems(history.slice(0, 3))}</div>`;
  }

  if (panelId === "destinations") {
    const counts = getCaptureDestinationCounts(history);
    return `<div class="quick-destination-grid">${QUICK_CAPTURE_DESTINATIONS.map((destination) => `
      <button data-go-section="${escapeHTML(destination.section)}" type="button">
        <strong>${escapeHTML(destination.label)}</strong>
        <span>${counts[destination.value] || 0} captures</span>
      </button>
    `).join("")}</div>`;
  }

  if (panelId === "types") {
    const counts = getCaptureIntentCounts(history);
    return `<div class="quick-route-list">${["note", "task", "prompt", "codex", "content", "project", "research", "reminder", "journal"].map((intent) => `
      <span><strong>${escapeHTML(getCaptureIntentLabel(intent))}</strong><em>${counts[intent] || 0}</em></span>
    `).join("")}</div>`;
  }

  if (panelId === "routes") {
    return `<div class="quick-route-list quick-route-buttons">
      <button data-quick-route="lesson" type="button"><strong>Lesson</strong><em>Daily Notes + Library</em></button>
      <button data-quick-route="research" type="button"><strong>Research</strong><em>Useful Links + Library</em></button>
      <button data-quick-route="build" type="button"><strong>Build</strong><em>Projects + Next Actions</em></button>
      <button data-quick-route="automation" type="button"><strong>Automation</strong><em>Automation Ideas</em></button>
      <button data-quick-route="reminder" type="button"><strong>Reminder</strong><em>Dashboard Reminders</em></button>
    </div>`;
  }

  if (panelId === "review") {
    return `<div class="quick-panel-list">${renderCaptureMiniItems(getReviewLaterCaptures().slice(0, 3))}</div>`;
  }

  if (panelId === "multi") {
    return `<div class="quick-panel-list">${renderCaptureMiniItems(history.filter((capture) => (capture.destinations || []).length > 1).slice(0, 3))}</div>`;
  }

  return `<div class="widget-empty">No panel data yet.</div>`;
}

function getCaptureIntentCounts(history) {
  return history.reduce((counts, capture) => {
    const intent = capture.intent || "note";
    counts[intent] = (counts[intent] || 0) + 1;
    return counts;
  }, {});
}

function getCaptureIntentLabel(intent) {
  const labels = {
    note: "Note / Lesson",
    task: "Task",
    prompt: "Prompt",
    codex: "Codex Task",
    content: "Content Idea",
    project: "Project Update",
    research: "Research Link",
    reminder: "Reminder",
    journal: "Journal Entry"
  };
  return labels[intent] || intent;
}

function getReviewLaterCaptures() {
  return (appData.captureHistory || []).filter((capture) => {
    const text = `${capture.title || ""} ${capture.bodyPreview || ""} ${(capture.tags || []).join(" ")}`.toLowerCase();
    return text.includes("later") || text.includes("review") || text.includes("unsorted");
  });
}

function renderCaptureMiniItems(captures) {
  return captures.length
    ? captures.map((capture) => `<article><strong>${escapeHTML(capture.title)}</strong><span>${escapeHTML((capture.destinations || []).map(getCaptureDestinationLabel).join(", ") || "No destination")}</span></article>`).join("")
    : `<div class="widget-empty">No captures here yet. Use Quick Capture to add one.</div>`;
}

function renderQuickCaptureHistory() {
  const list = document.querySelector("#quickCaptureHistoryList");

  if (!list) {
    return;
  }

  const captures = getRecentCaptureHistory(12);
  setText("#captureHistoryVisibleCount", `${captures.length} visible`);
  list.innerHTML = renderCaptureHistoryCards(captures, "page");
}


function applyQuickCaptureRoute(routeName) {
  const routeMap = {
    lesson: { intent: "note", destinations: ["dailyNote", "archiveLibrary"] },
    build: { intent: "project", destinations: ["projects", "actions"] },
    research: { intent: "research", destinations: ["links", "archiveLibrary"] },
    automation: { intent: "project", destinations: ["ideas"] },
    reminder: { intent: "reminder", destinations: ["scheduler", "reminders"] }
  };
  const route = routeMap[routeName];
  const form = document.querySelector("#quickCapturePageForm") || quickCaptureForm;

  if (!route || !form) {
    return;
  }

  const intentSelect = form.querySelector('[name="captureIntent"]');
  if (intentSelect) {
    intentSelect.value = route.intent;
  }

  form.querySelectorAll('[name="destinations"]').forEach((checkbox) => {
    checkbox.checked = route.destinations.includes(checkbox.value);
  });

  const preview = form.querySelector("[data-capture-preview]") || quickCapturePreview;
  previewQuickCaptureRoutesForForm(form, preview);
  showToast(`Quick route selected: ${getCaptureIntentLabel(route.intent)}.`);
}

function editQuickCapturePanel(panelId) {
  const panel = getQuickCapturePanels().find((item) => item.id === panelId);

  if (!panel) {
    return;
  }

  const title = prompt("Panel title", panel.title);
  if (title === null) return;

  const description = prompt("Panel description", panel.description);
  if (description === null) return;

  const icon = prompt("Icon / symbol", panel.icon || "▤");
  if (icon === null) return;

  quickCapturePanelMeta.overrides[panelId] = {
    ...(quickCapturePanelMeta.overrides[panelId] || {}),
    title: title.trim() || panel.title,
    description: description.trim() || panel.description,
    icon: icon.trim() || panel.icon || "▤"
  };

  saveQuickCapturePanelMeta();
  renderAll();
  showToast("Quick Capture panel updated.");
}

function renderPromptLibraryPage() {
  renderPromptLibraryStats();
  renderPromptHandoffPanel();
  renderPromptLibraryPanels();
  renderPromptCategoryChips();
  renderPromptLibraryCards();
  applyCollapseState();
}

function renderPromptLibraryStats() {
  const entries = appData.library || [];
  const allTags = new Set();

  entries.forEach((entry) => {
    const tags = Array.isArray(entry.tags) ? entry.tags : parseTags(String(entry.tags || ""));
    tags.forEach((tag) => allTags.add(tag));
  });

  setText("#promptTotalCount", entries.length);
  setText("#promptCodexCount", entries.filter((entry) => itemMatchesWords(entry, ["codex"])).length);
  setText("#promptPinnedCount", entries.filter((entry) => entry.pinned).length);
  setText("#promptTagCount", allTags.size);
}

function renderPromptLibraryPanels() {
  const target = document.querySelector("#promptCommandPanels");

  if (!target) {
    return;
  }

  const panels = getPromptLibraryPanels();

  target.innerHTML = `
    ${panels.map(renderPromptCommandPanel).join("")}
    <article class="library-command-card prompt-panel-card add-prompt-panel-card">
      <div class="prompt-panel-header">
        <div>
          <p class="eyebrow">Custom Panel</p>
          <h3>Add Prompt Panel</h3>
        </div>
        <button class="app-card-edit" data-add-prompt-panel="true" type="button">Add</button>
      </div>
      <p>Create a custom prompt shelf by title, description, icon, and matching tags.</p>
    </article>
  `;
}

function getPromptEntriesByWords(entries, words) {
  return entries.filter((entry) => itemMatchesWords(entry, words)).slice(0, 3);
}

function getPromptLibraryPanels() {
  const defaultPanels = DEFAULT_PROMPT_LIBRARY_PANELS.map((panel) => applyPromptPanelMeta(panel, true));
  const customPanels = (promptLibraryPanelMeta.custom || []).map((panel) => applyPromptPanelMeta(panel, false));

  return [...defaultPanels, ...customPanels];
}

function applyPromptPanelMeta(panel, required) {
  const override = isPlainObject(promptLibraryPanelMeta.overrides[panel.id]) ? promptLibraryPanelMeta.overrides[panel.id] : {};
  const matchWords = Array.isArray(override.matchWords)
    ? override.matchWords
    : Array.isArray(panel.matchWords)
      ? panel.matchWords
      : [];

  return {
    ...panel,
    title: typeof override.title === "string" && override.title.trim() ? override.title.trim() : panel.title,
    description: typeof override.description === "string" && override.description.trim() ? override.description.trim() : panel.description,
    icon: typeof override.icon === "string" && override.icon.trim() ? override.icon.trim() : panel.icon,
    matchWords: matchWords,
    pinnedOnly: typeof override.pinnedOnly === "boolean" ? override.pinnedOnly : panel.pinnedOnly === true,
    required: required === true
  };
}

function getPromptPanelEntries(panel) {
  const entries = appData.library || [];

  if (panel.pinnedOnly) {
    return entries.filter((entry) => entry.pinned).slice(0, 3);
  }

  if (!Array.isArray(panel.matchWords) || panel.matchWords.length === 0) {
    return entries.slice(0, 3);
  }

  return getPromptEntriesByWords(entries, panel.matchWords);
}

function renderPromptCommandPanel(panel) {
  const entries = getPromptPanelEntries(panel);
  const collapseId = `promptLibrary:panel:${panel.id}`;
  const isCollapsed = collapseState[collapseId] === true;
  const items = entries.length
    ? entries.map((entry) => `<li><strong>${escapeHTML(getFirstLine(entry.text))}</strong><span>${escapeHTML(getPromptCategoryFromEntry(entry))}</span></li>`).join("")
    : `<li class="library-panel-empty">No prompts here yet. Save or tag prompts to fill this panel.</li>`;

  return `
    <article class="library-command-card prompt-panel-card collapsible-section" data-collapse-id="${escapeHTML(collapseId)}">
      <div class="prompt-panel-header collapse-header">
        <div>
          <p class="eyebrow">${escapeHTML(panel.icon || "▰")} ${escapeHTML(panel.title)}</p>
          <h3>${escapeHTML(panel.description)}</h3>
          <span>${entries.length} match${entries.length === 1 ? "" : "es"}</span>
        </div>
        <div class="prompt-panel-actions">
          <button class="app-card-edit" data-edit-prompt-panel="${escapeHTML(panel.id)}" type="button">Edit</button>
          <button class="collapse-toggle" data-collapse-toggle="${escapeHTML(collapseId)}" type="button">${isCollapsed ? "Expand" : "Collapse"}</button>
        </div>
      </div>
      <ul>${items}</ul>
    </article>
  `;
}

function renderPromptHandoffPanel() {
  const target = document.querySelector("#promptHandoffPanel");

  if (!target) {
    return;
  }

  const panel = applyPromptPanelMeta(DEFAULT_PROMPT_HANDOFF_PANEL, true);
  const collapseId = `promptLibrary:panel:${panel.id}`;
  const isCollapsed = collapseState[collapseId] === true;

  target.closest(".prompt-handoff-panel").dataset.collapseId = collapseId;
  target.closest(".prompt-handoff-panel").classList.add("collapsible-section");
  target.innerHTML = `
    <div class="prompt-panel-header collapse-header">
      <div>
        <p class="eyebrow">${escapeHTML(panel.icon || "↗")} ${escapeHTML(panel.title)}</p>
        <h3>${escapeHTML(panel.description)}</h3>
        <span>4-step handoff</span>
      </div>
      <div class="prompt-panel-actions">
        <button class="app-card-edit" data-edit-prompt-panel="${escapeHTML(panel.id)}" type="button">Edit</button>
        <button class="collapse-toggle" data-collapse-toggle="${escapeHTML(collapseId)}" type="button">${isCollapsed ? "Expand" : "Collapse"}</button>
      </div>
    </div>
    <ol>
      <li><strong>Save</strong><span>Store the reusable prompt with tags and context.</span></li>
      <li><strong>Handoff</strong><span>Create a Next Action when the prompt is ready to run.</span></li>
      <li><strong>Test</strong><span>Track result, failure, and next step in Projects or Next Actions.</span></li>
      <li><strong>Learn</strong><span>Convert outcomes into lessons or improved prompt versions.</span></li>
    </ol>
  `;
}

function getPromptPanelById(panelId) {
  if (panelId === DEFAULT_PROMPT_HANDOFF_PANEL.id) {
    return applyPromptPanelMeta(DEFAULT_PROMPT_HANDOFF_PANEL, true);
  }

  return getPromptLibraryPanels().find((panel) => panel.id === panelId);
}

function editPromptPanel(panelId) {
  const panel = getPromptPanelById(panelId);

  if (!panel) {
    return;
  }

  const title = prompt("Panel title", panel.title);
  if (title === null) return;

  const description = prompt("Panel description", panel.description);
  if (description === null) return;

  const icon = prompt("Icon / symbol", panel.icon || "▰");
  if (icon === null) return;

  const matchWords = prompt("Match words or tags, comma-separated", (panel.matchWords || []).join(", "));
  if (matchWords === null) return;

  promptLibraryPanelMeta.overrides[panelId] = {
    ...(promptLibraryPanelMeta.overrides[panelId] || {}),
    title: title.trim() || panel.title,
    description: description.trim() || panel.description,
    icon: icon.trim() || panel.icon || "▰",
    matchWords: parseTags(matchWords)
  };

  savePromptLibraryPanelMeta();
  renderAll();
  showToast("Prompt panel updated.");
}

function addCustomPromptPanel() {
  const title = prompt("Custom panel title", "Custom Prompt Panel");
  if (!title || !title.trim()) return;

  const description = prompt("Panel description", "Prompts matching this custom shelf.") || "";
  const icon = prompt("Icon / symbol", "▰") || "▰";
  const matchWords = prompt("Match words or tags, comma-separated", "prompt") || "prompt";

  promptLibraryPanelMeta.custom.push({
    id: `custom-${Date.now().toString()}-${Math.random().toString(16).slice(2)}`,
    title: title.trim(),
    description: description.trim() || "Custom prompt panel.",
    icon: icon.trim() || "▰",
    matchWords: parseTags(matchWords),
    pinnedOnly: false
  });

  savePromptLibraryPanelMeta();
  renderAll();
  showToast("Custom prompt panel added.");
}

function renderPromptCategoryChips() {
  const target = document.querySelector("#promptCategoryChips");

  if (!target) {
    return;
  }

  const counts = getPromptCategoryCounts();
  const chips = ["All", ...PROMPT_CATEGORIES].map((category) => {
    const value = category === "All" ? "" : category;
    const isActive = promptCategoryFilter === value;
    const count = category === "All" ? appData.library.length : (counts[category] || 0);

    return `<button class="${isActive ? "active" : ""}" data-prompt-category-filter="${escapeHTML(value)}" type="button">${escapeHTML(category)} <span>${count}</span></button>`;
  });

  target.innerHTML = chips.join("");
}

function getPromptCategoryCounts() {
  return (appData.library || []).reduce((counts, entry) => {
    const category = getPromptCategoryFromEntry(entry);
    counts[category] = (counts[category] || 0) + 1;
    return counts;
  }, {});
}

function getPromptCategoryFromEntry(entry) {
  if (entry.category && PROMPT_CATEGORIES.includes(entry.category)) {
    return entry.category;
  }

  const text = `${entry.text || ""} ${(entry.tags || []).join(" ")}`.toLowerCase();
  if (text.includes("codex")) return "Codex";
  if (text.includes("research") || text.includes("github") || text.includes("repo")) return "Research";
  if (text.includes("content") || text.includes("hook") || text.includes("youtube") || text.includes("post")) return "Content";
  if (text.includes("automation") || text.includes("workflow") || text.includes("agent")) return "Automation";
  if (text.includes("website") || text.includes("landing") || text.includes("portfolio")) return "Website";
  if (text.includes("learning") || text.includes("study") || text.includes("lesson")) return "Learning";
  if (text.includes("chatgpt") || text.includes("prompt")) return "ChatGPT";
  return entry.category || "Other";
}

function renderPromptLibraryCards() {
  const list = document.querySelector(`[data-list="library"]`);

  if (!list) {
    return;
  }

  const entries = getFilteredEntries("library").filter((entry) => {
    return !promptCategoryFilter || getPromptCategoryFromEntry(entry) === promptCategoryFilter;
  });

  setText("#promptVisibleCount", `${entries.length} visible`);

  if (entries.length === 0) {
    list.innerHTML = `
      <div class="empty-state library-empty-state">
        <strong>This is your reusable AI command shelf.</strong>
        <p>Save prompts you want to reuse, improve, or send to Codex.</p>
        <button class="secondary-btn" data-sidebar-paste-note="true" type="button">Open Quick Capture</button>
      </div>
    `;
    return;
  }

  list.innerHTML = entries.map(renderPromptLibraryCard).join("");
}

function renderPromptLibraryCard(entry) {
  const isEditing = editingEntry && editingEntry.section === "library" && editingEntry.id === entry.id;
  const entryTags = Array.isArray(entry.tags) ? entry.tags : [];
  const category = getPromptCategoryFromEntry(entry);
  const pinButtonText = entry.pinned ? "Unpin" : "Pin";
  const title = getFirstLine(entry.text);
  const preview = getLibraryPreview(entry);
  const tagDisplay = entryTags.length > 0
    ? `<div class="tag-list">${entryTags.map((tag) => `<span class="tag-pill">${escapeHTML(tag)}</span>`).join("")}</div>`
    : `<div class="tag-list"><span class="tag-pill">Untagged</span></div>`;

  if (isEditing) {
    return `
      <article class="entry-card library-knowledge-card prompt-command-card is-expanded" data-prompt-entry-id="${entry.id}">
        <div class="library-card-top">
          <span class="library-category-pill">${escapeHTML(category)}</span>
          ${entry.pinned ? `<span class="pin-label">Favorite</span>` : ""}
        </div>
        <textarea class="edit-entry-input" rows="8">${escapeHTML(entry.text)}</textarea>
        <div class="library-edit-row">
          <select class="edit-category-input">${PROMPT_CATEGORIES.map((item) => `<option ${item === category ? "selected" : ""}>${item}</option>`).join("")}</select>
          <input class="edit-tag-input" type="text" value="${escapeHTML(entryTags.join(", "))}" placeholder="Tags: Prompt, Codex, Website">
        </div>
        <div class="entry-actions">
          <button class="save-edit-btn" data-save-edit-section="library" data-save-edit-id="${entry.id}">Save Edit</button>
          <button class="cancel-edit-btn" data-cancel-edit="true">Cancel</button>
        </div>
      </article>
    `;
  }

  return `
    <article class="entry-card library-knowledge-card prompt-command-card ${entry.pinned ? "pinned" : ""}">
      <div class="library-card-top">
        <span class="library-category-pill">${escapeHTML(category)}</span>
        ${entry.pinned ? `<span class="pin-label">Favorite</span>` : ""}
      </div>
      <h3>${escapeHTML(title)}</h3>
      <p>${escapeHTML(preview)}</p>
      ${tagDisplay}
      <div class="entry-meta">Added ${escapeHTML(entry.createdAt || "Unknown date")}</div>
      <div class="entry-actions">
        <button class="pin-btn" data-pin-section="library" data-pin-id="${entry.id}">${pinButtonText}</button>
        <button class="secondary-btn" data-copy-prompt-id="${entry.id}" type="button">Copy Prompt</button>
        <button class="secondary-btn" data-create-action-from-prompt-id="${entry.id}" type="button">Create Next Action</button>
        <button class="edit-btn" data-edit-section="library" data-edit-id="${entry.id}">Edit</button>
        ${renderConvertControl("library", entry.id)}
        <button class="delete-btn" data-delete-section="library" data-delete-id="${entry.id}">Delete</button>
      </div>
    </article>
  `;
}

function renderArchiveLibraryStats() {
  const entries = getArchiveLibraryRenderItems();
  const allTags = new Set();

  entries.forEach((item) => {
    const tags = getEntryTags(item.entry);
    tags.forEach((tag) => allTags.add(tag));
  });

  const recentCount = entries.filter((item) => {
    const createdTime = new Date(item.entry.createdAt).getTime();
    return !Number.isNaN(createdTime) && Date.now() - createdTime <= 7 * 24 * 60 * 60 * 1000;
  }).length;

  setText("#libraryTotalCount", entries.length);
  setText("#libraryPinnedCount", entries.filter((item) => item.entry.pinned).length);
  setText("#libraryRecentCount", recentCount);
  setText("#libraryTagCount", allTags.size);
}

function setText(selector, value) {
  const target = document.querySelector(selector);
  if (target) {
    target.textContent = value;
  }
}

function renderArchiveLibraryPanels() {
  const target = document.querySelector("#libraryCommandPanels");

  if (!target) {
    return;
  }

  const entries = getArchiveLibraryRenderItems();
  const panels = [
    createLibraryPanel("Recent Saves", "Newest knowledge captured for long-term reuse.", getLibraryRecentEntries(entries)),
    createLibraryPanel("Pinned Knowledge", "Favorite references and lessons you want close at hand.", entries.filter((item) => item.entry.pinned).slice(0, 3)),
    createLibraryPanel("Lessons Learned", "Saved lessons, build notes, and repeatable takeaways.", getLibraryEntriesByWords(entries, ["lesson", "learned", "build"])),
    createLibraryPanel("Workflows", "Reusable systems, processes, and operating patterns.", getLibraryEntriesByWords(entries, ["workflow", "system", "process"])),
    createLibraryPanel("Research Discoveries", "References, tools, links, and research worth keeping.", getLibraryEntriesByWords(entries, ["research", "reference", "tool", "resource"])),
    createLibraryPanel("Ideas Worth Revisiting", "Ideas and app concepts that may become future work.", getLibraryEntriesByWords(entries, ["idea", "app", "later"]))
  ];

  target.innerHTML = panels.map(renderLibraryCommandPanel).join("");
}

function createLibraryPanel(title, description, entries) {
  return {
    title,
    description,
    entries: entries.slice(0, 3)
  };
}

function renderLibraryCommandPanel(panel) {
  const items = panel.entries.length
    ? panel.entries.map((item) => {
      const note = normalizeArchiveLibraryEntry(item.entry, item.index, item.sourceSection);
      return `
        <li>
          <strong>${escapeHTML(note.title)}</strong>
          <span>${escapeHTML(note.category)}</span>
          <button class="text-link-btn library-panel-open" data-open-library-ref="${escapeHTML(note.ref)}" type="button">Open</button>
        </li>
      `;
    }).join("")
    : `<li class="library-panel-empty">No matching items yet.</li>`;

  return `
    <article class="library-command-card">
      <div>
        <p class="eyebrow">${escapeHTML(panel.title)}</p>
        <h3>${escapeHTML(panel.description)}</h3>
      </div>
      <ul>${items}</ul>
    </article>
  `;
}

function getLibraryRecentEntries(entries) {
  return [...entries].sort((firstEntry, secondEntry) => {
    return compareDates(secondEntry.entry.createdAt, firstEntry.entry.createdAt);
  }).slice(0, 3);
}

function getLibraryEntriesByWords(entries, words) {
  return entries.filter((item) => itemMatchesWords(item.entry, words)).slice(0, 3);
}

function renderArchiveLibraryChips() {
  const target = document.querySelector("#libraryCategoryChips");

  if (!target) {
    return;
  }

  const entries = getArchiveLibraryRenderItems();
  const counts = getLibraryCategoryCounts(entries);
  const chips = ["All", ...LIBRARY_CATEGORIES].map((category) => {
    const value = category === "All" ? "" : category;
    const isActive = libraryCategoryFilter === value;
    const count = category === "All" ? entries.length : (counts[category] || 0);

    return `<button class="${isActive ? "active" : ""}" data-library-category-filter="${escapeHTML(value)}" type="button">${escapeHTML(category)} <span>${count}</span></button>`;
  });

  target.innerHTML = chips.join("");
}

function getLibraryCategoryCounts(entries = getArchiveLibraryRenderItems()) {
  return entries.reduce((counts, item) => {
    const entry = item.entry || item;
    const category = getLibraryCategoryFromEntry(entry);
    counts[category] = (counts[category] || 0) + 1;
    return counts;
  }, {});
}

function getLibraryCategoryFromEntry(entry) {
  if (!isPlainObject(entry)) {
    entry = { text: String(entry || "") };
  }

  if (entry.category && LIBRARY_CATEGORIES.includes(entry.category)) {
    return entry.category;
  }

  const text = [
    entry.title,
    entry.body,
    entry.content,
    entry.note,
    entry.text,
    entry.description,
    entry.summary,
    entry.details,
    entry.notes,
    Array.isArray(entry.tags) ? entry.tags.join(" ") : entry.tags
  ].filter(Boolean).join(" ").toLowerCase();
  if (text.includes("workflow") || text.includes("system") || text.includes("process")) return "Workflows";
  if (text.includes("research") || text.includes("discovery")) return "Research";
  if (text.includes("reference") || text.includes("resource") || text.includes("link")) return "References";
  if (text.includes("build") || text.includes("codex") || text.includes("app")) return "Build Notes";
  if (text.includes("tool")) return "Tools";
  if (text.includes("idea")) return "Ideas";
  if (text.includes("lesson") || text.includes("learned")) return "Lessons";
  return entry.category || "Other";
}

function renderArchiveLibraryCards() {
  const list = document.querySelector(`[data-list="archiveLibrary"]`);

  if (!list) {
    return;
  }

  const entries = getFilteredArchiveLibraryItems().filter((item) => {
    return !libraryCategoryFilter || getLibraryCategoryFromEntry(item.entry) === libraryCategoryFilter;
  });

  setText("#libraryVisibleCount", `${entries.length} visible`);

  if (entries.length === 0) {
    list.innerHTML = `
      <div class="empty-state library-empty-state">
        <strong>This is your long-term brain.</strong>
        <p>Save lessons, workflows, useful references, and reusable ideas here.</p>
        <button class="secondary-btn" data-sidebar-paste-note="true" type="button">Open Quick Capture</button>
      </div>
    `;
    return;
  }

  list.innerHTML = entries.map(renderArchiveLibraryCard).join("");
}

function getArchiveLibraryRenderItems() {
  const archiveEntries = Array.isArray(appData.archiveLibrary) ? appData.archiveLibrary : [];
  const promptEntries = Array.isArray(appData.library) ? appData.library : [];
  const items = archiveEntries.map((entry, index) => ({
    entry,
    index,
    sourceSection: "archiveLibrary",
    readOnlyFallback: false
  }));

  if (!shouldShowPromptLibraryFallback(archiveEntries, promptEntries)) {
    return items;
  }

  return [
    ...items,
    ...promptEntries.map((entry, index) => ({
      entry,
      index,
      sourceSection: "library",
      readOnlyFallback: true
    }))
  ];
}

function shouldShowPromptLibraryFallback(archiveEntries, promptEntries) {
  if (!Array.isArray(promptEntries) || promptEntries.length === 0) {
    return false;
  }

  if (!Array.isArray(archiveEntries) || archiveEntries.length === 0) {
    return true;
  }

  return archiveEntries.length === 1 && isStarterArchiveLibraryEntry(archiveEntries[0]);
}

function isStarterArchiveLibraryEntry(entry) {
  const text = getLibraryEntryFullText(entry).toLowerCase();
  return text.includes("reusable knowledge: keep long-term lessons, resources, workflows, and build notes here");
}

function getFilteredArchiveLibraryItems() {
  const searchTerm = searchInput.value.trim().toLowerCase();
  const selectedTag = tagFilter.value.toLowerCase();
  const controls = getSectionControls("archiveLibrary");

  return getArchiveLibraryRenderItems().filter((item) => {
    const entryTags = getEntryTags(item.entry);
    const entryText = getLibraryEntrySearchText(item.entry);
    const entry = isPlainObject(item.entry) ? item.entry : { text: String(item.entry || "") };
    const matchesSearch = !searchTerm
      || entryText.toLowerCase().includes(searchTerm)
      || String(entry.category || "").toLowerCase().includes(searchTerm)
      || entryTags.some((tag) => tag.toLowerCase().includes(searchTerm));
    const matchesTag = !selectedTag || entryTags.some((tag) => tag.toLowerCase() === selectedTag);

    return matchesSearch && matchesTag;
  }).sort((firstItem, secondItem) => sortBasicItems(firstItem.entry, secondItem.entry, controls.sort || appPreferences.defaultSort));
}

function getEntryTags(entry) {
  if (!isPlainObject(entry)) {
    entry = { text: String(entry || "") };
  }

  return Array.isArray(entry.tags) ? entry.tags : parseTags(String(entry.tags || ""));
}

function getLibraryEntryTextParts(entry) {
  const note = isPlainObject(entry) ? entry : { text: String(entry || "") };
  const textFields = ["body", "content", "note", "text", "description", "summary", "details", "notes"];
  const seen = new Set();

  return textFields
    .map((field) => note[field])
    .map((value) => String(value || "").trim())
    .filter(Boolean)
    .filter((value) => {
      const key = value.toLowerCase();
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
}

function getLibraryEntryFullText(entry) {
  const note = isPlainObject(entry) ? entry : { text: String(entry || "") };
  const title = String(note.title || note.name || note.heading || "").trim();
  const body = getLibraryEntryTextParts(note).join("\n\n");
  return body || title;
}

function getLibraryEntrySearchText(entry) {
  const note = isPlainObject(entry) ? entry : { text: String(entry || "") };
  return [
    note.title,
    note.name,
    note.heading,
    getLibraryEntryFullText(note),
    Array.isArray(note.tags) ? note.tags.join(" ") : note.tags
  ].filter(Boolean).join(" ");
}

function normalizeArchiveLibraryEntry(entry, index = -1, sourceSection = "archiveLibrary") {
  const note = isPlainObject(entry) ? entry : { text: String(entry || "") };
  const explicitTitle = String(note.title || note.name || note.heading || "").trim();
  const fullText = getLibraryEntryFullText(note);
  const lines = fullText.split("\n").map((line) => line.trim()).filter(Boolean);
  const title = explicitTitle || lines[0] || "Untitled Library Note";
  const body = explicitTitle ? fullText : (lines.length > 1 ? lines.slice(1).join("\n") : fullText);
  const category = getLibraryCategoryFromEntry(note);
  const tags = getEntryTags(note);
  const ref = getArchiveLibraryEntryRef(note, index, sourceSection);

  return {
    ref,
    id: note.id || "",
    title,
    body: body || fullText || title,
    fullText: fullText || body || title,
    preview: getLibraryPreview(note),
    category,
    tags,
    source: note.source || note.origin || note.from || (sourceSection === "library" ? "Prompt Library" : ""),
    relatedProject: note.relatedProject || note.project || "",
    createdAt: note.createdAt || note.created || note.date || "",
    updatedAt: note.updatedAt || note.updated || "",
    link: note.url || note.link || note.originalLink || extractFirstUrl(fullText),
    pinned: note.pinned === true,
    raw: note
  };
}

function getArchiveLibraryEntryRef(entry, index = -1, sourceSection = "archiveLibrary") {
  if (sourceSection === "library") {
    if (entry && entry.id) {
      return `library-id:${entry.id}`;
    }

    return `library:${index}`;
  }

  if (entry && entry.id) {
    return `id:${entry.id}`;
  }

  const sourceIndex = index >= 0 ? index : (appData.archiveLibrary || []).indexOf(entry);
  return `archiveLibrary:${sourceIndex}`;
}

function findArchiveLibraryEntryByRef(entryRef) {
  const ref = String(entryRef || "");

  if (ref.startsWith("id:")) {
    const id = ref.slice(3);
    const index = (appData.archiveLibrary || []).findIndex((entry) => entry && entry.id === id);
    return index >= 0 ? { entry: appData.archiveLibrary[index], index, sourceSection: "archiveLibrary", readOnlyFallback: false } : null;
  }

  if (ref.startsWith("archiveLibrary:")) {
    const index = Number(ref.slice("archiveLibrary:".length));
    const entry = Number.isInteger(index) ? (appData.archiveLibrary || [])[index] : null;
    return entry ? { entry, index, sourceSection: "archiveLibrary", readOnlyFallback: false } : null;
  }

  if (ref.startsWith("library-id:")) {
    const id = ref.slice("library-id:".length);
    const index = (appData.library || []).findIndex((entry) => entry && entry.id === id);
    return index >= 0 ? { entry: appData.library[index], index, sourceSection: "library", readOnlyFallback: true } : null;
  }

  if (ref.startsWith("library:")) {
    const index = Number(ref.slice("library:".length));
    const entry = Number.isInteger(index) ? (appData.library || [])[index] : null;
    return entry ? { entry, index, sourceSection: "library", readOnlyFallback: true } : null;
  }

  return null;
}

function openArchiveLibraryEntry(entryRef) {
  const result = findArchiveLibraryEntryByRef(entryRef);

  if (!result || !libraryDetailModal || !libraryDetailBody || !libraryDetailTitle) {
    showToast("Library note could not be opened.");
    return;
  }

  const note = normalizeArchiveLibraryEntry(result.entry, result.index, result.sourceSection);
  const metaItems = [
    note.category ? `Category: ${note.category}` : "",
    note.source ? `Source: ${note.source}` : "",
    note.relatedProject ? `Project: ${note.relatedProject}` : "",
    note.createdAt ? `Created: ${note.createdAt}` : "",
    note.updatedAt ? `Updated: ${note.updatedAt}` : ""
  ].filter(Boolean);
  const tagMarkup = note.tags.length
    ? `<div class="tag-list">${note.tags.map((tag) => `<span class="tag-pill">${escapeHTML(tag)}</span>`).join("")}</div>`
    : "";
  const editDeleteMarkup = note.id && !result.readOnlyFallback ? `
    <button class="edit-btn" data-edit-section="archiveLibrary" data-edit-id="${escapeHTML(note.id)}" type="button">Edit</button>
    <button class="delete-btn" data-delete-section="archiveLibrary" data-delete-id="${escapeHTML(note.id)}" type="button">Delete</button>
  ` : "";

  libraryDetailTitle.textContent = note.title;
  if (libraryDetailEyebrow) {
    libraryDetailEyebrow.textContent = note.category || "Library";
  }
  libraryDetailBody.innerHTML = `
    <div class="library-detail-meta">
      ${metaItems.map((item) => `<span>${escapeHTML(item)}</span>`).join("") || `<span>No metadata saved</span>`}
    </div>
    ${tagMarkup}
    ${note.link ? `<p class="library-detail-link"><a href="${escapeHTML(normalizeUrl(note.link))}" target="_blank" rel="noopener noreferrer">${escapeHTML(note.link)}</a></p>` : ""}
    <div class="library-detail-content">${escapeHTML(note.body || note.fullText || "No note content saved.")}</div>
    <div class="entry-actions library-detail-actions">
      ${editDeleteMarkup}
      ${result.readOnlyFallback ? "" : `<button class="secondary-btn" data-copy-library-id="${escapeHTML(note.id)}" type="button" ${note.id ? "" : "disabled"}>Copy</button>`}
    </div>
  `;
  libraryDetailModal.classList.remove("hidden");
  libraryDetailModal.setAttribute("aria-hidden", "false");
}

function closeLibraryDetail() {
  if (!libraryDetailModal) {
    return;
  }

  libraryDetailModal.classList.add("hidden");
  libraryDetailModal.setAttribute("aria-hidden", "true");
  if (libraryDetailBody) {
    libraryDetailBody.innerHTML = "";
  }
}

function renderArchiveLibraryCard(item) {
  const entry = item.entry || item;
  const sourceIndex = typeof item.index === "number" ? item.index : (appData.archiveLibrary || []).indexOf(entry);
  const sourceSection = item.sourceSection || "archiveLibrary";
  const readOnlyFallback = item.readOnlyFallback === true;
  const isEditing = !readOnlyFallback && editingEntry && editingEntry.section === "archiveLibrary" && editingEntry.id === entry.id;
  const note = normalizeArchiveLibraryEntry(entry, sourceIndex, sourceSection);
  const entryTags = note.tags;
  const category = note.category;
  const pinButtonText = entry.pinned ? "Unpin" : "Pin";
  const title = note.title;
  const preview = note.preview;
  const tagDisplay = entryTags.length > 0
    ? `<div class="tag-list">${entryTags.map((tag) => `<span class="tag-pill">${escapeHTML(tag)}</span>`).join("")}</div>`
    : `<div class="tag-list"><span class="tag-pill">Untagged</span></div>`;

  if (isEditing) {
    return `
      <article class="entry-card library-knowledge-card is-expanded" data-library-entry-id="${entry.id}">
        <div class="library-card-top">
          <span class="library-category-pill">${escapeHTML(category)}</span>
          ${entry.pinned ? `<span class="pin-label">Pinned</span>` : ""}
        </div>
        <textarea class="edit-entry-input" rows="7">${escapeHTML(note.fullText)}</textarea>
        <div class="library-edit-row">
          <select class="edit-category-input">${LIBRARY_CATEGORIES.map((item) => `<option ${item === category ? "selected" : ""}>${item}</option>`).join("")}</select>
          <input class="edit-tag-input" type="text" value="${escapeHTML(entryTags.join(", "))}" placeholder="Tags: Lesson, Build, Reference">
        </div>
        <div class="entry-actions">
          <button class="save-edit-btn" data-save-edit-section="archiveLibrary" data-save-edit-id="${entry.id}">Save Edit</button>
          <button class="cancel-edit-btn" data-cancel-edit="true">Cancel</button>
        </div>
      </article>
    `;
  }

  return `
    <article class="entry-card library-knowledge-card ${entry.pinned ? "pinned" : ""}">
      <div class="library-card-top">
        <span class="library-category-pill">${escapeHTML(category)}</span>
        ${entry.pinned ? `<span class="pin-label">Pinned</span>` : ""}
      </div>
      <h3>${escapeHTML(title)}</h3>
      <p>${escapeHTML(preview)}</p>
      ${tagDisplay}
      <div class="entry-meta">Added ${escapeHTML(entry.createdAt || "Unknown date")}</div>
      <div class="entry-actions">
        <button class="secondary-btn" data-open-library-ref="${escapeHTML(note.ref)}" type="button">View Full Note</button>
        ${note.id && !readOnlyFallback ? `<button class="pin-btn" data-pin-section="archiveLibrary" data-pin-id="${escapeHTML(note.id)}">${pinButtonText}</button>` : ""}
        ${note.id && !readOnlyFallback ? `<button class="edit-btn" data-edit-section="archiveLibrary" data-edit-id="${escapeHTML(note.id)}">Edit</button>` : ""}
        ${note.id && !readOnlyFallback ? `<button class="secondary-btn" data-copy-library-id="${escapeHTML(note.id)}" type="button">Copy</button>` : ""}
        ${note.id && !readOnlyFallback ? renderConvertControl("archiveLibrary", note.id) : ""}
        ${note.id && !readOnlyFallback ? `<button class="delete-btn" data-delete-section="archiveLibrary" data-delete-id="${escapeHTML(note.id)}">Delete</button>` : ""}
      </div>
    </article>
  `;
}

function getLibraryPreview(entry) {
  if (!isPlainObject(entry)) {
    entry = { text: String(entry || "") };
  }

  const body = getLibraryEntryFullText(entry);
  const lines = String(body || "").split("\n").map((line) => line.trim()).filter(Boolean);
  const hasExplicitTitle = String(entry.title || entry.name || entry.heading || "").trim().length > 0;
  const preview = !hasExplicitTitle && lines.length > 1 ? lines.slice(1).join(" ") : lines.join(" ") || "No details saved yet.";
  return preview.length > 220 ? `${preview.slice(0, 220)}...` : preview;
}

function copyLibraryEntry(entryId) {
  const entryIndex = appData.archiveLibrary.findIndex((item) => item.id === entryId);
  const entry = appData.archiveLibrary[entryIndex];

  if (!entry) {
    return;
  }

  const note = normalizeArchiveLibraryEntry(entry, entryIndex);

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(note.fullText).then(() => {
      showToast("Library item copied.");
    }).catch(() => {
      showToast("Copy unavailable in this browser.");
    });
    return;
  }

  showToast("Copy unavailable in this browser.");
}

function copyPromptEntry(entryId) {
  const entry = appData.library.find((item) => item.id === entryId);

  if (!entry) {
    return;
  }

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(entry.text).then(() => {
      showToast("Prompt copied.");
    }).catch(() => {
      showToast("Copy unavailable in this browser.");
    });
    return;
  }

  showToast("Copy unavailable in this browser.");
}

function createActionFromPrompt(entryId) {
  const entry = appData.library.find((item) => item.id === entryId);

  if (!entry) {
    return;
  }

  const title = getFirstLine(entry.text);
  const tags = Array.isArray(entry.tags) ? [...entry.tags] : [];
  if (!tags.some((tag) => tag.toLowerCase() === "prompt")) {
    tags.push("Prompt");
  }

  appData.actions.unshift(createTask({
    title: title,
    relatedProject: entry.relatedProject || "",
    priority: "Medium",
    dueDate: "",
    notes: `Use this prompt:\n\n${entry.text}`,
    tags: tags
  }));

  saveData();
  renderAll();
  showToast("Next Action created from prompt.");
}

function renderProgressJournal() {
  if (!document.querySelector(".journal-command-shell")) {
    return;
  }

  renderJournalStats();
  renderJournalPanel("featured", "#journalFeaturedSection", renderJournalFeaturedEntry(), "journal-featured-panel");
  renderJournalPanel("weeklyGoals", "#journalWeeklyGoalsSection", renderWeeklyGoalsPanel(), "journal-weekly-panel");
  renderJournalPanel("reflection", "#journalReflectionSection", renderJournalReflectionForm(), "journal-reflection-panel");
  renderJournalPanel("entries", "#journalEntriesSection", renderJournalEntryGrid(), "journal-entries-panel");
}

function renderJournalStats() {
  const pinnedCount = appData.journal.filter((entry) => entry.pinned).length;
  const doneGoalCount = weeklyGoals.filter((goal) => goal.status === "Done").length;
  setText("#journalEntryCount", appData.journal.length);
  setText("#journalPinnedCount", pinnedCount);
  setText("#journalWeeklyGoalCount", weeklyGoals.length);
  setText("#journalDoneGoalCount", doneGoalCount);
}

function renderJournalPanel(sectionKey, selector, bodyMarkup, extraClass = "") {
  const target = document.querySelector(selector);
  const meta = journalPanelMeta[sectionKey];

  if (!target || !meta) {
    return;
  }

  target.className = `journal-panel ${extraClass} ${meta.collapsed ? "is-collapsed" : ""}`.trim();
  target.innerHTML = `
    <div class="journal-panel-head">
      <div>
        <p class="eyebrow">${escapeHTML(getJournalSectionEyebrow(sectionKey))}</p>
        <h3>${escapeHTML(meta.title)}</h3>
        <p>${escapeHTML(meta.description)}</p>
      </div>
      <div class="journal-panel-tools">
        <button data-edit-journal-section="${escapeHTML(sectionKey)}" type="button">Edit</button>
        <button data-toggle-journal-section="${escapeHTML(sectionKey)}" type="button">${meta.collapsed ? "Expand" : "Collapse"}</button>
      </div>
    </div>
    <div class="journal-panel-body">${meta.collapsed ? "" : bodyMarkup}</div>
  `;
}

function getJournalSectionEyebrow(sectionKey) {
  return {
    featured: "Priority Reflection",
    weeklyGoals: "This Week",
    entries: "Timeline",
    reflection: "Add Progress"
  }[sectionKey] || "Journal";
}

function renderJournalFeaturedEntry() {
  const entry = getFeaturedJournalEntry();

  if (!entry) {
    return `<div class="empty-state">No progress entries yet. Add one reflection, win, blocker, or lesson.</div>`;
  }

  return renderJournalEntryCard(entry, true);
}

function getFeaturedJournalEntry() {
  return appData.journal.find((entry) => entry.pinned) || [...appData.journal].sort((a, b) => compareDates(b.createdAt, a.createdAt))[0] || null;
}

function renderJournalReflectionForm() {
  return `
    <form class="journal-entry-form" data-form="journal">
      <label>
        Progress Note
        <textarea rows="4" placeholder="What progress did you make, learn, finish, decide, or need to follow up on?" aria-label="Progress Journal entry"></textarea>
      </label>
      <label>
        Tags
        <input class="tag-input" type="text" placeholder="Tags: Win, Lesson, Blocker, Follow-up" aria-label="Progress Journal tags">
      </label>
      <div class="suggested-tags">Suggested tags: Win, Lesson, Done, Blocker, Decision, Follow-up</div>
      <button class="primary-btn" type="submit">Add Journal Entry</button>
    </form>
  `;
}

function renderJournalEntryGrid() {
  const entries = getFilteredEntries("journal");

  if (!entries.length) {
    return `<div class="empty-state">${emptyMessages.journal}</div>`;
  }

  return `<div class="journal-card-grid">${entries.map((entry) => renderJournalEntryCard(entry)).join("")}</div>`;
}

function renderJournalEntryCard(entry, featured = false) {
  const isEditing = editingEntry && editingEntry.section === "journal" && editingEntry.id === entry.id;
  const entryTags = Array.isArray(entry.tags) ? entry.tags : [];
  const fullText = String(entry.text || "").trim();
  const title = getJournalEntryTitle(entry);
  const isExpanded = expandedJournalEntries[entry.id] === true || isEditing;
  const preview = truncateText(fullText, featured ? 230 : 180);
  const hasLongText = fullText.length > preview.length;
  const bodyText = isExpanded || !hasLongText ? fullText : preview;
  const pinButtonText = entry.pinned ? "Unpin" : "Pin";
  const tagMarkup = entryTags.length
    ? `<div class="journal-chip-row">${entryTags.slice(0, 4).map((tag) => `<span class="journal-chip">${escapeHTML(tag)}</span>`).join("")}</div>`
    : "";
  const relatedProject = getRelatedProjectFromEntry(entry);
  const bodyMarkup = isEditing
    ? `
      <textarea class="edit-entry-input" rows="5">${escapeHTML(entry.text)}</textarea>
      <input class="edit-tag-input" type="text" value="${escapeHTML(entryTags.join(", "))}" placeholder="Tags: Win, Lesson, Follow-up">
    `
    : `
      ${bodyText ? `<p>${escapeHTML(bodyText)}</p>` : ""}
      ${hasLongText ? `<button class="journal-read-more" data-toggle-journal-entry="${escapeHTML(entry.id)}" type="button">${isExpanded ? "Show less" : "Keep reading"}</button>` : ""}
    `;
  const editButtons = isEditing
    ? `
      <button class="save-edit-btn" data-save-edit-section="journal" data-save-edit-id="${escapeHTML(entry.id)}" type="button">Save</button>
      <button class="cancel-edit-btn" data-cancel-edit="true" type="button">Cancel</button>
    `
    : `<button class="edit-btn" data-edit-section="journal" data-edit-id="${escapeHTML(entry.id)}" type="button">Edit</button>`;

  return `
    <article class="journal-entry-card ${featured ? "is-featured" : ""} ${entry.pinned ? "pinned" : ""}">
      <div class="journal-entry-top">
        <span>${entry.pinned ? "Pinned" : "Progress"}</span>
        <em>${escapeHTML(entry.createdAt || "No date")}</em>
      </div>
      <h4>${escapeHTML(title)}</h4>
      ${relatedProject ? `<div class="journal-related">Project: ${escapeHTML(relatedProject)}</div>` : ""}
      ${tagMarkup}
      <div class="journal-entry-body">${bodyMarkup}</div>
      <div class="journal-entry-actions">
        <button class="pin-btn" data-pin-section="journal" data-pin-id="${escapeHTML(entry.id)}" type="button">${pinButtonText}</button>
        ${editButtons}
        <button class="delete-btn" data-delete-section="journal" data-delete-id="${escapeHTML(entry.id)}" type="button">Delete</button>
      </div>
    </article>
  `;
}

function getJournalEntryTitle(entry) {
  const firstLine = getFirstLine(entry.text || "").trim();
  return truncateText(firstLine || "Progress entry", 78);
}

function getRelatedProjectFromEntry(entry) {
  if (entry.relatedProject) {
    return entry.relatedProject;
  }

  const text = String(entry.text || "");
  const projectLine = text.split("\n").find((line) => /^related project:/i.test(line.trim()));
  return projectLine ? projectLine.replace(/^related project:/i, "").trim() : "";
}

function renderWeeklyGoalsPanel() {
  return `
    <div class="journal-weekly-layout">
      ${renderWeeklyGoalForm()}
      <div class="journal-weekly-list">
        ${weeklyGoals.length ? weeklyGoals.map(renderWeeklyGoalCard).join("") : `<div class="empty-state">No weekly goals yet. Add one deadline, target, or focus for this week.</div>`}
      </div>
    </div>
  `;
}

function renderWeeklyGoalForm() {
  const goal = weeklyGoals.find((item) => item.id === editingWeeklyGoalId);

  return `
    <form class="journal-goal-form" data-weekly-goal-form="true">
      ${goal ? `<input type="hidden" name="goalId" value="${escapeHTML(goal.id)}">` : ""}
      <label>
        Goal / Deadline
        <input name="title" type="text" value="${escapeHTML(goal ? goal.title : "")}" placeholder="Ship feature, finish review, follow up..." required>
      </label>
      <label>
        Date
        <input name="deadline" type="date" value="${escapeHTML(goal ? goal.deadline : "")}">
      </label>
      <label>
        Priority
        <select name="priority">
          ${["High", "Medium", "Low"].map((priority) => `<option ${goal && goal.priority === priority ? "selected" : ""}>${priority}</option>`).join("")}
        </select>
      </label>
      <label>
        Status
        <select name="status">
          ${["Not Started", "In Progress", "Done", "Blocked"].map((status) => `<option ${goal && goal.status === status ? "selected" : ""}>${status}</option>`).join("")}
        </select>
      </label>
      <label>
        Related Project
        <input name="relatedProject" type="text" value="${escapeHTML(goal ? goal.relatedProject : "")}" placeholder="Optional project">
      </label>
      <label class="full-width">
        Notes
        <textarea name="notes" rows="3" placeholder="Why it matters, next step, or blocker...">${escapeHTML(goal ? goal.notes : "")}</textarea>
      </label>
      <div class="journal-goal-actions full-width">
        <button class="primary-btn" type="submit">${goal ? "Save Goal" : "Add Weekly Goal"}</button>
        ${goal ? `<button class="secondary-btn" data-cancel-weekly-goal-edit="true" type="button">Cancel</button>` : ""}
      </div>
    </form>
  `;
}

function renderWeeklyGoalCard(goal) {
  const dueStatus = getWeeklyGoalDueStatus(goal);

  return `
    <article class="journal-goal-card ${goal.status === "Done" ? "is-done" : ""}">
      <div>
        <div class="journal-entry-top">
          <span>${escapeHTML(goal.priority)}</span>
          ${goal.deadline ? `<em>${escapeHTML(formatDateForDisplay(goal.deadline))}</em>` : `<em>No deadline</em>`}
        </div>
        <h4>${escapeHTML(goal.title)}</h4>
        <div class="journal-chip-row">
          <span class="journal-chip ${escapeHTML(getWeeklyGoalStatusTone(goal.status))}">${escapeHTML(goal.status)}</span>
          ${dueStatus ? `<span class="journal-chip ${escapeHTML(dueStatus.tone)}">${escapeHTML(dueStatus.label)}</span>` : ""}
          ${goal.relatedProject ? `<span class="journal-chip">Project: ${escapeHTML(goal.relatedProject)}</span>` : ""}
        </div>
        ${goal.notes ? `<p>${escapeHTML(truncateText(goal.notes, 160))}</p>` : ""}
      </div>
      <div class="journal-entry-actions">
        <button data-toggle-weekly-goal-status="${escapeHTML(goal.id)}" type="button">${goal.status === "Done" ? "Reopen" : "Mark Done"}</button>
        <button data-edit-weekly-goal="${escapeHTML(goal.id)}" type="button">Edit</button>
        <button class="danger" data-delete-weekly-goal="${escapeHTML(goal.id)}" type="button">Delete</button>
      </div>
    </article>
  `;
}

function getWeeklyGoalDueStatus(goal) {
  if (!goal.deadline || goal.status === "Done") {
    return null;
  }

  const today = getLocalDateValue();

  if (goal.deadline < today) {
    return { label: "Overdue", tone: "danger" };
  }

  if (goal.deadline === today) {
    return { label: "Due Today", tone: "watch" };
  }

  return null;
}

function getWeeklyGoalStatusTone(status) {
  if (status === "Done") return "good";
  if (status === "Blocked") return "danger";
  if (status === "In Progress") return "watch";
  return "";
}

function saveWeeklyGoalFromForm(form) {
  const formData = new FormData(form);
  const now = new Date().toLocaleString();
  const goalId = formData.get("goalId");
  const existingGoal = weeklyGoals.find((goal) => goal.id === goalId);
  const goalData = {
    id: existingGoal ? existingGoal.id : Date.now().toString() + Math.random().toString(16).slice(2),
    title: formData.get("title").trim(),
    deadline: formData.get("deadline") || "",
    priority: formData.get("priority") || "Medium",
    relatedProject: formData.get("relatedProject").trim(),
    status: formData.get("status") || "Not Started",
    notes: formData.get("notes").trim(),
    createdAt: existingGoal ? existingGoal.createdAt : now,
    updatedAt: now
  };

  if (existingGoal) {
    Object.assign(existingGoal, goalData);
  } else {
    weeklyGoals.unshift(goalData);
  }

  editingWeeklyGoalId = null;
  saveWeeklyGoals();
  renderProgressJournal();
}

function toggleWeeklyGoalStatus(goalId) {
  const goal = weeklyGoals.find((item) => item.id === goalId);
  if (!goal) return;
  goal.status = goal.status === "Done" ? "In Progress" : "Done";
  goal.updatedAt = new Date().toLocaleString();
  saveWeeklyGoals();
  renderProgressJournal();
}

function deleteWeeklyGoal(goalId) {
  weeklyGoals = weeklyGoals.filter((goal) => goal.id !== goalId);
  if (editingWeeklyGoalId === goalId) editingWeeklyGoalId = null;
  saveWeeklyGoals();
  renderProgressJournal();
}

function toggleJournalEntryRead(entryId) {
  expandedJournalEntries[entryId] = expandedJournalEntries[entryId] !== true;
  renderProgressJournal();
}

function toggleJournalSection(sectionKey) {
  if (!journalPanelMeta[sectionKey]) return;
  journalPanelMeta[sectionKey].collapsed = !journalPanelMeta[sectionKey].collapsed;
  saveJournalPanelMeta();
  renderProgressJournal();
}

function editJournalSection(sectionKey) {
  const meta = journalPanelMeta[sectionKey];
  if (!meta) return;

  const title = prompt("Section title", meta.title);
  if (title === null) return;

  const description = prompt("Section description", meta.description);
  if (description === null) return;

  meta.title = title.trim() || meta.title;
  meta.description = description.trim() || meta.description;
  saveJournalPanelMeta();
  renderProgressJournal();
}

// Render entries for the current section, using the search box as a filter.
function renderEntries(sectionKey) {
  const list = document.querySelector(`[data-list="${sectionKey}"]`);
  const entries = getFilteredEntries(sectionKey);

  if (!list) {
    return;
  }

  if (entries.length === 0) {
    list.innerHTML = `<div class="empty-state">${emptyMessages[sectionKey] || emptyMessages.search}</div>`;
    return;
  }

  list.innerHTML = entries.map((entry) => {
    const isEditing = editingEntry && editingEntry.section === sectionKey && editingEntry.id === entry.id;
    const entryTags = Array.isArray(entry.tags) ? entry.tags : [];
    const pinnedLabel = entry.pinned ? `<div class="pin-label">Pinned</div>` : "";
    const pinButtonText = entry.pinned ? "Unpin" : "Pin";
    const doneButton = sections[sectionKey].usesDone
      ? `<button class="done-btn" data-done-id="${entry.id}">${entry.done ? "Mark Not Done" : "Mark Done"}</button>`
      : "";

    const tagDisplay = entryTags.length > 0
      ? `<div class="tag-list">${entryTags.map((tag) => `<span class="tag-pill">${escapeHTML(tag)}</span>`).join("")}</div>`
      : "";
    const categoryDisplay = entry.category
      ? `<div class="entry-meta">${escapeHTML(entry.category)}</div>`
      : "";

    const entryContent = isEditing
      ? `
        <textarea class="edit-entry-input" rows="4">${escapeHTML(entry.text)}</textarea>
        <input class="edit-tag-input" type="text" value="${escapeHTML(entryTags.join(", "))}" placeholder="Tags: ChatGPT, Codex, Website">
      `
      : `
        <div class="entry-text">${escapeHTML(entry.text)}</div>
        ${categoryDisplay}
      `;

    const editButtons = isEditing
      ? `
        <button class="save-edit-btn" data-save-edit-section="${sectionKey}" data-save-edit-id="${entry.id}">Save Edit</button>
        <button class="cancel-edit-btn" data-cancel-edit="true">Cancel</button>
      `
      : `<button class="edit-btn" data-edit-section="${sectionKey}" data-edit-id="${entry.id}">Edit</button>`;
    const convertControl = !isEditing ? renderConvertControl(sectionKey, entry.id) : "";

    return `
      <article class="entry-card collapsible-card ${isEditing ? "is-expanded" : getCardExpandClass(sectionKey, entry.id)} ${entry.done ? "done" : ""} ${entry.pinned ? "pinned" : ""}">
        ${pinnedLabel}
        <div class="card-summary">
          <div>
            <h3>${escapeHTML(getFirstLine(entry.text))}</h3>
            <div class="entry-meta">Added ${entry.createdAt}</div>
            ${tagDisplay}
          </div>
          ${renderDetailsToggle(sectionKey, entry.id)}
        </div>
        <div class="card-details">
          ${entryContent}
          <div class="entry-actions">
            <button class="pin-btn" data-pin-section="${sectionKey}" data-pin-id="${entry.id}">${pinButtonText}</button>
            ${editButtons}
            ${doneButton}
            ${convertControl}
            <button class="delete-btn" data-delete-section="${sectionKey}" data-delete-id="${entry.id}">Delete</button>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

function renderProjects() {
  const projects = getFilteredProjects();
  const selectedProject = selectedProjectWorkspaceId
    ? appData.projects.find((project) => project.id === selectedProjectWorkspaceId)
    : null;
  const panel = document.querySelector("#projects");

  if (!panel) {
    return;
  }

  if (selectedProject) {
    renderProjectWorkspaceView(panel, selectedProject);
    return;
  }

  selectedProjectWorkspaceId = null;
  renderProjectsHub(panel, projects);
}

function renderProjectsHub(panel, projects) {
  const projectGroups = getProjectHubGroups(projects);
  const allProjectActivity = getProjectActivityFeedItems();
  const assignedActivity = allProjectActivity.filter((item) => item.projectId);
  const unassignedActivity = allProjectActivity.filter((item) => !item.projectId);
  const inboxLimit = 10;
  const recentActivityLimit = 8;
  const visibleInboxItems = showAllProjectActivity ? unassignedActivity : unassignedActivity.slice(0, inboxLimit);
  const recentActivity = getRecentProjectActivityHighlights(assignedActivity).slice(0, recentActivityLimit);
  const hiddenInboxCount = Math.max(0, unassignedActivity.length - inboxLimit);

  panel.innerHTML = `
    <div class="projects-command-shell project-hub-shell">
      <section class="projects-command-hero project-hub-hero simple-project-hub-hero">
        <div>
          <p class="eyebrow">Project Hub</p>
          <h2>Projects</h2>
          <p>Projects are the containers. Notes, logs, bugs, and next steps stay attached as supporting activity.</p>
        </div>
        <div class="projects-status-grid">
          <span><strong>${appData.projects.length}</strong>Total</span>
          <span><strong>${projectGroups.active.length}</strong>Active</span>
          <span><strong>${projectGroups.backlog.length}</strong>Get Back To</span>
          <span><strong>${projectGroups.archived.length}</strong>Archived</span>
        </div>
      </section>
      <section class="main-projects-panel project-workspace-panel simple-project-section">
        <div class="project-workspace-head">
          <div>
            <p class="eyebrow">Active</p>
            <h3>Active Projects</h3>
            <p>Current work only. Open a card to manage notes, logs, bugs, rules, and next actions.</p>
          </div>
        </div>
        ${projectGroups.active.length ? `<div class="main-project-card-grid">${projectGroups.active.map(renderProjectHubPrimaryCard).join("")}</div>` : `<div class="empty-state">No active projects match the current filters. Add a project or clear filters to see active work.</div>`}
      </section>
      <section class="project-backlog-panel project-workspace-panel simple-project-section">
        <div class="project-workspace-head">
          <div>
            <p class="eyebrow">Get Back To</p>
            <h3>Paused, waiting, and lower-priority projects</h3>
            <p>Real projects worth keeping visible without competing with active work.</p>
          </div>
          <span class="project-activity-count">${projectGroups.backlog.length}</span>
        </div>
        <div class="project-backlog-list">
          ${projectGroups.backlog.length ? projectGroups.backlog.map(renderProjectBacklogItem).join("") : `<div class="empty-state">No paused or lower-priority projects match the current filters.</div>`}
        </div>
      </section>
      <section class="project-activity-panel project-workspace-panel simple-project-section">
        <div class="project-workspace-head">
          <div>
            <p class="eyebrow">Inbox</p>
            <h3>Project Inbox</h3>
            <p>Unassigned or unsorted project notes only. Assigned notes stay inside their project workspace.</p>
          </div>
          <span class="project-activity-count">${visibleInboxItems.length} of ${unassignedActivity.length}</span>
        </div>
        <div class="project-activity-list">
          ${visibleInboxItems.length ? visibleInboxItems.map(renderProjectActivityItem).join("") : `<div class="empty-state">No unassigned project notes. Project notes are stored inside their project workspaces.</div>`}
        </div>
        ${hiddenInboxCount ? `
          <div class="project-activity-footer">
            <span>${showAllProjectActivity ? `${unassignedActivity.length} inbox note${unassignedActivity.length === 1 ? "" : "s"} shown` : `${hiddenInboxCount} more inbox note${hiddenInboxCount === 1 ? "" : "s"} saved`}</span>
            <button class="widget-inline-btn" data-toggle-project-activity="true" type="button">${showAllProjectActivity ? `Show Latest ${inboxLimit}` : `Show ${hiddenInboxCount} More`}</button>
          </div>
        ` : ""}
      </section>
      <section class="project-activity-panel project-workspace-panel simple-project-section">
        <div class="project-workspace-head">
          <div>
            <p class="eyebrow">Recent</p>
            <h3>Recent Project Activity</h3>
            <p>Important recent updates only. Open the project workspace for full notes.</p>
          </div>
          <span class="project-activity-count">${recentActivity.length} shown</span>
        </div>
        <div class="project-activity-list compact">
          ${recentActivity.length ? recentActivity.map(renderProjectActivityItem).join("") : `<div class="empty-state">No recent assigned project activity yet. Add notes, build logs, bugs, or next steps inside a project workspace.</div>`}
        </div>
      </section>
      <section class="projects-hub-grid">
        <div id="projectsArchivedSection"></div>
        <div id="projectsIntakeSection"></div>
      </section>
    </div>
  `;

  renderProjectWorkspaceSection("#projectsIntakeSection", "hubIntake", renderProjectIntakeForm(), "project-intake-panel");
  renderProjectArchiveSection("#projectsArchivedSection", projectGroups.archived);
}

function getProjectHubGroups(projects) {
  const visibleProjects = Array.isArray(projects) ? projects : [];
  const archived = visibleProjects
    .filter(isArchivedProject)
    .sort(sortProjectsByLastUpdated);
  const activePool = visibleProjects
    .filter((project) => !isArchivedProject(project))
    .filter((project) => isActiveProjectForHub(project))
    .sort(sortProjectsForActiveHub);
  const active = activePool.slice(0, 6);
  const activeIds = new Set(active.map((project) => project.id));
  const backlog = visibleProjects
    .filter((project) => !isArchivedProject(project))
    .filter((project) => !activeIds.has(project.id))
    .sort(sortProjectsForBacklogHub);

  return { active, backlog, archived };
}

function isActiveProjectForHub(project) {
  const status = String(project.status || "").toLowerCase();
  return status === "active" || project.pinned === true || project.priority === "High";
}

function isArchivedProject(project) {
  return ["completed", "archived", "inactive"].includes(String(project.status || "").toLowerCase());
}

function sortProjectsForActiveHub(firstProject, secondProject) {
  return compareProjectHubRank(firstProject, secondProject) || sortProjectsByLastUpdated(firstProject, secondProject);
}

function sortProjectsForBacklogHub(firstProject, secondProject) {
  const firstRank = getProjectBacklogRank(firstProject);
  const secondRank = getProjectBacklogRank(secondProject);
  if (firstRank !== secondRank) return firstRank - secondRank;
  return sortProjectsByLastUpdated(firstProject, secondProject);
}

function compareProjectHubRank(firstProject, secondProject) {
  const firstRank = (firstProject.pinned ? 0 : 2) + (firstProject.priority === "High" ? 0 : 1);
  const secondRank = (secondProject.pinned ? 0 : 2) + (secondProject.priority === "High" ? 0 : 1);
  return firstRank - secondRank;
}

function sortProjectsByLastUpdated(firstProject, secondProject) {
  return compareDates(getProjectLastUpdatedRaw(secondProject), getProjectLastUpdatedRaw(firstProject));
}

function renderProjectHubPrimaryCard(project) {
  const description = getProjectPreviewText(project, ["description", "summary", "notes"]);
  const nextAction = getProjectPreviewText(project, ["nextAction", "nextStep", "todo"]);
  const lastUpdated = getProjectLastUpdated(project);

  return `
    <article class="main-project-card simple-project-card">
      <div class="project-hub-card-top">
        <span>${escapeHTML(project.status || "Active")}</span>
        <em>${escapeHTML(project.priority || "Medium")} Priority</em>
      </div>
      <h4>${escapeHTML(project.name || project.title || "Untitled Project")}</h4>
      <p>${escapeHTML(description || "No description saved yet.")}</p>
      <div class="project-next-action-strip">
        <span>Next Action</span>
        <strong>${escapeHTML(nextAction || "No next action saved yet.")}</strong>
      </div>
      <div class="project-hub-meta">
        <span>Updated ${escapeHTML(lastUpdated)}</span>
        <span>${getProjectActivityFeedItems(project).length} notes</span>
      </div>
      <div class="entry-actions">
        <button class="primary-btn" data-open-project-workspace="${escapeHTML(project.id)}" type="button">Open Project</button>
      </div>
    </article>
  `;
}

function getProjectPreviewText(project, fields) {
  for (const field of fields) {
    const value = String(project?.[field] || "").trim();
    if (value) return makeSnippet(value);
  }
  return "";
}

function getProjectBacklogRank(project) {
  if (project.status === "Waiting" || project.status === "Later") return 0;
  if (project.priority === "Low") return 1;
  if (!project.pinned && project.status === "Active") return 2;
  return 3;
}

function renderProjectBacklogItem(project) {
  const lastUpdated = getProjectLastUpdated(project);
  const nextAction = project.nextAction || project.description || project.notes || "No next action saved yet.";

  return `
    <article class="project-backlog-item">
      <div>
        <span class="project-activity-label">${escapeHTML(project.status || "Project")}</span>
        <h4>${escapeHTML(project.name || "Untitled Project")}</h4>
        <p>${escapeHTML(makeSnippet(nextAction, 150))}</p>
      </div>
      <div class="project-hub-meta">
        <span>${escapeHTML(project.priority || "Medium")} Priority</span>
        <span>Updated ${escapeHTML(lastUpdated)}</span>
      </div>
      <button class="widget-inline-btn" data-open-project-workspace="${escapeHTML(project.id)}" type="button">Open</button>
    </article>
  `;
}

function getProjectActivityFeedItems(projectFilter = null) {
  const projects = projectFilter ? [projectFilter] : appData.projects;
  const items = [];
  const knownProjectIds = new Set(appData.projects.map((project) => project.id));

  projects.forEach((project) => {
    const workspace = isPlainObject(projectWorkspaces[project.id]) ? projectWorkspaces[project.id] : {};
    if (project.notes) {
      items.push(createProjectActivityItem(project, "Project Note", project.name || "Project Note", project.notes, project.updatedAt || project.createdAt));
    }
    if (project.description) {
      items.push(createProjectActivityItem(project, "Project Brief", project.name || "Project Brief", project.description, project.updatedAt || project.createdAt));
    }
    if (Array.isArray(project.progressLogs)) {
      project.progressLogs.forEach((log) => {
        items.push(createProjectActivityItem(project, log.updateType || "Progress Log", getProjectNoteTitle(log, "Progress Log"), getProjectNoteBody(log), log.updatedAt || log.date || log.createdAt));
      });
    }
    ["notes", "buildLogs", "stepsTaken", "brainstorming", "rules", "codexPrompts", "workflowItems", "bugs", "nextSteps"].forEach((key) => {
      const workspaceItems = Array.isArray(workspace[key]) ? workspace[key] : [];
      workspaceItems.forEach((item) => {
        items.push(createProjectActivityItem(project, getProjectActivityTypeLabel(key, item), getProjectNoteTitle(item, getProjectActivityTypeLabel(key, item)), getProjectNoteBody(item), item.updatedAt || item.date || item.dueDate || item.createdAt || workspace.updatedAt));
      });
    });
  });

  if (!projectFilter) {
    Object.entries(projectWorkspaces || {}).forEach(([projectId, workspace]) => {
      if (knownProjectIds.has(projectId) || !isPlainObject(workspace)) return;
      ["notes", "buildLogs", "stepsTaken", "brainstorming", "rules", "codexPrompts", "workflowItems", "bugs", "nextSteps", "resources"].forEach((key) => {
        const workspaceItems = Array.isArray(workspace[key]) ? workspace[key] : [];
        workspaceItems.forEach((item) => {
          items.push(createProjectActivityItem(null, getProjectActivityTypeLabel(key, item), getProjectNoteTitle(item, "Unassigned Project Note"), getProjectNoteBody(item), item.updatedAt || item.date || item.dueDate || item.createdAt || workspace.updatedAt));
        });
      });
    });

    (appData.notes || []).forEach((entry) => {
      const tags = Array.isArray(entry.tags) ? entry.tags : [];
      const text = getProjectNoteBody(entry);
      const looksProjectRelated = tags.some((tag) => String(tag).toLowerCase().includes("project")) || String(text || "").toLowerCase().includes("project");
      if (looksProjectRelated) {
        items.push(createProjectActivityItem(null, "Project Note", getProjectNoteTitle(entry, "Unassigned Project Note"), text, entry.updatedAt || entry.createdAt));
      }
    });
  }

  return items
    .filter((item) => item.title || item.preview)
    .sort((firstItem, secondItem) => compareDates(secondItem.date, firstItem.date));
}

function getRecentProjectActivityHighlights(items) {
  const importantTypes = new Set(["Build Log", "Bug / Fix", "Next Step", "Decision", "Progress Log", "Step Taken", "Idea", "Research"]);
  const importantItems = items.filter((item) => importantTypes.has(item.type));
  return (importantItems.length ? importantItems : items).slice(0, 8);
}

function getProjectActivityTypeLabel(key, item) {
  const labels = {
    resources: "Research",
    notes: "Project Note",
    buildLogs: "Build Log",
    stepsTaken: "Step Taken",
    brainstorming: "Idea",
    rules: "Rule",
    codexPrompts: "Codex Note",
    workflowItems: "Workflow",
    bugs: "Bug / Fix",
    nextSteps: "Next Step"
  };

  return item?.type || item?.stage || labels[key] || "Project Activity";
}

function createProjectActivityItem(project, type, title, body, date) {
  return {
    projectId: project?.id || "",
    projectName: project?.name || "Unassigned Project Notes",
    type,
    title: title || type,
    preview: makeSnippet(body || "No details saved yet."),
    date: date || project?.updatedAt || project?.createdAt || ""
  };
}

function getProjectNoteTitle(item, fallbackTitle) {
  return String(item?.title || item?.name || item?.promptTitle || item?.bugTitle || item?.whatChanged || getFirstLine(getProjectNoteBody(item)) || fallbackTitle || "Project Note").trim();
}

function getProjectNoteBody(item) {
  if (!isPlainObject(item)) return "";
  return [
    item.body,
    item.text,
    item.content,
    item.note,
    item.notes,
    item.description,
    item.summary,
    item.details,
    item.result,
    item.outcome,
    item.nextStep,
    item.fixNotes,
    item.purpose,
    item.url
  ].filter(Boolean).join("\n\n").trim();
}

function renderProjectActivityItem(item) {
  const actionMarkup = item.projectId
    ? `<button class="widget-inline-btn" data-open-project-workspace="${escapeHTML(item.projectId)}" type="button">Open Project</button>`
    : `<button class="widget-inline-btn" data-go-section="archiveLibrary" type="button">Open Library</button>`;

  return `
    <article class="project-activity-item">
      <div>
        <span class="project-activity-label">${escapeHTML(item.projectName)}</span>
        <h4>${escapeHTML(item.title)}</h4>
        <p>${escapeHTML(item.preview)}</p>
      </div>
      <div class="project-hub-meta">
        <span>${escapeHTML(item.type)}</span>
        <span>${escapeHTML(item.date ? formatProjectDateLabel(item.date) : "No date")}</span>
      </div>
      ${actionMarkup}
    </article>
  `;
}

function renderProjectWorkspaceView(panel, project) {
  const workspace = getProjectWorkspace(project.id);
  const progress = getProjectProgressPercent(project);
  const lastUpdated = getProjectLastUpdated(project);
  const workspaceSections = ["brief", "resources", "stepsTaken", "nextSteps", "notes", "brainstorming", "rules", "codexPrompts", "workflow"];

  panel.innerHTML = `
    <div class="projects-command-shell project-detail-shell">
      <section class="project-detail-hero project-mission-hero">
        <button class="secondary-btn" data-back-project-hub type="button">Back to Projects</button>
        <div>
          <p class="eyebrow">Project Workspace</p>
          <h2>${escapeHTML(project.name)}</h2>
          <p>${escapeHTML(project.description || "No description yet.")}</p>
          <div class="project-badges">
            <span class="project-badge">${escapeHTML(project.status)}</span>
            <span class="project-badge">${escapeHTML(project.priority)} Priority</span>
            <span class="project-badge">Updated ${escapeHTML(lastUpdated)}</span>
          </div>
        </div>
        <div class="project-command-progress">
          <div><span>Progress</span><strong>${progress}%</strong></div>
          <i><b style="width:${progress}%"></b></i>
        </div>
      </section>
      <section class="project-workspace-nav">
        ${workspaceSections.map((key) => `<a href="#project-${key}">${escapeHTML(getProjectWorkspaceSectionMeta(project.id, key).title)}</a>`).join("")}
      </section>
      <section class="project-detail-grid project-planning-grid">
        <div id="project-brief"></div>
        <div id="project-nextSteps"></div>
        <div id="project-resources"></div>
        <div id="project-stepsTaken"></div>
        <div id="project-notes"></div>
        <div id="project-brainstorming"></div>
        <div id="project-rules"></div>
        <div id="project-codexPrompts"></div>
        <div id="project-workflow"></div>
      </section>
    </div>
  `;

  renderProjectDetailSection(project, "#project-brief", "brief", renderProjectBriefSection(project), "project-brief-panel");
  renderProjectDetailSection(project, "#project-nextSteps", "nextSteps", renderProjectLocalNextSteps(project), "project-brief-panel");
  renderProjectDetailSection(project, "#project-resources", "resources", renderProjectResourcesSection(project), "project-detail-panel");
  renderProjectDetailSection(project, "#project-stepsTaken", "stepsTaken", renderProjectStepsTakenSection(project), "project-detail-panel");
  renderProjectDetailSection(project, "#project-notes", "notes", renderProjectNotesSection(project), "project-detail-panel");
  renderProjectDetailSection(project, "#project-brainstorming", "brainstorming", renderProjectBrainstormingSection(project), "project-detail-panel");
  renderProjectDetailSection(project, "#project-rules", "rules", renderProjectRulesSection(project), "project-detail-panel");
  renderProjectDetailSection(project, "#project-codexPrompts", "codexPrompts", renderProjectCodexPromptNotes(project), "project-detail-panel");
  renderProjectDetailSection(project, "#project-workflow", "workflow", renderProjectVisualWorkflow(project), "project-detail-panel");
}

function renderProjectDetailSection(project, targetSelector, sectionId, bodyMarkup, extraClass = "") {
  const target = document.querySelector(targetSelector);
  if (!target) return;

  const meta = getProjectWorkspaceSectionMeta(project.id, sectionId);
  const collapsed = isProjectWorkspaceSectionCollapsed(project.id, sectionId);

  target.innerHTML = `
    <article class="project-workspace-panel ${escapeHTML(extraClass)} ${collapsed ? "is-collapsed" : ""}" data-project-workspace-section="${escapeHTML(sectionId)}">
      <div class="project-workspace-head">
        <div>
          <p class="eyebrow">${escapeHTML(meta.eyebrow)}</p>
          <h3>${escapeHTML(meta.title)}</h3>
          <p>${escapeHTML(meta.description)}</p>
        </div>
        <div class="project-panel-tools">
          <button data-edit-project-workspace-section="${escapeHTML(sectionId)}" data-project-id="${escapeHTML(project.id)}" type="button">Edit</button>
          <button data-toggle-project-workspace-section="${escapeHTML(sectionId)}" data-project-id="${escapeHTML(project.id)}" type="button">${collapsed ? "Expand" : "Collapse"}</button>
        </div>
      </div>
      <div class="project-section-body">${collapsed ? "" : bodyMarkup}</div>
    </article>
  `;
}

function renderProjectWorkspaceSection(targetSelector, sectionId, bodyMarkup, extraClass = "") {
  const target = document.querySelector(targetSelector);
  if (!target) return;

  const meta = getProjectSectionMeta(sectionId);
  const collapsed = isProjectSectionCollapsed(sectionId);

  target.innerHTML = `
    <article class="project-workspace-panel ${escapeHTML(extraClass)} ${collapsed ? "is-collapsed" : ""}" data-project-section="${escapeHTML(sectionId)}">
      <div class="project-workspace-head">
        <div>
          <p class="eyebrow">${escapeHTML(meta.eyebrow)}</p>
          <h3>${escapeHTML(meta.title)}</h3>
          <p>${escapeHTML(meta.description)}</p>
        </div>
        <div class="project-panel-tools">
          <button data-edit-project-section="${escapeHTML(sectionId)}" type="button">Edit</button>
          <button data-toggle-project-section="${escapeHTML(sectionId)}" type="button">${collapsed ? "Expand" : "Collapse"}</button>
        </div>
      </div>
      <div class="project-section-body">${collapsed ? "" : bodyMarkup}</div>
    </article>
  `;
}

function renderProjectArchiveSection(targetSelector, archivedProjects) {
  const target = document.querySelector(targetSelector);
  if (!target) return;

  target.innerHTML = `
    <details class="project-archive-drawer">
      <summary>
        <span>
          <em>Archived / Legacy</em>
          <strong>Completed and parked projects</strong>
        </span>
        <b>${archivedProjects.length}</b>
      </summary>
      <div class="project-archive-body">
        ${archivedProjects.length ? `<div class="project-backlog-list">${archivedProjects.map(renderProjectBacklogItem).join("")}</div>` : `<div class="empty-state">No archived or completed projects yet.</div>`}
      </div>
    </details>
  `;
}

function getProjectSectionMeta(sectionId) {
  const defaults = getProjectPanelDefaults()[sectionId] || DEFAULT_PROJECT_WORKSPACE_SECTIONS[sectionId] || { eyebrow: "Projects", title: "Project Section", description: "Project workspace section." };
  const override = isPlainObject(projectsPanelMeta.overrides) && isPlainObject(projectsPanelMeta.overrides[sectionId]) ? projectsPanelMeta.overrides[sectionId] : {};

  return {
    eyebrow: defaults.eyebrow,
    title: typeof override.title === "string" && override.title.trim() ? override.title.trim() : defaults.title,
    description: typeof override.description === "string" && override.description.trim() ? override.description.trim() : defaults.description
  };
}

function isProjectSectionCollapsed(sectionId) {
  return isPlainObject(projectsPanelMeta.collapsed) && projectsPanelMeta.collapsed[sectionId] === true;
}

function toggleProjectSection(sectionId) {
  if (!getProjectPanelDefaults()[sectionId] && !DEFAULT_PROJECT_WORKSPACE_SECTIONS[sectionId]) return;
  if (!isPlainObject(projectsPanelMeta.collapsed)) projectsPanelMeta.collapsed = {};
  projectsPanelMeta.collapsed[sectionId] = !projectsPanelMeta.collapsed[sectionId];
  saveProjectsPanelMeta();
  renderProjects();
}

function editProjectSection(sectionId) {
  const defaults = getProjectPanelDefaults()[sectionId] || DEFAULT_PROJECT_WORKSPACE_SECTIONS[sectionId];
  if (!defaults) return;
  const meta = getProjectSectionMeta(sectionId);
  const title = prompt("Section title", meta.title);
  if (title === null) return;
  const description = prompt("Section description", meta.description);
  if (description === null) return;

  if (!isPlainObject(projectsPanelMeta.overrides)) projectsPanelMeta.overrides = {};
  projectsPanelMeta.overrides[sectionId] = {
    ...(projectsPanelMeta.overrides[sectionId] || {}),
    title: title.trim() || defaults.title,
    description: description.trim() || defaults.description
  };
  saveProjectsPanelMeta();
  renderProjects();
}

function getProjectPanelDefaults() {
  return {
    hubIntake: { eyebrow: "Add", title: "Add Project", description: "Create a project without crowding the hub." },
    hubPriority: { eyebrow: "Priority", title: "Pinned / Priority Projects", description: "Pinned projects and high-priority work." },
    hubActive: { eyebrow: "Active", title: "Active Projects", description: "Projects currently in motion." },
    hubRecent: { eyebrow: "Recent", title: "Recently Updated", description: "Projects with recent logs, activity, or creation dates." },
    hubCompleted: { eyebrow: "Archive", title: "Completed / Archived", description: "Finished or parked project records." },
    overview: { eyebrow: "Overview", title: "Overview", description: "Project status, progress, next action, and core context." },
    rules: { eyebrow: "Rules", title: "Rules", description: "Project, product, feature, design, and do-not-break rules." },
    codex: { eyebrow: "Codex", title: "Codex", description: "Prompt rules, saved prompts, prompt packs, checklist, and Codex tasks." },
    brainstorming: { eyebrow: "Ideas", title: "Brainstorming", description: "Rough notes, possible features, improvements, and decisions." },
    workflow: { eyebrow: "Map", title: "Visual Workflow", description: "Idea to task to Codex prompt to build log to test result to lesson." },
    logs: { eyebrow: "Build", title: "Build Logs", description: "What changed, results, notes, and related prompts." },
    bugs: { eyebrow: "Fixes", title: "Bugs / Fixes", description: "Bugs, severity, status, fix notes, and dates." },
    nextActions: { eyebrow: "Execution", title: "Next Actions", description: "Actions connected to this project." },
    relatedItems: { eyebrow: "Context", title: "Related Items", description: "Library, prompts, schedule, money, captures, and notes connected to this project." }
  };
}

function getProjectWorkspaceSectionDefaults() {
  return {
    brief: { eyebrow: "Brief", title: "Project Brief", description: "What this project is, why it matters, and what success looks like." },
    resources: { eyebrow: "Resources", title: "Tools & Resources", description: "Tools, sites, files, assets, prompts, contacts, and why they help." },
    stepsTaken: { eyebrow: "Progress", title: "Steps Taken", description: "What already happened, when, and what the result was." },
    nextSteps: { eyebrow: "Execution", title: "Next Steps", description: "Project-local tasks, deadlines, statuses, and blockers." },
    notes: { eyebrow: "Notes", title: "Project Notes", description: "Paste project-specific notes without creating giant text walls." },
    brainstorming: { eyebrow: "Thinking", title: "Brainstorming", description: "Ideas, questions, features, problems, and future improvements." },
    rules: { eyebrow: "Rules", title: "Project Rules", description: "Do-not-break, design, Codex, product, data, and testing rules." },
    codexPrompts: { eyebrow: "Codex", title: "Codex Prompt Notes", description: "Project-specific Codex instructions, prompt bodies, outcomes, and retry notes." },
    workflow: { eyebrow: "Workflow", title: "Visual Workflow", description: "Idea to plan to prompt to build to test to fix to lesson to next action." }
  };
}

function getProjectWorkspaceSectionMeta(projectId, sectionId) {
  const workspace = getProjectWorkspace(projectId);
  const defaults = getProjectWorkspaceSectionDefaults()[sectionId] || { eyebrow: "Project", title: "Workspace Section", description: "Project workspace section." };
  const override = workspace.sectionUi.overrides[sectionId] || {};
  return {
    eyebrow: defaults.eyebrow,
    title: typeof override.title === "string" && override.title.trim() ? override.title.trim() : defaults.title,
    description: typeof override.description === "string" && override.description.trim() ? override.description.trim() : defaults.description
  };
}

function isProjectWorkspaceSectionCollapsed(projectId, sectionId) {
  const workspace = getProjectWorkspace(projectId);
  return workspace.sectionUi.collapsed[sectionId] === true;
}

function toggleProjectWorkspaceSection(projectId, sectionId) {
  const workspace = getProjectWorkspace(projectId);
  workspace.sectionUi.collapsed[sectionId] = !workspace.sectionUi.collapsed[sectionId];
  workspace.updatedAt = new Date().toLocaleString();
  saveProjectWorkspaces();
  renderProjects();
}

function editProjectWorkspaceSection(projectId, sectionId) {
  const workspace = getProjectWorkspace(projectId);
  const meta = getProjectWorkspaceSectionMeta(projectId, sectionId);
  const title = prompt("Section title", meta.title);
  if (title === null) return;
  const description = prompt("Section description", meta.description);
  if (description === null) return;
  workspace.sectionUi.overrides[sectionId] = {
    title: title.trim() || meta.title,
    description: description.trim() || meta.description
  };
  workspace.updatedAt = new Date().toLocaleString();
  saveProjectWorkspaces();
  renderProjects();
}

function renderProjectHubCards(projects, emptyText) {
  if (!projects.length) {
    return `<div class="empty-state">${escapeHTML(emptyText)}</div>`;
  }

  return `<div class="project-hub-card-grid">${projects.map(renderProjectHubCard).join("")}</div>`;
}

function renderProjectHubCard(project) {
  const linkedTasks = getProjectLinkedTasks(project);
  const progress = getProjectProgressPercent(project);
  const lastUpdated = getProjectLastUpdated(project);
  const projectTags = Array.isArray(project.tags) ? project.tags : [];

  if (editingProjectId === project.id) {
    return renderEditableProjectCard(project);
  }

  return `
    <article class="project-hub-card ${project.pinned ? "pinned" : ""}">
      <div class="project-hub-card-top">
        <span>${escapeHTML(project.status || "Active")}</span>
        <em>${escapeHTML(project.priority || "Medium")} Priority</em>
      </div>
      <h4>${escapeHTML(project.name)}</h4>
      <p>${escapeHTML(truncateText(project.description || project.notes || "No description yet.", 150))}</p>
      <div class="project-next-action-strip">
        <span>Next Action</span>
        <strong>${escapeHTML(truncateText(project.nextAction || "No next action set.", 90))}</strong>
      </div>
      <div class="project-command-progress">
        <div><span>Progress</span><strong>${progress}%</strong></div>
        <i><b style="width:${progress}%"></b></i>
      </div>
      <div class="project-hub-meta">
        <span>Updated ${escapeHTML(lastUpdated)}</span>
        <span>${linkedTasks.filter((task) => !task.done).length} open actions</span>
      </div>
      ${projectTags.length ? `<div class="tag-list">${projectTags.slice(0, 4).map((tag) => `<span class="tag-pill">${escapeHTML(tag)}</span>`).join("")}</div>` : ""}
      <div class="entry-actions">
        <button class="primary-btn" data-open-project-workspace="${escapeHTML(project.id)}" type="button">Open Workspace</button>
        <button class="edit-btn" data-edit-project-id="${escapeHTML(project.id)}" type="button">Edit</button>
        <button class="pin-btn" data-pin-section="projects" data-pin-id="${escapeHTML(project.id)}" type="button">${project.pinned ? "Unpin" : "Pin"}</button>
      </div>
    </article>
  `;
}

function renderEditableProjectCard(project) {
  const projectTags = Array.isArray(project.tags) ? project.tags : [];
  return `
    <article class="project-hub-card is-editing" data-project-card="${escapeHTML(project.id)}">
      <div class="project-edit-grid">
        <label>Project Name<input name="editName" type="text" value="${escapeHTML(project.name)}"></label>
        <label>Status<select name="editStatus">${renderProjectOptions(["Active", "Waiting", "Later", "Completed"], project.status)}</select></label>
        <label>Priority<select name="editPriority">${renderProjectOptions(["High", "Medium", "Low"], project.priority)}</select></label>
        <label>Tags<input name="editTags" type="text" value="${escapeHTML(projectTags.join(", "))}"></label>
        <label class="full-width">Description<textarea name="editDescription" rows="3">${escapeHTML(project.description)}</textarea></label>
        <label class="full-width">Next Action<textarea name="editNextAction" rows="2">${escapeHTML(project.nextAction)}</textarea></label>
        <label class="full-width">Notes<textarea name="editNotes" rows="3">${escapeHTML(project.notes)}</textarea></label>
      </div>
      <div class="entry-actions">
        <button class="save-edit-btn" data-save-project-id="${escapeHTML(project.id)}" type="button">Save Project</button>
        <button class="cancel-edit-btn" data-cancel-project-edit="true" type="button">Cancel</button>
      </div>
    </article>
  `;
}

function renderProjectOverviewPanel(project) {
  const workspace = getProjectWorkspace(project.id);
  const relatedItems = getRelatedItemsForProject(project);
  return `
    <div class="project-overview-grid">
      <article><span>Status</span><strong>${escapeHTML(project.status || "Active")}</strong></article>
      <article><span>Priority</span><strong>${escapeHTML(project.priority || "Medium")}</strong></article>
      <article><span>Next Action</span><strong>${escapeHTML(project.nextAction || "No next action set.")}</strong></article>
      <article><span>Workspace Items</span><strong>${countProjectWorkspaceItems(workspace)}</strong></article>
    </div>
    <div class="project-detail-note">
      <strong>Description</strong>
      <p>${escapeHTML(project.description || "No project description yet.")}</p>
    </div>
    <div class="project-detail-note">
      <strong>Notes</strong>
      <p>${escapeHTML(project.notes || "No project notes yet.")}</p>
    </div>
    ${renderProjectMiniList(relatedItems.slice(0, 5), "Related items will appear as you connect tasks, notes, prompts, schedule items, or costs to this project.")}
  `;
}

function renderProjectBriefSection(project) {
  const workspace = getProjectWorkspace(project.id);
  const brief = workspace.brief;
  return `
    <form class="project-brief-form" data-project-brief-form="${escapeHTML(project.id)}">
      <label>Project Title<input name="projectTitle" type="text" value="${escapeHTML(project.name || "")}"></label>
      <label>Current Status<select name="currentStatus">${renderProjectOptions(["Active", "Waiting", "Later", "Completed"], brief.currentStatus || project.status)}</select></label>
      <label>Main Priority Right Now<select name="mainPriority">${renderProjectOptions(["High", "Medium", "Low"], brief.mainPriority || project.priority)}</select></label>
      <label class="full-width">What I'm trying to accomplish<textarea name="goal" rows="3">${escapeHTML(brief.goal || project.description || "")}</textarea></label>
      <label class="full-width">Why this matters<textarea name="whyItMatters" rows="3">${escapeHTML(brief.whyItMatters || "")}</textarea></label>
      <label class="full-width">What success looks like<textarea name="successLooksLike" rows="3">${escapeHTML(brief.successLooksLike || "")}</textarea></label>
      <button class="primary-btn full-width" type="submit">Save Project Brief</button>
    </form>
  `;
}

function renderProjectResourcesSection(project) {
  return `
    ${renderProjectWorkspaceTypedForm(project, "resources", [
      ["title", "Resource / Tool", "input", "Tool, website, file, prompt, contact..."],
      ["type", "Type", "select", ["Tool", "Website", "File / Asset", "AI Tool / Prompt", "Person / Contact", "Other"]],
      ["url", "Link / Location", "input", "URL, file path, or where it lives"],
      ["notes", "How this helps", "textarea", "Why it matters or how to use it..."]
    ], "Add Resource")}
    ${renderProjectWorkspaceCards(project.id, "resources", "No resources yet. Add a tool, website, file, prompt, or contact for this project.")}
  `;
}

function renderProjectStepsTakenSection(project) {
  return `
    ${renderProjectWorkspaceTypedForm(project, "stepsTaken", [
      ["date", "Date", "date", ""],
      ["title", "Action Taken", "input", "What happened?"],
      ["result", "Result / Outcome", "input", "What changed or happened after?"],
      ["notes", "Notes", "textarea", "Context, related Codex prompt, test result, or lesson..."]
    ], "Add Step")}
    ${renderProjectWorkspaceCards(project.id, "stepsTaken", "No steps taken yet. Add the first action or milestone.")}
  `;
}

function renderProjectLocalNextSteps(project) {
  return `
    ${renderProjectWorkspaceTypedForm(project, "nextSteps", [
      ["title", "Task Title", "input", "What needs to happen next?"],
      ["priority", "Priority", "select", ["High", "Medium", "Low"]],
      ["dueDate", "Due Date", "date", ""],
      ["status", "Status", "select", ["Not Started", "In Progress", "Done", "Blocked"]],
      ["notes", "Notes", "textarea", "Context, blocker, or next move..."]
    ], "Add Next Step")}
    ${renderProjectWorkspaceCards(project.id, "nextSteps", "No project-local next steps yet. Add one concrete next move.")}
  `;
}

function renderProjectNotesSection(project) {
  return `
    ${renderProjectWorkspaceTypedForm(project, "notes", [
      ["title", "Note Title", "input", "Optional short title"],
      ["body", "Paste Project Note", "textarea", "Paste project notes, context, decisions, or rough thinking..."]
    ], "Save Project Note")}
    ${renderProjectWorkspaceCards(project.id, "notes", "No project notes yet. Paste notes directly into this workspace.")}
  `;
}

function renderProjectBrainstormingSection(project) {
  return `
    ${renderProjectWorkspaceTypedForm(project, "brainstorming", [
      ["title", "Title", "input", "Idea, question, feature, problem..."],
      ["type", "Type", "select", ["Idea", "Question", "Feature", "Problem", "Future"]],
      ["status", "Status", "select", ["Open", "Considering", "Next", "Parked", "Done"]],
      ["body", "Note", "textarea", "Rough thinking, possible direction, or future improvement..."]
    ], "Add Brainstorm")}
    ${renderProjectWorkspaceCards(project.id, "brainstorming", "No brainstorming items yet. Add a question, idea, feature, or future improvement.")}
  `;
}

function renderProjectRulesSection(project) {
  return `
    ${renderProjectWorkspaceTypedForm(project, "rules", [
      ["title", "Rule Title", "input", "Do-not-break, design rule, data rule..."],
      ["type", "Type", "select", ["Do Not Break", "Design", "Product", "Codex", "localStorage / Data", "Testing", "Other"]],
      ["body", "Rule", "textarea", "What must be true for this project?"]
    ], "Add Rule")}
    ${renderProjectWorkspaceCards(project.id, "rules", "No project rules yet. Add do-not-break, design, Codex, data, or testing rules.")}
  `;
}

function renderProjectCodexPromptNotes(project) {
  return `
    ${renderProjectWorkspaceTypedForm(project, "codexPrompts", [
      ["title", "Prompt Title", "input", "Codex instruction or prompt note"],
      ["purpose", "Purpose", "input", "What this prompt is meant to do"],
      ["status", "Status", "select", ["Draft", "Used", "Worked", "Failed", "Needs Retry"]],
      ["body", "Prompt Body", "textarea", "Paste the Codex prompt, constraints, or rule..."]
    ], "Save Codex Prompt Note")}
    ${renderProjectWorkspaceCards(project.id, "codexPrompts", "No Codex prompt notes yet. Save project-specific Codex instructions here.")}
  `;
}

function renderProjectVisualWorkflow(project) {
  const stages = ["Idea", "Plan", "Prompt", "Build", "Test", "Fix", "Lesson", "Next Action"];
  return `
    <div class="project-workflow-steps project-workflow-strip">${stages.map((step, index) => `<span><b>${index + 1}</b>${escapeHTML(step)}</span>`).join("")}</div>
    ${renderProjectWorkspaceTypedForm(project, "workflowItems", [
      ["title", "Workflow Item", "input", "What moved or needs to move?"],
      ["stage", "Stage", "select", stages],
      ["status", "Status", "select", ["Open", "In Progress", "Done", "Blocked"]],
      ["body", "Note", "textarea", "Where this fits in the project flow..."]
    ], "Add Workflow Item")}
    ${renderProjectWorkspaceCards(project.id, "workflowItems", "No workflow items yet. Use the strip as the default project flow.")}
  `;
}

function renderProjectWorkspaceTypedForm(project, itemType, fields, buttonLabel) {
  return `
    <form class="project-workspace-form" data-project-workspace-form="${escapeHTML(itemType)}" data-project-id="${escapeHTML(project.id)}">
      ${fields.map(([name, label, type, value]) => renderProjectWorkspaceField(name, label, type, value)).join("")}
      <button class="primary-btn full-width" type="submit">${escapeHTML(buttonLabel)}</button>
    </form>
  `;
}

function renderProjectWorkspaceField(name, label, type, value) {
  if (type === "textarea") {
    return `<label class="full-width">${escapeHTML(label)}<textarea name="${escapeHTML(name)}" rows="3" placeholder="${escapeHTML(value)}"></textarea></label>`;
  }

  if (type === "select") {
    return `<label>${escapeHTML(label)}<select name="${escapeHTML(name)}">${value.map((option) => `<option>${escapeHTML(option)}</option>`).join("")}</select></label>`;
  }

  if (type === "date") {
    return `<label>${escapeHTML(label)}<input name="${escapeHTML(name)}" type="date" value="${escapeHTML(getLocalDateValue())}"></label>`;
  }

  return `<label>${escapeHTML(label)}<input name="${escapeHTML(name)}" type="text" placeholder="${escapeHTML(value)}"></label>`;
}

function renderProjectWorkspaceCards(projectId, itemType, emptyText) {
  const workspace = getProjectWorkspace(projectId);
  const items = Array.isArray(workspace[itemType]) ? workspace[itemType] : [];

  if (!items.length) {
    return `<div class="empty-state">${escapeHTML(emptyText)}</div>`;
  }

  return `<div class="project-workspace-card-grid">${items.map((item) => renderProjectWorkspaceCard(projectId, itemType, item)).join("")}</div>`;
}

function renderProjectWorkspaceCard(projectId, itemType, item) {
  const itemKey = `${projectId}:${itemType}:${item.id}`;
  const isExpanded = expandedProjectWorkspaceItems[itemKey] === true;
  const body = getProjectWorkspaceItemBody(item);
  const preview = truncateText(body, 210);
  const hasLongText = body.length > preview.length;
  const bodyText = isExpanded || !hasLongText ? body : preview;
  const dueStatus = itemType === "nextSteps" ? getProjectLocalTaskDueStatus(item) : null;

  return `
    <article class="project-workspace-card ${item.status === "Done" ? "is-done" : ""}">
      <div class="project-workspace-card-top">
        <span>${escapeHTML(item.type || item.stage || item.status || item.severity || itemType)}</span>
        <em>${escapeHTML(item.date || item.dueDate || item.createdAt || "")}</em>
      </div>
      <h4>${escapeHTML(item.title || getFirstLine(body) || "Untitled")}</h4>
      <div class="project-workspace-chip-row">
        ${item.priority ? `<span>${escapeHTML(item.priority)}</span>` : ""}
        ${item.status ? `<span>${escapeHTML(item.status)}</span>` : ""}
        ${dueStatus ? `<span class="${escapeHTML(dueStatus.tone)}">${escapeHTML(dueStatus.label)}</span>` : ""}
      </div>
      ${bodyText ? `<p>${escapeHTML(bodyText)}</p>` : `<p class="muted">No notes saved.</p>`}
      ${hasLongText ? `<button class="project-read-more" data-toggle-project-workspace-item="${escapeHTML(itemKey)}" type="button">${isExpanded ? "Show less" : "Keep reading"}</button>` : ""}
      <div class="project-workspace-card-actions">
        ${itemType === "nextSteps" ? `<button data-toggle-project-local-task="${escapeHTML(item.id)}" data-project-id="${escapeHTML(projectId)}" type="button">${item.status === "Done" ? "Reopen" : "Mark Done"}</button>` : ""}
        <button data-edit-project-workspace-item="${escapeHTML(item.id)}" data-project-id="${escapeHTML(projectId)}" data-workspace-type="${escapeHTML(itemType)}" type="button">Edit</button>
        <button class="danger" data-delete-project-workspace-item="${escapeHTML(item.id)}" data-project-id="${escapeHTML(projectId)}" data-workspace-type="${escapeHTML(itemType)}" type="button">Delete</button>
      </div>
    </article>
  `;
}

function getProjectWorkspaceItemBody(item) {
  return [item.body, item.text, item.notes, item.result, item.fixNotes, item.purpose, item.url]
    .filter(Boolean)
    .join("\n\n")
    .trim();
}

function getProjectLocalTaskDueStatus(item) {
  if (!item.dueDate || item.status === "Done") return null;
  const today = getLocalDateValue();
  if (item.dueDate < today) return { label: "Overdue", tone: "danger" };
  if (item.dueDate === today) return { label: "Due Today", tone: "watch" };
  return null;
}

function countProjectWorkspaceItems(workspace) {
  return ["resources", "stepsTaken", "nextSteps", "notes", "brainstorming", "rules", "codexPrompts", "workflowItems", "buildLogs", "bugs"].reduce((total, key) => total + (Array.isArray(workspace[key]) ? workspace[key].length : 0), 0);
}

function renderProjectWorkspaceListForm(project, itemType, label, placeholder) {
  const workspace = getProjectWorkspace(project.id);
  const items = Array.isArray(workspace[itemType]) ? workspace[itemType] : [];
  return `
    <form class="project-workspace-form" data-project-workspace-form="${escapeHTML(itemType)}" data-project-id="${escapeHTML(project.id)}">
      <label class="full-width">${escapeHTML(label)}<textarea name="text" rows="3" placeholder="${escapeHTML(placeholder)}"></textarea></label>
      <button class="primary-btn full-width" type="submit">Add</button>
    </form>
    ${renderProjectWorkspaceItems(project.id, itemType, items)}
  `;
}

function renderProjectWorkspaceItems(projectId, itemType, items) {
  if (!items.length) {
    return `<div class="empty-state">No saved items yet.</div>`;
  }

  return `<div class="project-workspace-list">${items.map((item) => `
    <article class="project-workspace-item">
      <div>
        <span>${escapeHTML(item.createdAt || item.date || "")}</span>
        <strong>${escapeHTML(item.title || getFirstLine(item.text || item.notes || item.fixNotes || ""))}</strong>
        <p>${escapeHTML(truncateText(item.text || item.notes || item.body || item.result || item.fixNotes || "", 220))}</p>
      </div>
      <button class="danger" data-delete-project-workspace-item="${escapeHTML(item.id)}" data-project-id="${escapeHTML(projectId)}" data-workspace-type="${escapeHTML(itemType)}" type="button">Delete</button>
    </article>
  `).join("")}</div>`;
}

function renderProjectCodexWorkspace(project) {
  const workspace = getProjectWorkspace(project.id);
  const latestCodexTask = getProjectLinkedTasks(project).find((task) => itemMatchesWords(task, ["codex", "build", "test", "prompt"]));
  return `
    <form class="project-workspace-form" data-project-workspace-form="codexPrompts" data-project-id="${escapeHTML(project.id)}">
      <label>Prompt Title<input name="title" type="text" placeholder="Codex prompt or testing checklist"></label>
      <label class="full-width">Prompt / Rule<textarea name="text" rows="4" placeholder="Prompt rule, saved prompt, checklist, or next Codex task..."></textarea></label>
      <button class="primary-btn full-width" type="submit">Save Codex Note</button>
    </form>
    <div class="project-detail-note"><strong>Latest Codex Task</strong><p>${escapeHTML(latestCodexTask ? latestCodexTask.title : "No Codex-related task connected yet.")}</p></div>
    ${renderProjectWorkspaceItems(project.id, "codexPrompts", workspace.codexPrompts || [])}
  `;
}

function renderProjectWorkflowPanel(project) {
  const workspace = getProjectWorkspace(project.id);
  const steps = ["Idea", "Task", "Codex Prompt", "Build Log", "Test Result", "Lesson Learned"];
  return `
    <div class="project-workflow-steps">${steps.map((step, index) => `<span><b>${index + 1}</b>${escapeHTML(step)}</span>`).join("")}</div>
    ${renderProjectWorkspaceListForm(project, "workflowItems", "Workflow note", "Where is this project in the flow? What moved forward?")}
  `;
}

function renderProjectWorkspaceBuildLogs(project) {
  const workspace = getProjectWorkspace(project.id);
  return `
    <form class="project-workspace-form" data-project-workspace-form="buildLogs" data-project-id="${escapeHTML(project.id)}">
      <label>Date<input name="date" type="date" value="${escapeHTML(getLocalDateValue())}"></label>
      <label>What Changed<input name="title" type="text" placeholder="Change or build log title"></label>
      <label>Result<input name="result" type="text" placeholder="Result, test outcome, or status"></label>
      <label class="full-width">Notes<textarea name="notes" rows="3" placeholder="Details, related Codex prompt, lesson, or follow-up..."></textarea></label>
      <button class="primary-btn full-width" type="submit">Add Build Log</button>
    </form>
    ${renderProjectWorkspaceItems(project.id, "buildLogs", workspace.buildLogs || [])}
    ${renderProgressLogPanel(project)}
  `;
}

function renderProjectWorkspaceBugs(project) {
  const workspace = getProjectWorkspace(project.id);
  return `
    <form class="project-workspace-form" data-project-workspace-form="bugs" data-project-id="${escapeHTML(project.id)}">
      <label>Bug Title<input name="title" type="text" placeholder="Bug or fix title"></label>
      <label>Status<select name="status"><option>Open</option><option>In Progress</option><option>Fixed</option><option>Won't Fix</option></select></label>
      <label>Severity<select name="severity"><option>Low</option><option selected>Medium</option><option>High</option></select></label>
      <label>Date<input name="date" type="date" value="${escapeHTML(getLocalDateValue())}"></label>
      <label class="full-width">Fix Notes<textarea name="fixNotes" rows="3" placeholder="What broke, what fixed it, and what to test next..."></textarea></label>
      <button class="primary-btn full-width" type="submit">Add Bug / Fix</button>
    </form>
    ${renderProjectWorkspaceItems(project.id, "bugs", workspace.bugs || [])}
  `;
}

function renderProjectWorkspaceActions(project) {
  const tasks = getProjectLinkedTasks(project);
  return `
    <form class="project-workspace-form" data-project-action-form="${escapeHTML(project.id)}">
      <label>Action Title<input name="title" type="text" placeholder="Project-specific next action" required></label>
      <label>Priority<select name="priority"><option>High</option><option selected>Medium</option><option>Low</option></select></label>
      <label>Due Date<input name="dueDate" type="date"></label>
      <label class="full-width">Notes<textarea name="notes" rows="3" placeholder="Context, blocker, or Codex handoff..."></textarea></label>
      <button class="primary-btn full-width" type="submit">Add Project Action</button>
    </form>
    ${renderProjectMiniList(tasks.map((task) => createProjectPanelItem(task.done ? "Done" : "Next Action", task.title, task.notes || task.priority, "actions", task.dueDate || task.createdAt, task.tags)), "No project-specific next actions yet.")}
  `;
}

function renderProjectRelatedItemsWorkspace(project) {
  const relatedItems = [
    ...getRelatedItemsForProject(project),
    ...getRelatedScheduleItemsForProject(project),
    ...getRelatedMoneyItemsForProject(project),
    ...getRelatedCaptureItemsForProject(project)
  ];
  return renderProjectMiniList(relatedItems, "No related items found yet. Add relatedProject or matching tags across the app to connect context.");
}

function getRelatedScheduleItemsForProject(project) {
  const name = String(project.name || "").toLowerCase();
  return scheduleItems
    .filter((item) => String(item.relatedProject || "").toLowerCase() === name)
    .map((item) => createProjectPanelItem("Scheduler", item.title, `${item.date || ""} ${item.notes || ""}`, "scheduler", item.date || item.createdAt, []));
}

function getRelatedMoneyItemsForProject(project) {
  const name = String(project.name || "").toLowerCase();
  return moneyEntries
    .filter((entry) => String(entry.relatedProject || "").toLowerCase() === name)
    .map((entry) => createProjectPanelItem("Money Tracker", entry.title, `${entry.type || ""} ${formatMoney(Number(entry.amount) || 0)} ${entry.category || ""}`, "moneyTracker", entry.date || entry.createdAt, []));
}

function getRelatedCaptureItemsForProject(project) {
  const name = String(project.name || "").toLowerCase();
  return (appData.captureHistory || [])
    .filter((item) => String(item.relatedProject || "").toLowerCase() === name || String(item.title || "").toLowerCase().includes(name))
    .map((item) => createProjectPanelItem("Quick Capture", item.title, item.details || item.intent || "", "quickCapture", item.createdAt, item.tags));
}

function getProjectLastUpdatedRaw(project) {
  const latestLog = getLatestProgressLog(project);
  return latestLog ? latestLog.date || latestLog.createdAt : project.updatedAt || project.createdAt || "";
}

function addProjectWorkspaceItem(projectId, itemType, form) {
  const project = appData.projects.find((item) => item.id === projectId);
  if (!project) return;

  const workspace = getProjectWorkspace(projectId);
  if (!Array.isArray(workspace[itemType])) workspace[itemType] = [];
  const formData = new FormData(form);
  const now = new Date().toLocaleString();
  const title = String(formData.get("title") || "").trim();
  const text = String(formData.get("text") || "").trim();
  const body = String(formData.get("body") || "").trim();
  const notes = String(formData.get("notes") || "").trim();
  const fixNotes = String(formData.get("fixNotes") || "").trim();
  const purpose = String(formData.get("purpose") || "").trim();
  const url = String(formData.get("url") || "").trim();

  if (!title && !text && !body && !notes && !fixNotes && !purpose && !url) {
    return;
  }

  workspace[itemType].unshift({
    id: Date.now().toString() + Math.random().toString(16).slice(2),
    title: title || getFirstLine(text || body || notes || fixNotes || purpose || url),
    text,
    body,
    notes,
    purpose,
    url,
    type: String(formData.get("type") || "").trim(),
    priority: String(formData.get("priority") || "").trim(),
    dueDate: String(formData.get("dueDate") || "").trim(),
    stage: String(formData.get("stage") || "").trim(),
    result: String(formData.get("result") || "").trim(),
    status: String(formData.get("status") || "").trim(),
    severity: String(formData.get("severity") || "").trim(),
    date: String(formData.get("date") || "").trim(),
    fixNotes,
    createdAt: now,
    updatedAt: now
  });

  workspace.updatedAt = now;
  saveProjectWorkspaces();
  form.reset();
  renderProjects();
}

function saveProjectBrief(projectId, form) {
  const project = appData.projects.find((item) => item.id === projectId);
  if (!project) return;

  const workspace = getProjectWorkspace(projectId);
  const formData = new FormData(form);
  const now = new Date().toLocaleString();
  const projectTitle = formData.get("projectTitle").trim();

  if (projectTitle) project.name = projectTitle;
  project.status = formData.get("currentStatus") || project.status;
  project.priority = formData.get("mainPriority") || project.priority;
  project.description = formData.get("goal").trim() || project.description;
  workspace.brief = {
    goal: formData.get("goal").trim(),
    whyItMatters: formData.get("whyItMatters").trim(),
    successLooksLike: formData.get("successLooksLike").trim(),
    currentStatus: formData.get("currentStatus"),
    mainPriority: formData.get("mainPriority"),
    updatedAt: now
  };
  workspace.updatedAt = now;
  saveData();
  saveProjectWorkspaces();
  renderProjects();
}

function deleteProjectWorkspaceItem(projectId, itemType, itemId) {
  const workspace = getProjectWorkspace(projectId);
  if (!Array.isArray(workspace[itemType])) return;
  workspace[itemType] = workspace[itemType].filter((item) => item.id !== itemId);
  workspace.updatedAt = new Date().toLocaleString();
  saveProjectWorkspaces();
  renderProjects();
}

function editProjectWorkspaceItem(projectId, itemType, itemId) {
  const workspace = getProjectWorkspace(projectId);
  const item = Array.isArray(workspace[itemType]) ? workspace[itemType].find((entry) => entry.id === itemId) : null;
  if (!item) return;

  const title = prompt("Title", item.title || "");
  if (title === null) return;
  const body = prompt("Notes / body", getProjectWorkspaceItemBody(item));
  if (body === null) return;

  item.title = title.trim() || item.title;
  item.body = body.trim();
  item.text = item.text && !item.body ? body.trim() : item.text;
  item.notes = item.notes && !item.body ? body.trim() : item.notes;
  item.updatedAt = new Date().toLocaleString();
  workspace.updatedAt = item.updatedAt;
  saveProjectWorkspaces();
  renderProjects();
}

function toggleProjectLocalTask(projectId, taskId) {
  const workspace = getProjectWorkspace(projectId);
  const task = workspace.nextSteps.find((item) => item.id === taskId);
  if (!task) return;
  task.status = task.status === "Done" ? "In Progress" : "Done";
  task.updatedAt = new Date().toLocaleString();
  workspace.updatedAt = task.updatedAt;
  saveProjectWorkspaces();
  renderProjects();
}

function addProjectActionFromWorkspace(projectId, form) {
  const project = appData.projects.find((item) => item.id === projectId);
  if (!project) return;

  const formData = new FormData(form);
  const title = formData.get("title").trim();
  if (!title) return;

  appData.actions.unshift(createTask({
    title,
    relatedProject: project.name,
    priority: formData.get("priority"),
    dueDate: formData.get("dueDate"),
    notes: formData.get("notes").trim(),
    tags: parseTags(`Project, ${project.name}`)
  }));

  saveData();
  form.reset();
  renderProjects();
}

function renderProjectIntakeForm() {
  const tagSuggestions = suggestedTags.join(", ");

  return `
    <form class="project-form projects-intake-form" data-project-form="true">
      <label>Project Name<input name="name" type="text" placeholder="Project name" required></label>
      <label>Status<select name="status"><option>Active</option><option>Waiting</option><option>Later</option><option>Completed</option></select></label>
      <label>Priority<select name="priority"><option>High</option><option selected>Medium</option><option>Low</option></select></label>
      <label>Tags<input name="tags" type="text" placeholder="Tags: Website, Codex, Important"></label>
      <label class="full-width">Description<textarea name="description" rows="3" placeholder="What is this project about?"></textarea></label>
      <label class="full-width">Next Action<textarea name="nextAction" rows="2" placeholder="What is the next concrete step?"></textarea></label>
      <label class="full-width">Notes<textarea name="notes" rows="3" placeholder="Rules, links, blockers, Codex prompts, or lessons..."></textarea></label>
      <div class="suggested-tags">Suggested tags: ${tagSuggestions}</div>
      <button class="primary-btn full-width" type="submit">Add Project</button>
    </form>
  `;
}

function renderProjectCards(projects) {
  if (projects.length === 0) {
    return `<div class="empty-state">${emptyMessages.projects}</div>`;
  }

  return `<div class="entry-list project-command-list" data-project-list="true">${projects.map((project) => {
    const projectTags = Array.isArray(project.tags) ? project.tags : [];
    const projectLogs = Array.isArray(project.progressLogs) ? project.progressLogs : [];
    const latestLog = getLatestProgressLog(project);
    const relatedItems = getRelatedItemsForProject(project);
    const linkedTasks = getProjectLinkedTasks(project);
    const progress = getProjectProgressPercent(project);
    const lastUpdated = getProjectLastUpdated(project);
    const tagDisplay = projectTags.length > 0
      ? `<div class="tag-list">${projectTags.map((tag) => `<span class="tag-pill">${escapeHTML(tag)}</span>`).join("")}</div>`
      : "";
    const pinnedLabel = project.pinned ? `<div class="pin-label">Pinned</div>` : "";
    const pinButtonText = project.pinned ? "Unpin" : "Pin";

    if (editingProjectId === project.id) {
      return `
        <article class="project-card ${project.pinned ? "pinned" : ""}" data-project-card="${project.id}">
          ${pinnedLabel}
          <div class="project-edit-grid">
            <label>
              Project Name
              <input name="editName" type="text" value="${escapeHTML(project.name)}">
            </label>
            <label>
              Status
              <select name="editStatus">
                ${renderProjectOptions(["Active", "Waiting", "Later", "Completed"], project.status)}
              </select>
            </label>
            <label>
              Priority
              <select name="editPriority">
                ${renderProjectOptions(["High", "Medium", "Low"], project.priority)}
              </select>
            </label>
            <label>
              Tags
              <input name="editTags" type="text" value="${escapeHTML(projectTags.join(", "))}">
            </label>
            <label class="full-width">
              Description
              <textarea name="editDescription" rows="3">${escapeHTML(project.description)}</textarea>
            </label>
            <label class="full-width">
              Next Action
              <textarea name="editNextAction" rows="2">${escapeHTML(project.nextAction)}</textarea>
            </label>
            <label class="full-width">
              Notes
              <textarea name="editNotes" rows="3">${escapeHTML(project.notes)}</textarea>
            </label>
          </div>
          <div class="entry-meta">Added ${project.createdAt}</div>
          <div class="entry-actions">
            <button class="save-edit-btn" data-save-project-id="${project.id}">Save Project</button>
            <button class="cancel-edit-btn" data-cancel-project-edit="true">Cancel</button>
          </div>
        </article>
      `;
    }

    return `
      <article class="project-card project-command-card collapsible-card ${getCardExpandClass("projects", project.id)} ${project.pinned ? "pinned" : ""}">
        ${pinnedLabel}
        <div class="project-header">
          <div>
            <h3>${escapeHTML(project.name)}</h3>
            <div class="entry-meta">Last updated ${escapeHTML(lastUpdated)}</div>
          </div>
          <div class="project-badges">
            <span class="project-badge">${escapeHTML(project.status)}</span>
            <span class="project-badge">${escapeHTML(project.priority)} Priority</span>
            <span class="project-badge">${linkedTasks.filter((task) => !task.done).length} Open Tasks</span>
          </div>
          ${renderDetailsToggle("projects", project.id)}
        </div>
        ${tagDisplay}
        <div class="project-command-progress">
          <div><span>Workspace Progress</span><strong>${progress}%</strong></div>
          <i><b style="width:${progress}%"></b></i>
        </div>
        <div class="project-next-action-strip">
          <span>Next Action</span>
          <strong>${escapeHTML(project.nextAction || "No next action set.")}</strong>
        </div>
        <div class="card-details">
        <div class="project-detail-grid">
          <div class="project-detail">
            <span>Description</span>
            <p>${escapeHTML(project.description || "No description yet.")}</p>
          </div>
          <div class="project-detail">
            <span>Next Action</span>
            <p>${escapeHTML(project.nextAction || "No next action yet.")}</p>
          </div>
          <div class="project-detail full-width">
            <span>Notes</span>
            <p>${escapeHTML(project.notes || "No notes yet.")}</p>
          </div>
          <div class="project-detail full-width">
            <span>Latest Progress Log</span>
            <p>${latestLog ? `${escapeHTML(formatDateForDisplay(latestLog.date))} · ${escapeHTML(latestLog.updateType)} · ${escapeHTML(latestLog.title)}` : "No progress logs yet."}</p>
          </div>
          <div class="project-detail full-width">
            <span>Project Workspace</span>
            <p>${escapeHTML(getProjectWorkspaceSummary(project))}</p>
          </div>
          <div class="project-detail full-width">
            <span>Smart Related Items</span>
            ${renderSmartList(relatedItems, "No related items found yet. Add matching related projects or tags to connect this project.")}
          </div>
        </div>
        ${openProgressProjectId === project.id ? renderProgressLogPanel(project) : ""}
        <div class="entry-actions">
          <button class="pin-btn" data-pin-section="projects" data-pin-id="${project.id}">${pinButtonText}</button>
          <button class="edit-btn" data-edit-project-id="${project.id}">Edit</button>
          <button class="secondary-btn" data-toggle-progress-project-id="${project.id}">${openProgressProjectId === project.id ? "Hide Logs" : `Progress Logs (${projectLogs.length})`}</button>
          <button class="delete-btn" data-delete-section="projects" data-delete-id="${project.id}">Delete</button>
        </div>
        </div>
      </article>
    `;
  }).join("")}</div>`;
}

function getProjectLinkedTasks(project) {
  const projectName = String(project.name || "").toLowerCase();
  return appData.actions.filter((task) => String(task.relatedProject || "").toLowerCase() === projectName);
}

function getProjectProgressPercent(project) {
  const linkedTasks = getProjectLinkedTasks(project);
  const doneTasks = linkedTasks.filter((task) => task.done).length;
  const hasNextAction = Boolean(project.nextAction && project.nextAction.trim());
  const hasLogs = Array.isArray(project.progressLogs) && project.progressLogs.length > 0;
  const taskScore = linkedTasks.length ? Math.round((doneTasks / linkedTasks.length) * 55) : 0;
  const statusScore = project.status === "Completed" ? 100 : project.status === "Active" ? 20 : project.status === "Waiting" ? 12 : 8;
  return Math.min(100, Math.max(statusScore, taskScore + (hasNextAction ? 20 : 0) + (hasLogs ? 25 : 0)));
}

function getProjectLastUpdated(project) {
  const latestLog = getLatestProgressLog(project);
  return formatProjectDateLabel(latestLog ? latestLog.date || latestLog.createdAt : project.updatedAt || project.createdAt);
}

function formatProjectDateLabel(dateValue) {
  if (!dateValue) return "No date";
  const date = new Date(dateValue);
  if (!Number.isNaN(date.getTime())) {
    return date.toLocaleDateString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric"
    });
  }
  return String(dateValue);
}

function getProjectWorkspaceSummary(project) {
  const taskCount = getProjectLinkedTasks(project).filter((task) => !task.done).length;
  const logCount = Array.isArray(project.progressLogs) ? project.progressLogs.length : 0;
  const relatedCount = getRelatedItemsForProject(project).length;
  return `${taskCount} open task${taskCount === 1 ? "" : "s"} · ${logCount} build log${logCount === 1 ? "" : "s"} · ${relatedCount} related item${relatedCount === 1 ? "" : "s"}`;
}

function getProjectNeedingAttention(projects) {
  return projects.find((project) => project.priority === "High" && project.status === "Active")
    || projects.find((project) => project.status === "Active" && !project.nextAction)
    || projects.find((project) => project.status === "Waiting")
    || projects[0];
}

function getProjectAttentionReason(project) {
  if (project.priority === "High" && project.status === "Active") return "High-priority active project. Review its next action and latest build log.";
  if (project.status === "Active" && !project.nextAction) return "Active project has no next action set.";
  if (project.status === "Waiting") return "Waiting project may need an unblock decision.";
  return project.nextAction || project.description || "Open this project and add the next concrete step.";
}

function renderProjectRulesPanel() {
  const items = getProjectKnowledgeItems(["rule", "rules", "constraint", "standard", "decision"], ["notes", "archiveLibrary", "journal"]).slice(0, 8);
  return renderProjectMiniList(items, "No project rules found yet. Add notes with words like rule, standard, constraint, or decision.");
}

function renderProjectCodexRulesPanel() {
  const items = [
    ...appData.library.map((entry) => createProjectPanelItem("Prompt Library", getFirstLine(entry.text), entry.text, "library", entry.createdAt, entry.tags)),
    ...appData.experiments.map((experiment) => createProjectPanelItem("Codex", experiment.name, experiment.promptUsed || experiment.goal || experiment.lesson, "experiments", experiment.date || experiment.createdAt, experiment.tags))
  ].filter((item) => itemMatchesProjectWords(item, ["codex", "prompt", "handoff", "test", "build"])).slice(0, 8);
  return renderProjectMiniList(items, "No Codex prompt rules yet. Save Codex prompts, handoffs, or experiment notes linked to a project.");
}

function renderProjectBuildLogsPanel() {
  const logs = appData.projects.flatMap((project) => {
    return (project.progressLogs || []).map((log) => createProjectPanelItem(project.name, log.title, `${log.updateType} · ${log.notes}`, "projects", log.date || log.createdAt, []));
  }).sort((first, second) => compareDates(second.createdAt, first.createdAt)).slice(0, 10);
  return renderProjectMiniList(logs, "No build logs yet. Open a project and add a progress log.");
}

function renderProjectBugsPanel() {
  const logs = appData.projects.flatMap((project) => {
    return (project.progressLogs || [])
      .filter((log) => itemMatchesProjectWords(log, ["bug", "fix", "blocker", "broken", "error", "failed", "failure"]))
      .map((log) => createProjectPanelItem(project.name, log.title, `${log.updateType} · ${log.notes}`, "projects", log.date || log.createdAt, []));
  }).slice(0, 8);
  return renderProjectMiniList(logs, "No bugs or fixes logged yet. Add blockers or fix notes in project progress logs.");
}

function renderProjectNextActionsPanel() {
  const tasks = appData.actions
    .filter((task) => !task.done && task.relatedProject)
    .map((task) => createProjectPanelItem(task.relatedProject, task.title, task.notes || task.priority || "Open next action", "actions", task.dueDate || task.createdAt, task.tags))
    .slice(0, 10);
  return renderProjectMiniList(tasks, "No linked next actions yet. Add tasks with a related project.");
}

function renderProjectRelatedNotesPanel() {
  const items = [
    ...getProjectKnowledgeItems(["project", "lesson", "note", "build"], ["notes", "archiveLibrary", "links", "journal"]),
    ...appData.content.map((item) => createProjectPanelItem("Content", item.title, item.outline || item.hook, "content", item.createdAt, item.tags))
  ].slice(0, 10);
  return renderProjectMiniList(items, "No related notes yet. Add matching related projects or shared tags to notes, library items, links, or content.");
}

function getProjectKnowledgeItems(words, sectionKeys) {
  return sectionKeys.flatMap((sectionKey) => {
    return (appData[sectionKey] || []).map((entry) => {
      const title = entry.title || entry.name || getFirstLine(entry.text || entry.notes || entry.description || "");
      const body = entry.text || entry.notes || entry.description || entry.url || "";
      return createProjectPanelItem(getSectionLabel(sectionKey), title, body, sectionKey, entry.createdAt || entry.date, entry.tags);
    });
  }).filter((item) => itemMatchesProjectWords(item, words));
}

function createProjectPanelItem(source, title, body, sectionKey, createdAt, tags = []) {
  return {
    source,
    title: title || "Untitled",
    body: body || "",
    sectionKey,
    createdAt: createdAt || "",
    tags: Array.isArray(tags) ? tags : []
  };
}

function itemMatchesProjectWords(item, words) {
  const text = `${item.title || ""} ${item.body || ""} ${(item.tags || []).join(" ")}`.toLowerCase();
  return words.some((word) => text.includes(word.toLowerCase()));
}

function renderProjectMiniList(items, emptyText) {
  if (!items.length) {
    return `<div class="empty-state">${escapeHTML(emptyText)}</div>`;
  }

  return `<div class="project-mini-list">${items.map((item) => `
    <article class="project-mini-item">
      <div>
        <span>${escapeHTML(item.source)}</span>
        <strong>${escapeHTML(item.title)}</strong>
        <p>${escapeHTML(makeSnippet(item.body || "No extra context saved."))}</p>
      </div>
      <button data-go-section="${escapeHTML(item.sectionKey)}" type="button">Open</button>
    </article>
  `).join("")}</div>`;
}

function renderProgressLogPanel(project) {
  const logs = [...project.progressLogs].sort((firstLog, secondLog) => {
    return (secondLog.date || "").localeCompare(firstLog.date || "");
  });

  return `
    <div class="progress-log-panel">
      <form class="progress-log-form" data-progress-form="${project.id}">
        <label>
          Date
          <input name="date" type="date" value="${getTodayDateValue()}">
        </label>
        <label>
          Update Type
          <select name="updateType">
            <option>Progress</option>
            <option>Win</option>
            <option>Blocker</option>
            <option>Decision</option>
            <option>Lesson</option>
            <option>Next Step</option>
          </select>
        </label>
        <label class="full-width">
          Title
          <input name="title" type="text" placeholder="Short update title">
        </label>
        <label class="full-width">
          Notes
          <textarea name="notes" rows="3" placeholder="What happened, what changed, or what should be remembered?"></textarea>
        </label>
        <button class="primary-btn full-width" type="submit">Add Progress Log</button>
      </form>
      <div class="progress-log-list">
        ${logs.length > 0 ? logs.map((log) => renderProgressLogItem(project.id, log)).join("") : `<div class="empty-state">${emptyMessages.progressLogs}</div>`}
      </div>
    </div>
  `;
}

function renderProgressLogItem(projectId, log) {
  if (editingProgressLogId === log.id) {
    return `
      <article class="progress-log-item" data-progress-log-card="${log.id}">
        <div class="progress-log-form">
          <label>
            Date
            <input name="editLogDate" type="date" value="${escapeHTML(log.date)}">
          </label>
          <label>
            Update Type
            <select name="editLogType">
              ${renderProjectOptions(["Progress", "Win", "Blocker", "Decision", "Lesson", "Next Step"], log.updateType)}
            </select>
          </label>
          <label class="full-width">
            Title
            <input name="editLogTitle" type="text" value="${escapeHTML(log.title)}">
          </label>
          <label class="full-width">
            Notes
            <textarea name="editLogNotes" rows="3">${escapeHTML(log.notes)}</textarea>
          </label>
        </div>
        <div class="entry-actions">
          <button class="save-edit-btn" data-save-progress-project-id="${projectId}" data-save-progress-log-id="${log.id}">Save Log</button>
          <button class="cancel-edit-btn" data-cancel-progress-edit="true">Cancel</button>
        </div>
      </article>
    `;
  }

  return `
    <article class="progress-log-item">
      <div class="progress-log-head">
        <div>
          <strong>${escapeHTML(log.title)}</strong>
          <div class="entry-meta">${escapeHTML(formatDateForDisplay(log.date))} · ${escapeHTML(log.updateType)}</div>
        </div>
      </div>
      <p>${escapeHTML(log.notes || "No notes added.")}</p>
      <div class="entry-actions">
        <button class="edit-btn" data-edit-progress-log-id="${log.id}">Edit</button>
        <button class="delete-btn" data-delete-progress-project-id="${projectId}" data-delete-progress-log-id="${log.id}">Delete</button>
      </div>
    </article>
  `;
}

function getLatestProgressLog(project) {
  if (!Array.isArray(project.progressLogs) || project.progressLogs.length === 0) {
    return null;
  }

  return [...project.progressLogs].sort((firstLog, secondLog) => {
    return (secondLog.date || "").localeCompare(firstLog.date || "");
  })[0];
}

function renderTasks() {
  if (document.querySelector(".actions-command-shell")) {
    renderNextActionsCommandPage();
    return;
  }

  const list = document.querySelector("[data-task-list]");
  const tasks = getFilteredTasks();

  if (!list) {
    return;
  }

  if (tasks.length === 0) {
    list.innerHTML = `<div class="empty-state">${emptyMessages.actions}</div>`;
    return;
  }

  list.innerHTML = tasks.map((task) => {
    const taskTags = Array.isArray(task.tags) ? task.tags : [];
    const tagDisplay = taskTags.length > 0
      ? `<div class="tag-list">${taskTags.map((tag) => `<span class="tag-pill">${escapeHTML(tag)}</span>`).join("")}</div>`
      : "";
    const pinnedLabel = task.pinned ? `<div class="pin-label">Pinned</div>` : "";
    const pinButtonText = task.pinned ? "Unpin" : "Pin";
    const doneButtonText = task.done ? "Mark Not Done" : "Mark Done";
    const dueDateText = task.dueDate || "No due date";

    if (editingTaskId === task.id) {
      return `
        <article class="project-card ${task.done ? "done" : ""} ${task.pinned ? "pinned" : ""}" data-task-card="${task.id}">
          ${pinnedLabel}
          <div class="project-edit-grid">
            <label>
              Task Title
              <input name="editTaskTitle" type="text" value="${escapeHTML(task.title)}">
            </label>
            <label>
              Related Project
              <input name="editRelatedProject" type="text" value="${escapeHTML(task.relatedProject)}">
            </label>
            <label>
              Priority
              <select name="editTaskPriority">
                ${renderProjectOptions(["High", "Medium", "Low"], task.priority)}
              </select>
            </label>
            <label>
              Due Date
              <input name="editDueDate" type="date" value="${escapeHTML(task.dueDate)}">
            </label>
            <label>
              Done Status
              <select name="editTaskDone">
                <option value="false" ${task.done ? "" : "selected"}>Not Done</option>
                <option value="true" ${task.done ? "selected" : ""}>Done</option>
              </select>
            </label>
            <label class="full-width">
              Tags
              <input name="editTaskTags" type="text" value="${escapeHTML(taskTags.join(", "))}">
            </label>
            <label class="full-width">
              Notes
              <textarea name="editTaskNotes" rows="3">${escapeHTML(task.notes)}</textarea>
            </label>
          </div>
          <div class="entry-meta">Added ${task.createdAt}</div>
          <div class="entry-actions">
            <button class="save-edit-btn" data-save-task-id="${task.id}">Save Task</button>
            <button class="cancel-edit-btn" data-cancel-task-edit="true">Cancel</button>
          </div>
        </article>
      `;
    }

    return `
      <article class="project-card collapsible-card ${getCardExpandClass("actions", task.id)} ${task.done ? "done" : ""} ${task.pinned ? "pinned" : ""}">
        ${pinnedLabel}
        <div class="project-header">
          <div>
            <h3>${escapeHTML(task.title)}</h3>
            <div class="entry-meta">Added ${task.createdAt}</div>
          </div>
          <div class="project-badges">
            <span class="project-badge">${task.done ? "Done" : "Not Done"}</span>
            <span class="project-badge">${escapeHTML(task.priority)} Priority</span>
          </div>
          ${renderDetailsToggle("actions", task.id)}
        </div>
        ${tagDisplay}
        <div class="card-details">
        <div class="project-detail-grid">
          <div class="project-detail">
            <span>Related Project</span>
            <p>${escapeHTML(task.relatedProject || "No related project")}</p>
          </div>
          <div class="project-detail">
            <span>Due Date</span>
            <p>${escapeHTML(dueDateText)}</p>
          </div>
          <div class="project-detail full-width">
            <span>Notes</span>
            <p>${escapeHTML(task.notes || "No notes yet.")}</p>
          </div>
        </div>
        <div class="entry-actions">
          <button class="pin-btn" data-pin-section="actions" data-pin-id="${task.id}">${pinButtonText}</button>
          <button class="done-btn" data-done-id="${task.id}">${doneButtonText}</button>
          <button class="edit-btn" data-edit-task-id="${task.id}">Edit</button>
          <button class="delete-btn" data-delete-section="actions" data-delete-id="${task.id}">Delete</button>
        </div>
        </div>
      </article>
    `;
  }).join("");
}

function renderNextActionsCommandPage() {
  const tasks = getFilteredTasks();
  const groups = getNextActionGroups(tasks);

  renderNextActionsPanel("header", "#actionsCommandHeader", renderNextActionsHeader(), "actions-hero-panel");
  renderNextActionsPanel("overview", "#actionsOverviewSection", renderNextActionsOverview(), "actions-overview-panel");
  renderNextActionsPanel("focus", "#actionsFocusSection", renderNextActionsFocusView(tasks), "actions-focus-panel");
  renderNextActionsPanel("add", "#actionsAddSection", renderNextActionForm(), "actions-add-panel");
  renderNextActionsPanel("dueToday", "#actionsDueTodaySection", renderActionSectionList(groups.dueToday, "No actions due today."), "actions-list-panel");
  renderNextActionsPanel("overdue", "#actionsOverdueSection", renderActionSectionList(groups.overdue, "No overdue actions."), "actions-list-panel");
  renderNextActionsPanel("highPriority", "#actionsHighPrioritySection", renderActionSectionList(groups.highPriority, "No high-priority open actions."), "actions-list-panel");
  renderNextActionsPanel("projectActions", "#actionsProjectSection", renderActionSectionList(groups.projectActions, "No project-linked actions yet."), "actions-list-panel");
  renderNextActionsPanel("later", "#actionsLaterSection", renderActionSectionList(groups.later, "No later or low-priority actions."), "actions-list-panel");
  renderNextActionsPanel("completed", "#actionsCompletedSection", renderActionSectionList(groups.completed, "No completed actions yet."), "actions-list-panel");
}

function renderNextActionsPanel(sectionKey, selector, bodyMarkup, extraClass = "") {
  const target = document.querySelector(selector);
  const meta = nextActionsPanelMeta[sectionKey];
  if (!target || !meta) return;

  target.className = `actions-panel ${extraClass} ${meta.collapsed ? "is-collapsed" : ""}`.trim();
  target.innerHTML = `
    <div class="actions-panel-head">
      <div>
        <p class="eyebrow">${escapeHTML(getNextActionSectionEyebrow(sectionKey))}</p>
        <h3>${escapeHTML(meta.title)}</h3>
        <p>${escapeHTML(meta.description)}</p>
      </div>
      <div class="actions-panel-tools">
        ${sectionKey === "header" ? `<button data-scroll-actions-add type="button">Add Action</button>` : ""}
        <button data-edit-next-action-section="${escapeHTML(sectionKey)}" type="button">Edit</button>
        <button data-toggle-next-action-section="${escapeHTML(sectionKey)}" type="button">${meta.collapsed ? "Expand" : "Collapse"}</button>
      </div>
    </div>
    <div class="actions-panel-body">${meta.collapsed ? "" : bodyMarkup}</div>
  `;
}

function getNextActionSectionEyebrow(sectionKey) {
  return {
    header: "Action Command",
    overview: "Priority Signal",
    focus: "Decision View",
    add: "Capture",
    dueToday: "Today",
    overdue: "Attention",
    highPriority: "Important",
    projectActions: "Project Work",
    later: "Later",
    completed: "Done"
  }[sectionKey] || "Actions";
}

function renderNextActionsHeader() {
  const metrics = getNextActionMetrics();
  const completedThisWeek = metrics.completedThisWeek === null ? "N/A" : metrics.completedThisWeek;

  return `
    <div class="actions-hero-content">
      <div>
        <h2>Next Actions</h2>
        <p>Decide what is urgent, what belongs to projects, and what can be knocked out quickly.</p>
      </div>
      <div class="actions-stat-grid">
        <span><strong>${metrics.open}</strong>Open</span>
        <span><strong>${metrics.overdue}</strong>Overdue</span>
        <span><strong>${metrics.dueToday}</strong>Due Today</span>
        <span><strong>${metrics.high}</strong>High Priority</span>
        <span><strong>${completedThisWeek}</strong>Completed This Week</span>
      </div>
    </div>
  `;
}

function renderNextActionsOverview() {
  const metrics = getNextActionMetrics();
  const items = [
    ["High", metrics.high, "danger"],
    ["Medium", metrics.medium, "watch"],
    ["Low", metrics.low, "cool"],
    ["Overdue", metrics.overdue, "danger"],
    ["Done", metrics.done, "good"]
  ];

  return `<div class="actions-overview-grid">${items.map(([label, value, tone]) => `
    <article>
      <span class="actions-chip ${tone}">${escapeHTML(label)}</span>
      <strong>${value}</strong>
    </article>
  `).join("")}</div>`;
}

function renderNextActionsFocusView(tasks) {
  const focusGroups = getNextActionFocusGroups(tasks);
  return `
    <div class="actions-focus-grid">
      ${Object.entries(focusGroups).map(([key, items]) => `
        <article class="actions-focus-lane">
          <h4>${escapeHTML(getFocusLaneTitle(key))}</h4>
          ${items.length ? items.slice(0, 4).map((task) => renderFocusActionRow(task)).join("") : `<p>${escapeHTML(getFocusLaneEmptyText(key))}</p>`}
        </article>
      `).join("")}
    </div>
  `;
}

function getFocusLaneTitle(key) {
  return {
    doNow: "Do Now",
    schedule: "Schedule",
    quickWins: "Quick Wins",
    later: "Later"
  }[key] || "Focus";
}

function getFocusLaneEmptyText(key) {
  return {
    doNow: "No urgent high-priority actions.",
    schedule: "No important scheduled actions.",
    quickWins: "No quick wins identified.",
    later: "No later actions."
  }[key] || "No actions.";
}

function renderFocusActionRow(task) {
  const dueStatus = getTaskDueStatus(task);
  return `
    <button class="actions-focus-row" data-edit-task-id="${escapeHTML(task.id)}" type="button">
      <strong>${escapeHTML(task.title)}</strong>
      <span>${escapeHTML(task.priority || "Medium")}${dueStatus ? ` · ${escapeHTML(dueStatus.label)}` : ""}</span>
    </button>
  `;
}

function renderNextActionForm() {
  const tagSuggestions = suggestedTags.join(", ");
  return `
    <form class="actions-form" data-task-form="true">
      <label>Task Title<input name="title" type="text" placeholder="Next action title" required></label>
      <label>Related Project<input name="relatedProject" type="text" placeholder="Project name"></label>
      <label>Priority<select name="priority"><option>High</option><option selected>Medium</option><option>Low</option></select></label>
      <label>Due Date<input name="dueDate" type="date"></label>
      <label class="full-width">Tags<input name="tags" type="text" placeholder="Tags: Important, Codex, Website"></label>
      <label class="full-width">Notes<textarea name="notes" rows="3" placeholder="Extra task notes, blockers, or context..."></textarea></label>
      <div class="suggested-tags full-width">Suggested tags: ${tagSuggestions}</div>
      <button class="primary-btn full-width" type="submit">Add Task</button>
    </form>
  `;
}

function renderActionSectionList(tasks, emptyText) {
  if (!tasks.length) {
    return `<div class="empty-state">${escapeHTML(emptyText)}</div>`;
  }

  return `<div class="actions-card-grid">${tasks.map(renderNextActionCard).join("")}</div>`;
}

function renderNextActionCard(task) {
  const taskTags = Array.isArray(task.tags) ? task.tags : [];
  const dueStatus = getTaskDueStatus(task);
  const isEditing = editingTaskId === task.id;
  const notes = String(task.notes || "").trim();
  const preview = truncateText(notes, 190);
  const isExpanded = expandedNextActionNotes[task.id] === true || isEditing;
  const hasLongNotes = notes.length > preview.length;
  const notesText = isExpanded || !hasLongNotes ? notes : preview;
  const pinButtonText = task.pinned ? "Unpin" : "Pin";
  const doneButtonText = task.done ? "Mark Not Done" : "Mark Done";

  if (isEditing) {
    return `
      <article class="actions-card is-editing ${task.done ? "is-done" : ""}" data-task-card="${escapeHTML(task.id)}">
        <div class="project-edit-grid">
          <label>Task Title<input name="editTaskTitle" type="text" value="${escapeHTML(task.title)}"></label>
          <label>Related Project<input name="editRelatedProject" type="text" value="${escapeHTML(task.relatedProject)}"></label>
          <label>Priority<select name="editTaskPriority">${renderProjectOptions(["High", "Medium", "Low"], task.priority)}</select></label>
          <label>Due Date<input name="editDueDate" type="date" value="${escapeHTML(task.dueDate)}"></label>
          <label>Done Status<select name="editTaskDone"><option value="false" ${task.done ? "" : "selected"}>Not Done</option><option value="true" ${task.done ? "selected" : ""}>Done</option></select></label>
          <label class="full-width">Tags<input name="editTaskTags" type="text" value="${escapeHTML(taskTags.join(", "))}"></label>
          <label class="full-width">Notes<textarea name="editTaskNotes" rows="4">${escapeHTML(task.notes)}</textarea></label>
        </div>
        <div class="actions-card-actions">
          <button class="save-edit-btn" data-save-task-id="${escapeHTML(task.id)}" type="button">Save Task</button>
          <button class="cancel-edit-btn" data-cancel-task-edit="true" type="button">Cancel</button>
        </div>
      </article>
    `;
  }

  return `
    <article class="actions-card ${task.done ? "is-done" : ""} ${task.pinned ? "pinned" : ""}" data-task-card="${escapeHTML(task.id)}">
      <div class="actions-card-top">
        <label class="actions-done-check">
          <input type="checkbox" data-done-id="${escapeHTML(task.id)}" ${task.done ? "checked" : ""}>
          <span>${task.done ? "Done" : "Open"}</span>
        </label>
        <span>${escapeHTML(task.createdAt || "")}</span>
      </div>
      <h4>${escapeHTML(task.title)}</h4>
      <div class="actions-chip-row">
        <span class="actions-chip ${escapeHTML(getActionPriorityTone(task.priority))}">${escapeHTML(task.priority || "Medium")}</span>
        ${dueStatus ? `<span class="actions-chip ${escapeHTML(dueStatus.tone)}">${escapeHTML(dueStatus.label)}</span>` : `<span class="actions-chip muted">No due date</span>`}
        ${task.relatedProject ? `<span class="actions-chip project">${escapeHTML(task.relatedProject)}</span>` : ""}
        ${taskTags.slice(0, 3).map((tag) => `<span class="actions-chip muted">${escapeHTML(tag)}</span>`).join("")}
      </div>
      ${notesText ? `<p>${escapeHTML(notesText)}</p>` : `<p class="muted">No notes yet.</p>`}
      ${hasLongNotes ? `<button class="actions-read-more" data-toggle-next-action-note="${escapeHTML(task.id)}" type="button">${isExpanded ? "Show less" : "Keep reading"}</button>` : ""}
      <div class="actions-card-actions">
        <button class="pin-btn" data-pin-section="actions" data-pin-id="${escapeHTML(task.id)}" type="button">${pinButtonText}</button>
        <button class="done-btn" data-done-id="${escapeHTML(task.id)}" type="button">${doneButtonText}</button>
        <button class="edit-btn" data-edit-task-id="${escapeHTML(task.id)}" type="button">Edit</button>
        <button class="delete-btn danger" data-delete-section="actions" data-delete-id="${escapeHTML(task.id)}" type="button">Delete</button>
      </div>
    </article>
  `;
}

function getNextActionGroups(tasks) {
  const today = getLocalDateValue();
  const openTasks = tasks.filter((task) => !task.done);

  return {
    dueToday: openTasks.filter((task) => task.dueDate === today),
    overdue: openTasks.filter((task) => task.dueDate && task.dueDate < today),
    highPriority: openTasks.filter((task) => task.priority === "High"),
    projectActions: openTasks.filter((task) => task.relatedProject),
    later: openTasks.filter((task) => task.priority === "Low" || !task.dueDate),
    completed: tasks.filter((task) => task.done)
  };
}

function getNextActionFocusGroups(tasks) {
  const today = getLocalDateValue();
  const openTasks = tasks.filter((task) => !task.done);

  return {
    doNow: openTasks.filter((task) => task.priority === "High" && (!task.dueDate || task.dueDate <= today)),
    schedule: openTasks.filter((task) => task.priority === "High" && task.dueDate && task.dueDate > today),
    quickWins: openTasks.filter((task) => ["Low", "Medium"].includes(task.priority) && !String(task.notes || "").includes("\n")),
    later: openTasks.filter((task) => task.priority === "Low" || !task.dueDate)
  };
}

function getNextActionMetrics() {
  const today = getLocalDateValue();
  return {
    open: appData.actions.filter((task) => !task.done).length,
    overdue: appData.actions.filter((task) => !task.done && task.dueDate && task.dueDate < today).length,
    dueToday: appData.actions.filter((task) => !task.done && task.dueDate === today).length,
    high: appData.actions.filter((task) => !task.done && task.priority === "High").length,
    medium: appData.actions.filter((task) => !task.done && task.priority === "Medium").length,
    low: appData.actions.filter((task) => !task.done && task.priority === "Low").length,
    done: appData.actions.filter((task) => task.done).length,
    completedThisWeek: getCompletedActionsThisWeekCount()
  };
}

function getCompletedActionsThisWeekCount() {
  const doneWithDates = appData.actions.filter((task) => task.done && (task.completedAt || task.updatedAt));
  if (!doneWithDates.length) return null;

  const today = new Date();
  const weekStart = new Date(today);
  weekStart.setDate(today.getDate() - 6);
  weekStart.setHours(0, 0, 0, 0);

  return doneWithDates.filter((task) => {
    const date = new Date(task.completedAt || task.updatedAt);
    return !Number.isNaN(date.getTime()) && date >= weekStart;
  }).length;
}

function getActionPriorityTone(priority) {
  if (priority === "High") return "danger";
  if (priority === "Low") return "cool";
  return "watch";
}

function toggleNextActionNote(taskId) {
  expandedNextActionNotes[taskId] = expandedNextActionNotes[taskId] !== true;
  renderTasks();
}

function toggleNextActionSection(sectionKey) {
  if (!nextActionsPanelMeta[sectionKey]) return;
  nextActionsPanelMeta[sectionKey].collapsed = !nextActionsPanelMeta[sectionKey].collapsed;
  saveNextActionsPanelMeta();
  renderTasks();
}

function editNextActionSection(sectionKey) {
  const meta = nextActionsPanelMeta[sectionKey];
  if (!meta) return;

  const title = prompt("Section title", meta.title);
  if (title === null) return;

  const description = prompt("Section description", meta.description);
  if (description === null) return;

  meta.title = title.trim() || meta.title;
  meta.description = description.trim() || meta.description;
  saveNextActionsPanelMeta();
  renderTasks();
}

function addScheduleItem(form) {
  const formData = new FormData(form);
  const item = createScheduleItem({
    title: formData.get("title").trim(),
    date: formData.get("date"),
    startTime: formData.get("startTime"),
    endTime: formData.get("endTime"),
    type: formData.get("type"),
    relatedProject: formData.get("relatedProject").trim(),
    priority: formData.get("priority"),
    notes: formData.get("notes").trim()
  });

  scheduleItems.unshift(item);
  saveScheduleItems();
  form.reset();
  form.querySelector('[name="date"]').value = getLocalDateValue();
  renderAll();
}

function createScheduleItem(itemData) {
  const now = new Date().toLocaleString();

  return {
    id: Date.now().toString() + Math.random().toString(16).slice(2),
    title: itemData.title || "Untitled Schedule Item",
    date: normalizeDateValue(itemData.date) || getLocalDateValue(),
    startTime: itemData.startTime || "",
    endTime: itemData.endTime || "",
    type: itemData.type || "Work Block",
    relatedProject: itemData.relatedProject || "",
    priority: itemData.priority || "Medium",
    notes: itemData.notes || "",
    done: false,
    createdAt: now,
    updatedAt: now
  };
}

function renderScheduler() {
  const todayList = document.querySelector("#scheduleTodayList");
  const selectedDayList = document.querySelector("#scheduleSelectedDayList");
  const upcomingList = document.querySelector("#scheduleUpcomingList");
  const overdueList = document.querySelector("#scheduleOverdueList");

  if (!todayList || !selectedDayList || !upcomingList || !overdueList) {
    return;
  }

  scheduleItems = scheduleItems.map(migrateScheduleItem);
  const today = getLocalDateValue();
  const todayItems = scheduleItems.filter((item) => item.date === today).sort(sortScheduleItems);
  const selectedItems = scheduleItems.filter((item) => item.date === schedulerSelectedDate).sort(sortScheduleItems);
  const overdueItems = scheduleItems.filter((item) => !item.done && item.date < today).sort(sortScheduleItems);
  const upcomingItems = scheduleItems.filter((item) => !item.done && item.date > today).sort(sortScheduleItems);
  const doneItems = scheduleItems.filter((item) => item.done).sort(sortScheduleItems);

  renderSchedulerFocus(todayItems, overdueItems);
  renderSchedulerCalendar();
  renderSchedulerFilters();
  applySchedulerFilter();

  todayList.innerHTML = todayItems.length
    ? todayItems.map(renderScheduleCard).join("")
    : `<div class="empty-state">No schedule items for today. Add a time block or send one from Quick Capture.</div>`;

  selectedDayList.innerHTML = selectedItems.length
    ? selectedItems.map(renderScheduleCard).join("")
    : `<div class="empty-state">No items on ${escapeHTML(formatDateForDisplay(schedulerSelectedDate))}. Click another date or add a schedule item.</div>`;

  upcomingList.innerHTML = upcomingItems.length
    ? upcomingItems.map(renderScheduleCard).join("")
    : `<div class="empty-state">No upcoming schedule items. Add future reviews, build blocks, or reminders here.</div>`;

  overdueList.innerHTML = overdueItems.length
    ? overdueItems.map(renderScheduleCard).join("")
    : `<div class="empty-state">No overdue unfinished schedule items.</div>`;

  if (schedulerFilter === "Done") {
    selectedDayList.innerHTML = doneItems.length
      ? doneItems.map(renderScheduleCard).join("")
      : `<div class="empty-state">No completed schedule items yet.</div>`;
  }
}

function renderSchedulerFocus(todayItems, overdueItems) {
  const openTodayItems = todayItems.filter((item) => !item.done);
  const doneTodayItems = todayItems.filter((item) => item.done);
  const nextItem = openTodayItems.find((item) => item.startTime) || openTodayItems[0];

  setText("#schedulerNextToday", nextItem ? `${nextItem.startTime || "Anytime"} · ${nextItem.title}` : "No scheduled item next");
  setText("#schedulerTodayCount", todayItems.length);
  setText("#schedulerOverdueCount", overdueItems.length);
  setText("#schedulerDoneTodayCount", doneTodayItems.length);
}

function renderSchedulerFilters() {
  const filterTarget = document.querySelector("#schedulerFilters");

  if (!filterTarget) {
    return;
  }

  filterTarget.innerHTML = ["All", "Today", "Upcoming", "Overdue", "Done"].map((filter) => `
    <button class="${schedulerFilter === filter ? "active" : ""}" data-scheduler-filter="${escapeHTML(filter)}" type="button">${escapeHTML(filter)}</button>
  `).join("");
}

function applySchedulerFilter() {
  document.querySelectorAll("[data-scheduler-section]").forEach((section) => {
    const sectionName = section.dataset.schedulerSection;
    const shouldShow = schedulerFilter === "All"
      || schedulerFilter === sectionName
      || (schedulerFilter === "Done" && sectionName === "Selected Day");

    section.classList.toggle("hidden", !shouldShow);
  });
}

function renderSchedulerCalendar() {
  const calendarGrid = document.querySelector("#schedulerCalendarGrid");
  const calendarTitle = document.querySelector("#schedulerCalendarTitle");

  if (!calendarGrid || !calendarTitle) {
    return;
  }

  const [year, month] = schedulerCalendarMonth.split("-").map(Number);
  const monthDate = new Date(year, month - 1, 1);
  const daysInMonth = new Date(year, month, 0).getDate();
  const firstDayOffset = monthDate.getDay();
  const today = getLocalDateValue();
  const currentMonth = getLocalMonthValue();
  const itemDates = new Set(
    scheduleItems
      .map((item) => normalizeDateValue(item.date))
      .filter((dateValue) => dateValue.startsWith(schedulerCalendarMonth))
  );
  const cells = [];

  calendarTitle.textContent = monthDate.toLocaleDateString(undefined, { month: "long", year: "numeric" });

  ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].forEach((day) => {
    cells.push(`<span class="scheduler-weekday">${day}</span>`);
  });

  for (let index = 0; index < firstDayOffset; index += 1) {
    cells.push(`<span class="scheduler-day empty"></span>`);
  }

  for (let day = 1; day <= daysInMonth; day += 1) {
    const dateValue = `${schedulerCalendarMonth}-${String(day).padStart(2, "0")}`;
    const classNames = [
      "scheduler-day",
      schedulerCalendarMonth === currentMonth && dateValue === today ? "today" : "",
      dateValue === schedulerSelectedDate ? "selected" : "",
      itemDates.has(dateValue) ? "has-items" : ""
    ].filter(Boolean).join(" ");

    cells.push(`<button class="${classNames}" data-scheduler-date="${dateValue}" type="button">${day}</button>`);
  }

  calendarGrid.innerHTML = cells.join("");
  setText("#schedulerSelectedDayTitle", formatDateForDisplay(schedulerSelectedDate));
}

function renderScheduleCard(item) {
  const isEditing = editingScheduleItemId === item.id;
  const isOverdue = !item.done && item.date < getLocalDateValue();
  const timeText = [item.startTime, item.endTime].filter(Boolean).join(" - ") || "No time set";

  if (isEditing) {
    return `
      <article class="entry-card schedule-card is-expanded" data-schedule-card="${escapeHTML(item.id)}">
        <div class="project-edit-grid">
          <label>Title<input class="schedule-edit-title" value="${escapeHTML(item.title)}"></label>
          <label>Date<input class="schedule-edit-date" type="date" value="${escapeHTML(item.date)}"></label>
          <label>Start<input class="schedule-edit-start" type="time" value="${escapeHTML(item.startTime)}"></label>
          <label>End<input class="schedule-edit-end" type="time" value="${escapeHTML(item.endTime)}"></label>
          <label>Type<select class="schedule-edit-type">${["Work Block", "Review", "Reminder", "Meeting", "Learning", "Admin"].map((type) => `<option ${type === item.type ? "selected" : ""}>${type}</option>`).join("")}</select></label>
          <label>Project<input class="schedule-edit-project" value="${escapeHTML(item.relatedProject)}"></label>
          <label>Priority<select class="schedule-edit-priority">${["High", "Medium", "Low"].map((priority) => `<option ${priority === item.priority ? "selected" : ""}>${priority}</option>`).join("")}</select></label>
          <label class="full-width">Notes<textarea class="schedule-edit-notes" rows="3">${escapeHTML(item.notes)}</textarea></label>
        </div>
        <div class="entry-actions">
          <button class="save-edit-btn" data-save-schedule-id="${escapeHTML(item.id)}" type="button">Save</button>
          <button class="cancel-edit-btn" data-cancel-schedule-edit="true" type="button">Cancel</button>
        </div>
      </article>
    `;
  }

  return `
    <article class="entry-card schedule-card ${item.done ? "done" : ""} ${isOverdue ? "overdue" : ""}" data-schedule-card="${escapeHTML(item.id)}">
      <div class="project-header">
        <div>
          <h3>${escapeHTML(item.title)}</h3>
          <p><strong>${escapeHTML(timeText)}</strong> · ${escapeHTML(formatDateForDisplay(item.date))}</p>
        </div>
        <div class="project-badges">
          <span class="project-badge">${escapeHTML(item.type)}</span>
          <span class="project-badge">${escapeHTML(item.priority)} Priority</span>
          <span class="project-badge">${escapeHTML(isOverdue ? "Overdue" : item.done ? "Done" : "Open")}</span>
        </div>
      </div>
      <div class="project-detail-grid">
        <div><strong>Type</strong><p>${escapeHTML(item.type)}</p></div>
        <div><strong>Related Project</strong><p>${escapeHTML(item.relatedProject || "None")}</p></div>
        <div><strong>Status</strong><p>${isOverdue ? "Overdue" : item.done ? "Completed" : "Open"}</p></div>
      </div>
      ${item.notes ? `<p>${escapeHTML(item.notes)}</p>` : ""}
      <div class="entry-meta">Updated ${escapeHTML(item.updatedAt || item.createdAt)}</div>
      <div class="entry-actions">
        <button class="done-btn" data-toggle-schedule-id="${escapeHTML(item.id)}" type="button">${item.done ? "Mark Open" : "Mark Done"}</button>
        <button class="edit-btn" data-edit-schedule-id="${escapeHTML(item.id)}" type="button">Edit</button>
        <button class="delete-btn" data-delete-schedule-id="${escapeHTML(item.id)}" type="button">Delete</button>
      </div>
    </article>
  `;
}

function sortScheduleItems(firstItem, secondItem) {
  return firstItem.date.localeCompare(secondItem.date)
    || String(firstItem.startTime || "99:99").localeCompare(String(secondItem.startTime || "99:99"))
    || comparePriority(firstItem.priority, secondItem.priority);
}

function startEditingScheduleItem(itemId) {
  editingScheduleItemId = itemId;
  renderScheduler();
}

function saveEditedScheduleItem(itemId, card) {
  const item = scheduleItems.find((scheduleItem) => scheduleItem.id === itemId);

  if (!item || !card) {
    return;
  }

  item.title = card.querySelector(".schedule-edit-title").value.trim() || item.title;
  item.date = card.querySelector(".schedule-edit-date").value || item.date;
  item.startTime = card.querySelector(".schedule-edit-start").value;
  item.endTime = card.querySelector(".schedule-edit-end").value;
  item.type = card.querySelector(".schedule-edit-type").value;
  item.relatedProject = card.querySelector(".schedule-edit-project").value.trim();
  item.priority = card.querySelector(".schedule-edit-priority").value;
  item.notes = card.querySelector(".schedule-edit-notes").value.trim();
  item.updatedAt = new Date().toLocaleString();
  editingScheduleItemId = null;
  saveScheduleItems();
  renderAll();
}

function cancelEditingScheduleItem() {
  editingScheduleItemId = null;
  renderScheduler();
}

function deleteScheduleItem(itemId) {
  scheduleItems = scheduleItems.filter((item) => item.id !== itemId);
  saveScheduleItems();
  renderAll();
}

function toggleScheduleDone(itemId) {
  const item = scheduleItems.find((scheduleItem) => scheduleItem.id === itemId);

  if (!item) {
    return;
  }

  item.done = !item.done;
  item.updatedAt = new Date().toLocaleString();
  saveScheduleItems();
  renderAll();
}

function moveSchedulerMonth(direction) {
  const [year, month] = schedulerCalendarMonth.split("-").map(Number);
  const nextMonth = new Date(year, month - 1, 1);
  nextMonth.setMonth(nextMonth.getMonth() + (direction === "prev" ? -1 : 1));
  schedulerCalendarMonth = getLocalMonthValue(nextMonth);
  renderScheduler();
}

const MONEY_EXPENSE_CATEGORIES = ["Food", "Gas", "Bills", "Subscriptions", "Tools", "Learning", "Business", "Content Creation", "Personal", "Fun", "Car", "Emergency", "Other"];
const MONEY_INCOME_CATEGORIES = ["Job", "Side Hustle", "Service Work", "Digital Product", "Content", "Affiliate", "Refund", "Gift", "Other"];
const MONEY_RECURRING_OPTIONS = ["one-time", "weekly", "monthly", "yearly"];
const MONEY_BILL_STATUS_OPTIONS = ["Upcoming", "Renewal", "Paid", "Review", "Cancel"];
const DEFAULT_MONEY_TRACKER_SECTIONS = {
  snapshot: {
    eyebrow: "Current Situation",
    title: "Money Snapshot",
    description: "What came in, what went out, and what needs attention this month."
  },
  entryCommand: {
    eyebrow: "Capture",
    title: "Add Income / Add Expense",
    description: "Log real money movement without turning the page into a spreadsheet."
  },
  cashFlow: {
    eyebrow: "Cash Flow",
    title: "Recent Entries",
    description: "What came in and went out during the selected month."
  },
  budgets: {
    eyebrow: "Limits",
    title: "Budgets",
    description: "Where spending limits are set and how actual spending compares."
  },
  bills: {
    eyebrow: "Upcoming",
    title: "Bills & Renewals",
    description: "What is coming soon, what needs review, and what has been paid."
  },
  goals: {
    eyebrow: "Targets",
    title: "Goals",
    description: "What you are building toward and how close each goal is."
  },
  breakdown: {
    eyebrow: "Breakdown",
    title: "Spending Breakdown",
    description: "Which categories are costing the most this month."
  },
  projectSpend: {
    eyebrow: "Projects",
    title: "Project Costs",
    description: "What your ideas, tools, and projects are costing over time."
  },
  insights: {
    eyebrow: "Review",
    title: "Attention Panel",
    description: "Rule-based signals from real entries, bills, budgets, and project costs."
  }
};

function buildMoneyTrackerPanel() {
  const panel = document.querySelector("#moneyTracker");

  if (!panel) {
    return;
  }

  panel.innerHTML = `
    <div class="money-tracker-shell">
      <section class="money-tracker-hero">
        <div>
          <p class="eyebrow">Finance Command</p>
          <h2>Money Tracker</h2>
          <p>Plan intentionally. Track consistently. Build freedom.</p>
        </div>
        <div class="money-hero-actions">
          <label>
            Month
            <input id="moneyTrackerMonth" type="month" value="${escapeHTML(selectedMoneyMonth)}">
          </label>
          <button class="primary-btn" data-money-entry-mode="income" type="button">Add Income</button>
          <button class="secondary-btn" data-money-entry-mode="expense" type="button">Add Expense</button>
        </div>
      </section>

      <section id="moneySnapshotSection"></section>
      <section class="money-tracker-grid">
        <section id="moneyEntryCommandSection"></section>
        <section id="moneyCashFlowSection"></section>
        <section id="moneyBudgetsSection"></section>
        <section id="moneyBillsSection"></section>
        <section id="moneyGoalsSection"></section>
        <section id="moneyBreakdownSection"></section>
        <section id="moneyProjectSpendSection"></section>
        <section id="moneyInsightsSection"></section>
      </section>
    </div>
  `;
}

function renderMoneyTracker() {
  const panel = document.querySelector("#moneyTracker");

  if (!panel) {
    return;
  }

  if (!panel.querySelector(".money-tracker-shell")) {
    buildMoneyTrackerPanel();
  }

  moneyEntries = moneyEntries.map(migrateMoneyTrackerEntry);
  moneyGoals = moneyGoals.map(migrateMoneyGoal);
  moneyBudgets = moneyBudgets.map(migrateMoneyBudget);
  moneyBills = moneyBills.map(migrateMoneyBill);

  const monthInput = document.querySelector("#moneyTrackerMonth");
  if (monthInput) monthInput.value = selectedMoneyMonth;

  renderMoneySnapshot();
  renderMoneyEntryCommand();
  renderMoneyEntries();
  renderMoneyBudgets();
  renderMoneyBills();
  renderMoneyGoals();
  renderMoneyBreakdown();
  renderMoneyProjectSpend();
  renderMoneyInsights();
}

function getMoneyMonthEntries(monthValue = selectedMoneyMonth) {
  return moneyEntries.filter((entry) => normalizeDateValue(entry.date).startsWith(monthValue));
}

function getMoneyMonthMetrics(monthValue = selectedMoneyMonth) {
  const monthEntries = getMoneyMonthEntries(monthValue);
  const income = sumMoney(monthEntries.filter((entry) => entry.type === "income"));
  const expenses = sumMoney(monthEntries.filter((entry) => entry.type === "expense"));
  const projectSpend = sumMoney(monthEntries.filter((entry) => entry.type === "expense" && entry.relatedProject.trim()));

  return {
    entries: monthEntries,
    income,
    expenses,
    net: income - expenses,
    projectSpend
  };
}

function sumMoney(items) {
  return items.reduce((total, item) => total + normalizeMoneyAmount(item.amount), 0);
}

function formatMoney(amount) {
  return normalizeMoneyAmount(Math.abs(amount)).toLocaleString(undefined, {
    style: "currency",
    currency: "USD"
  });
}

function formatSignedMoney(amount) {
  const prefix = amount < 0 ? "-" : "";
  return `${prefix}${formatMoney(amount)}`;
}

function renderMoneySection(targetSelector, sectionId, bodyMarkup, extraClass = "") {
  const target = document.querySelector(targetSelector);
  if (!target) return;

  const meta = getMoneySectionMeta(sectionId);
  const collapsed = isMoneySectionCollapsed(sectionId);

  target.innerHTML = `
    <article class="money-panel ${escapeHTML(extraClass)} ${collapsed ? "is-collapsed" : ""}" data-money-section="${escapeHTML(sectionId)}">
      <div class="money-panel-head">
        <div>
          <p class="eyebrow">${escapeHTML(meta.eyebrow)}</p>
          <h3>${escapeHTML(meta.title)}</h3>
          <p>${escapeHTML(meta.description)}</p>
        </div>
        <div class="money-panel-tools">
          <button data-edit-money-section="${escapeHTML(sectionId)}" type="button">Edit</button>
          <button data-toggle-money-section="${escapeHTML(sectionId)}" type="button">${collapsed ? "Expand" : "Collapse"}</button>
        </div>
      </div>
      <div class="money-section-body">${collapsed ? "" : bodyMarkup}</div>
    </article>
  `;
}

function getMoneySectionMeta(sectionId) {
  const defaults = DEFAULT_MONEY_TRACKER_SECTIONS[sectionId] || {
    eyebrow: "Money",
    title: "Money Section",
    description: "Money Tracker section."
  };
  const overrides = isPlainObject(moneySettings.sectionMeta) && isPlainObject(moneySettings.sectionMeta[sectionId])
    ? moneySettings.sectionMeta[sectionId]
    : {};

  return {
    eyebrow: typeof overrides.eyebrow === "string" && overrides.eyebrow.trim() ? overrides.eyebrow.trim() : defaults.eyebrow,
    title: typeof overrides.title === "string" && overrides.title.trim() ? overrides.title.trim() : defaults.title,
    description: typeof overrides.description === "string" && overrides.description.trim() ? overrides.description.trim() : defaults.description
  };
}

function isMoneySectionCollapsed(sectionId) {
  return isPlainObject(moneySettings.collapsedSections) && moneySettings.collapsedSections[sectionId] === true;
}

function toggleMoneySection(sectionId) {
  if (!DEFAULT_MONEY_TRACKER_SECTIONS[sectionId]) return;
  if (!isPlainObject(moneySettings.collapsedSections)) moneySettings.collapsedSections = {};
  moneySettings.collapsedSections[sectionId] = !moneySettings.collapsedSections[sectionId];
  saveMoneySettings();
  renderMoneyTracker();
}

function editMoneySection(sectionId) {
  const currentMeta = getMoneySectionMeta(sectionId);
  const title = prompt("Section title", currentMeta.title);
  if (title === null) return;

  const description = prompt("Section description", currentMeta.description);
  if (description === null) return;

  if (!isPlainObject(moneySettings.sectionMeta)) moneySettings.sectionMeta = {};
  moneySettings.sectionMeta[sectionId] = {
    ...(moneySettings.sectionMeta[sectionId] || {}),
    title: title.trim() || DEFAULT_MONEY_TRACKER_SECTIONS[sectionId].title,
    description: description.trim() || DEFAULT_MONEY_TRACKER_SECTIONS[sectionId].description
  };
  saveMoneySettings();
  renderMoneyTracker();
}

function renderMoneySnapshot() {
  const metrics = getMoneyMonthMetrics();
  const dueSoon = getBillsDueSoon();
  const kpis = [
    { label: "Monthly Income", value: formatMoney(metrics.income), detail: `${metrics.entries.filter((entry) => entry.type === "income").length} income entries`, tone: "income", icon: "↗" },
    { label: "Monthly Expenses", value: formatMoney(metrics.expenses), detail: `${metrics.entries.filter((entry) => entry.type === "expense").length} expense entries`, tone: "expense", icon: "↘" },
    { label: "Monthly Net", value: formatSignedMoney(metrics.net), detail: metrics.net >= 0 ? "Positive cash flow" : "Negative cash flow", tone: metrics.net >= 0 ? "income" : "expense", icon: "$" },
    { label: "Bills Due Soon", value: String(dueSoon.length), detail: "Next 7 days", tone: dueSoon.length ? "expense" : "income", icon: "□" },
    { label: "Project Spend", value: formatMoney(metrics.projectSpend), detail: "Expenses tied to projects", tone: "project", icon: "▣" }
  ];

  const bodyMarkup = `
    <section class="money-kpi-grid">
      ${kpis.map((kpi) => `
        <article class="money-kpi-card ${escapeHTML(kpi.tone)}">
          <div><span>${escapeHTML(kpi.label)}</span><i>${escapeHTML(kpi.icon)}</i></div>
          <strong>${escapeHTML(kpi.value)}</strong>
          <small>${escapeHTML(kpi.detail)}</small>
        </article>
      `).join("")}
    </section>
    <section class="money-visual-grid">
      ${renderMoneyCashFlowGraph()}
      ${renderMoneyCategoryGraph()}
    </section>
  `;

  renderMoneySection("#moneySnapshotSection", "snapshot", bodyMarkup, "money-snapshot-panel");
}

function renderMoneyCashFlowGraph() {
  const months = getMoneyComparisonMonths();
  const rows = months.map((monthValue) => {
    const metrics = getMoneyMonthMetrics(monthValue);
    return { monthValue, income: metrics.income, expenses: metrics.expenses };
  });
  const maxAmount = Math.max(...rows.flatMap((row) => [row.income, row.expenses]), 0);

  if (maxAmount === 0) {
    return `<div class="money-chart-empty empty-state">Cash flow comparison appears after you add income or expense entries.</div>`;
  }

  return `
    <section class="money-chart-panel money-cashflow-chart">
      <div class="money-chart-head">
        <strong>Cash Flow Overview</strong>
        <span>Income vs expenses</span>
      </div>
      <div class="money-month-bars">
        ${rows.map((row) => {
          const incomeHeight = Math.max(4, Math.round((row.income / maxAmount) * 100));
          const expenseHeight = Math.max(4, Math.round((row.expenses / maxAmount) * 100));
          return `
            <article class="money-month-bar ${row.monthValue === selectedMoneyMonth ? "active" : ""}">
              <div>
                <i class="income" style="height:${incomeHeight}%"></i>
                <i class="expense" style="height:${expenseHeight}%"></i>
              </div>
              <span>${escapeHTML(formatShortMonthLabel(row.monthValue))}</span>
            </article>
          `;
        }).join("")}
      </div>
    </section>
  `;
}

function renderMoneyCategoryGraph() {
  const expenseEntries = getMoneyMonthEntries().filter((entry) => entry.type === "expense");
  const total = sumMoney(expenseEntries);
  const breakdown = Object.entries(groupMoneyByCategory(expenseEntries)).sort((first, second) => second[1] - first[1]).slice(0, 7);

  if (!breakdown.length) {
    return `<div class="money-chart-empty empty-state">Category spending graph appears after you add real expenses for ${escapeHTML(formatMonthLabel(selectedMoneyMonth))}.</div>`;
  }

  return `
    <section class="money-chart-panel">
      <div class="money-chart-head">
        <strong>Category Spending</strong>
        <span>${escapeHTML(formatMoney(total))} total expenses</span>
      </div>
      <div class="money-bar-chart">
        ${breakdown.map(([category, amount]) => {
          const percent = total > 0 ? Math.round((amount / total) * 100) : 0;
          return `
            <article class="money-bar-row">
              <span>${escapeHTML(category)}</span>
              <div class="money-bar-track"><i style="width:${Math.max(percent, 3)}%"></i></div>
              <strong>${escapeHTML(formatMoney(amount))}</strong>
              <em>${percent}%</em>
            </article>
          `;
        }).join("")}
      </div>
    </section>
  `;
}

function getMoneyComparisonMonths() {
  const [selectedYear, selectedMonthIndex] = selectedMoneyMonth.split("-").map(Number);
  const months = [];

  for (let index = 5; index >= 0; index -= 1) {
    const date = new Date(selectedYear, selectedMonthIndex - 1 - index, 1);
    months.push(getLocalMonthValue(date));
  }

  return months;
}

function formatShortMonthLabel(monthValue) {
  const [year, month] = String(monthValue || getLocalMonthValue()).split("-").map(Number);
  return new Date(year, month - 1, 1).toLocaleDateString(undefined, { month: "short" });
}

function renderMoneyEntryCommand() {
  const editingEntry = editingMoneyTrackerEntryId ? moneyEntries.find((entry) => entry.id === editingMoneyTrackerEntryId) : null;
  const mode = editingEntry ? editingEntry.type : moneyTrackerEntryMode;
  const categories = mode === "income" ? MONEY_INCOME_CATEGORIES : MONEY_EXPENSE_CATEGORIES;

  const bodyMarkup = `
    <div class="money-entry-mode-head">
      <strong>${editingEntry ? escapeHTML(editingEntry.title) : mode === "income" ? "Log money coming in." : "Log where money is going."}</strong>
      <div class="money-segment">
        <button class="${mode === "income" ? "active" : ""}" data-money-entry-mode="income" type="button">Income</button>
        <button class="${mode === "expense" ? "active" : ""}" data-money-entry-mode="expense" type="button">Expense</button>
      </div>
    </div>
    <form class="money-form" data-money-tracker-entry-form="true">
      <input name="entryId" type="hidden" value="${escapeHTML(editingEntry?.id || "")}">
      <input name="type" type="hidden" value="${escapeHTML(mode)}">
      <label>Title<input name="title" type="text" value="${escapeHTML(editingEntry?.title || "")}" placeholder="${mode === "income" ? "Client payment, paycheck..." : "Tool subscription, gas..."}" required></label>
      <label>Amount<input name="amount" type="number" min="0" step="0.01" value="${editingEntry ? escapeHTML(String(editingEntry.amount)) : ""}" required></label>
      <label>Date<input name="date" type="date" value="${escapeHTML(editingEntry?.date || getLocalDateValue())}" required></label>
      <label>Category<select name="category">${renderProjectOptions(categories, editingEntry?.category || "Other")}</select></label>
      <label>Related Project<input name="relatedProject" type="text" value="${escapeHTML(editingEntry?.relatedProject || "")}" placeholder="Optional project"></label>
      <label>Payment Method<input name="paymentMethod" type="text" value="${escapeHTML(editingEntry?.paymentMethod || "")}" placeholder="Card, cash, bank..."></label>
      <label>Recurring<select name="recurring">${renderProjectOptions(MONEY_RECURRING_OPTIONS, editingEntry?.recurring || "one-time")}</select></label>
      <label class="full-width">Notes<textarea name="notes" rows="2" placeholder="Context, receipt note, or why it matters...">${escapeHTML(editingEntry?.notes || "")}</textarea></label>
      <div class="money-form-actions full-width">
        ${editingEntry ? `<button class="cancel-edit-btn" data-cancel-money-entry-edit="true" type="button">Cancel</button>` : ""}
        <button class="primary-btn" type="submit">${editingEntry ? "Save Entry" : mode === "income" ? "Add Income" : "Add Expense"}</button>
      </div>
    </form>
  `;

  renderMoneySection("#moneyEntryCommandSection", "entryCommand", bodyMarkup, "money-entry-command");
}

function saveMoneyTrackerEntryFromForm(form) {
  const formData = new FormData(form);
  const now = new Date().toLocaleString();
  const entryId = formData.get("entryId");
  const type = formData.get("type") === "income" ? "income" : "expense";
  const entryData = migrateMoneyTrackerEntry({
    id: entryId || undefined,
    type,
    title: (formData.get("title") || "").trim(),
    amount: formData.get("amount"),
    date: formData.get("date"),
    category: formData.get("category"),
    relatedProject: (formData.get("relatedProject") || "").trim(),
    paymentMethod: (formData.get("paymentMethod") || "").trim(),
    recurring: formData.get("recurring"),
    notes: (formData.get("notes") || "").trim(),
    createdAt: now,
    updatedAt: now
  });

  if (entryId) {
    moneyEntries = moneyEntries.map((entry) => entry.id === entryId ? { ...entryData, createdAt: entry.createdAt || entryData.createdAt } : entry);
  } else {
    moneyEntries.unshift(entryData);
  }

  editingMoneyTrackerEntryId = null;
  moneyTrackerEntryMode = type;
  saveMoneyEntries();
  renderAll();
}

function startEditingMoneyTrackerEntry(entryId) {
  const entry = moneyEntries.find((item) => item.id === entryId);
  if (!entry) return;
  editingMoneyTrackerEntryId = entryId;
  moneyTrackerEntryMode = entry.type;
  if (!isPlainObject(moneySettings.collapsedSections)) moneySettings.collapsedSections = {};
  moneySettings.collapsedSections.entryCommand = false;
  saveMoneySettings();
  renderMoneyTracker();
}

function deleteMoneyTrackerEntry(entryId) {
  moneyEntries = moneyEntries.filter((entry) => entry.id !== entryId);
  saveMoneyEntries();
  renderAll();
}

function renderMoneyEntries() {
  const entries = getMoneyMonthEntries().sort((first, second) => (second.date || "").localeCompare(first.date || ""));
  const bodyMarkup = `<div class="money-entry-list">${
    entries.length
    ? entries.map(renderMoneyEntryCard).join("")
    : `<div class="empty-state">No income or expenses for ${escapeHTML(formatMonthLabel(selectedMoneyMonth))}. Add a real entry to start tracking cash flow.</div>`
  }</div>`;

  renderMoneySection("#moneyCashFlowSection", "cashFlow", bodyMarkup, "money-flow-panel");
}

function renderMoneyEntryCard(entry) {
  const signedAmount = entry.type === "income" ? formatMoney(entry.amount) : `-${formatMoney(entry.amount)}`;

  return `
    <article class="money-line-card ${escapeHTML(entry.type)}">
      <div>
        <strong>${escapeHTML(entry.title)}</strong>
        <span>${escapeHTML(entry.category)} · ${escapeHTML(formatDateForDisplay(entry.date))}${entry.relatedProject ? ` · ${escapeHTML(entry.relatedProject)}` : ""}</span>
      </div>
      <b>${escapeHTML(signedAmount)}</b>
      <div class="money-line-actions">
        <button data-edit-money-entry-id="${escapeHTML(entry.id)}" type="button">Edit</button>
        <button data-delete-money-entry-id="${escapeHTML(entry.id)}" type="button">Delete</button>
      </div>
    </article>
  `;
}

function renderMoneyBudgets() {
  const actualByCategory = groupMoneyByCategory(getMoneyMonthEntries().filter((entry) => entry.type === "expense"));
  const editingBudget = editingMoneyBudgetId ? moneyBudgets.find((budget) => budget.id === editingMoneyBudgetId) : null;

  const bodyMarkup = `
    ${renderMoneyBudgetForm(editingBudget)}
    <div class="money-mini-list">
      ${moneyBudgets.length ? moneyBudgets.map((budget) => renderMoneyBudgetRow(budget, actualByCategory[budget.category] || 0)).join("") : `<div class="empty-state">No budgets yet. Add a category budget to compare plan vs actual spending.</div>`}
    </div>
  `;

  renderMoneySection("#moneyBudgetsSection", "budgets", bodyMarkup);
}

function renderMoneyBudgetForm(budget) {
  return `
    <form class="money-mini-form" data-money-budget-form="true">
      <input name="budgetId" type="hidden" value="${escapeHTML(budget?.id || "")}">
      <label>Category<select name="category">${renderProjectOptions(MONEY_EXPENSE_CATEGORIES, budget?.category || "Other")}</select></label>
      <label>Monthly Budget<input name="monthlyBudget" type="number" min="0" step="0.01" value="${budget ? escapeHTML(String(budget.monthlyBudget)) : ""}" required></label>
      <button class="primary-btn" type="submit">${budget ? "Save Budget" : "Add Budget"}</button>
      ${budget ? `<button class="cancel-edit-btn" data-cancel-money-budget-edit="true" type="button">Cancel</button>` : ""}
    </form>
  `;
}

function renderMoneyBudgetRow(budget, actual) {
  const percent = budget.monthlyBudget > 0 ? Math.min(999, Math.round((actual / budget.monthlyBudget) * 100)) : 0;
  const status = budget.monthlyBudget === 0 ? "Set budget" : percent > 100 ? "Over" : percent > 80 ? "Watch" : "On Track";
  const statusClass = status === "Over" ? "danger" : status === "Watch" ? "watch" : "good";

  return `
    <article class="money-progress-row">
      <div class="money-row-head"><div><strong>${escapeHTML(budget.category)}</strong><span>${escapeHTML(formatMoney(actual))} of ${escapeHTML(formatMoney(budget.monthlyBudget))}</span></div><em class="money-status-chip ${statusClass}">${escapeHTML(status)}</em></div>
      <div class="money-progress"><i style="width:${Math.min(percent, 100)}%"></i></div>
      <div class="money-line-actions">
        <button data-edit-money-budget-id="${escapeHTML(budget.id)}" type="button">Edit</button>
        <button data-delete-money-budget-id="${escapeHTML(budget.id)}" type="button">Delete</button>
      </div>
    </article>
  `;
}

function saveMoneyBudgetFromForm(form) {
  const formData = new FormData(form);
  const now = new Date().toLocaleString();
  const budgetId = formData.get("budgetId");
  const budgetData = migrateMoneyBudget({
    id: budgetId || undefined,
    category: formData.get("category"),
    monthlyBudget: formData.get("monthlyBudget"),
    createdAt: now,
    updatedAt: now
  });

  moneyBudgets = budgetId
    ? moneyBudgets.map((budget) => budget.id === budgetId ? { ...budgetData, createdAt: budget.createdAt || budgetData.createdAt } : budget)
    : [budgetData, ...moneyBudgets];

  editingMoneyBudgetId = null;
  saveMoneyBudgets();
  renderAll();
}

function deleteMoneyBudget(budgetId) {
  moneyBudgets = moneyBudgets.filter((budget) => budget.id !== budgetId);
  saveMoneyBudgets();
  renderAll();
}

function renderMoneyBills() {
  const editingBill = editingMoneyBillId ? moneyBills.find((bill) => bill.id === editingMoneyBillId) : null;
  const sortedBills = [...moneyBills].sort((first, second) => (first.dueDate || "").localeCompare(second.dueDate || ""));

  const bodyMarkup = `
    ${renderMoneyBillForm(editingBill)}
    <div class="money-mini-list">
      ${sortedBills.length ? sortedBills.map(renderMoneyBillRow).join("") : `<div class="empty-state">No bills or renewals tracked yet. Add subscriptions, tools, or recurring bills here.</div>`}
    </div>
  `;

  renderMoneySection("#moneyBillsSection", "bills", bodyMarkup);
}

function renderMoneyBillForm(bill) {
  return `
    <form class="money-mini-form" data-money-bill-form="true">
      <input name="billId" type="hidden" value="${escapeHTML(bill?.id || "")}">
      <label>Name<input name="name" type="text" value="${escapeHTML(bill?.name || "")}" placeholder="Rent, hosting, software..." required></label>
      <label>Amount<input name="amount" type="number" min="0" step="0.01" value="${bill ? escapeHTML(String(bill.amount)) : ""}" required></label>
      <label>Due Date<input name="dueDate" type="date" value="${escapeHTML(bill?.dueDate || getLocalDateValue())}" required></label>
      <label>Category<select name="category">${renderProjectOptions(MONEY_EXPENSE_CATEGORIES, bill?.category || "Bills")}</select></label>
      <label>Frequency<select name="frequency">${renderProjectOptions(MONEY_RECURRING_OPTIONS, bill?.frequency || "monthly")}</select></label>
      <label>Payment Method<input name="paymentMethod" type="text" value="${escapeHTML(bill?.paymentMethod || "")}" placeholder="Card, bank..."></label>
      <label>Status<select name="status">${renderProjectOptions(MONEY_BILL_STATUS_OPTIONS, bill?.status || "Upcoming")}</select></label>
      <label class="full-width">Notes<textarea name="notes" rows="2">${escapeHTML(bill?.notes || "")}</textarea></label>
      <button class="primary-btn" type="submit">${bill ? "Save Bill" : "Add Bill"}</button>
      ${bill ? `<button class="cancel-edit-btn" data-cancel-money-bill-edit="true" type="button">Cancel</button>` : ""}
    </form>
  `;
}

function renderMoneyBillRow(bill) {
  const statusClass = getMoneyStatusClass(bill.status);
  return `
    <article class="money-line-card bill">
      <div>
        <strong>${escapeHTML(bill.name)}</strong>
        <span>${escapeHTML(formatDateForDisplay(bill.dueDate))} · ${escapeHTML(bill.category)}</span>
      </div>
      <b>${escapeHTML(formatMoney(bill.amount))}</b>
      <em class="money-status-chip ${statusClass}">${escapeHTML(bill.status)}</em>
      <div class="money-line-actions">
        <button data-mark-money-bill-paid="${escapeHTML(bill.id)}" type="button">Paid</button>
        <button data-edit-money-bill-id="${escapeHTML(bill.id)}" type="button">Edit</button>
        <button data-delete-money-bill-id="${escapeHTML(bill.id)}" type="button">Delete</button>
      </div>
    </article>
  `;
}

function saveMoneyBillFromForm(form) {
  const formData = new FormData(form);
  const now = new Date().toLocaleString();
  const billId = formData.get("billId");
  const billData = migrateMoneyBill({
    id: billId || undefined,
    name: (formData.get("name") || "").trim(),
    amount: formData.get("amount"),
    dueDate: formData.get("dueDate"),
    category: formData.get("category"),
    frequency: formData.get("frequency"),
    paymentMethod: (formData.get("paymentMethod") || "").trim(),
    status: formData.get("status"),
    notes: (formData.get("notes") || "").trim(),
    createdAt: now,
    updatedAt: now
  });

  moneyBills = billId
    ? moneyBills.map((bill) => bill.id === billId ? { ...billData, createdAt: bill.createdAt || billData.createdAt } : bill)
    : [billData, ...moneyBills];

  editingMoneyBillId = null;
  saveMoneyBills();
  renderAll();
}

function markMoneyBillPaid(billId) {
  moneyBills = moneyBills.map((bill) => bill.id === billId ? { ...bill, status: "Paid", updatedAt: new Date().toLocaleString() } : bill);
  saveMoneyBills();
  renderAll();
}

function deleteMoneyBill(billId) {
  moneyBills = moneyBills.filter((bill) => bill.id !== billId);
  saveMoneyBills();
  renderAll();
}

function renderMoneyGoals() {
  const editingGoal = editingMoneyGoalId ? moneyGoals.find((goal) => goal.id === editingMoneyGoalId) : null;

  const bodyMarkup = `
    ${renderMoneyGoalForm(editingGoal)}
    <div class="money-mini-list">
      ${moneyGoals.length ? moneyGoals.map(renderMoneyGoalRow).join("") : `<div class="empty-state">No savings goals yet. Add a target and update the current amount as you make progress.</div>`}
    </div>
  `;

  renderMoneySection("#moneyGoalsSection", "goals", bodyMarkup);
}

function renderMoneyGoalForm(goal) {
  return `
    <form class="money-mini-form" data-money-goal-form="true">
      <input name="goalId" type="hidden" value="${escapeHTML(goal?.id || "")}">
      <label>Name<input name="name" type="text" value="${escapeHTML(goal?.name || "")}" placeholder="Emergency fund, laptop..." required></label>
      <label>Target<input name="targetAmount" type="number" min="0" step="0.01" value="${goal ? escapeHTML(String(goal.targetAmount)) : ""}" required></label>
      <label>Current<input name="currentAmount" type="number" min="0" step="0.01" value="${goal ? escapeHTML(String(goal.currentAmount)) : ""}"></label>
      <label>Category<input name="category" type="text" value="${escapeHTML(goal?.category || "Savings")}"></label>
      <label>Deadline<input name="deadline" type="date" value="${escapeHTML(goal?.deadline || "")}"></label>
      <label class="full-width">Notes<textarea name="notes" rows="2">${escapeHTML(goal?.notes || "")}</textarea></label>
      <button class="primary-btn" type="submit">${goal ? "Save Goal" : "Add Goal"}</button>
      ${goal ? `<button class="cancel-edit-btn" data-cancel-money-goal-edit="true" type="button">Cancel</button>` : ""}
    </form>
  `;
}

function renderMoneyGoalRow(goal) {
  const percent = goal.targetAmount > 0 ? Math.min(100, Math.round((goal.currentAmount / goal.targetAmount) * 100)) : 0;

  return `
    <article class="money-progress-row">
      <div class="money-row-head"><div><strong>${escapeHTML(goal.name)}</strong><span>${escapeHTML(formatMoney(goal.currentAmount))} of ${escapeHTML(formatMoney(goal.targetAmount))}${goal.deadline ? ` · ${escapeHTML(formatDateForDisplay(goal.deadline))}` : ""}</span></div><em class="money-status-chip good">${percent}%</em></div>
      <div class="money-progress"><i style="width:${percent}%"></i></div>
      <div class="money-line-actions">
        <button data-edit-money-goal-id="${escapeHTML(goal.id)}" type="button">Edit</button>
        <button data-delete-money-goal-id="${escapeHTML(goal.id)}" type="button">Delete</button>
      </div>
    </article>
  `;
}

function getMoneyStatusClass(status) {
  if (status === "Paid") return "good";
  if (status === "Cancel" || status === "Review") return "danger";
  if (status === "Renewal") return "watch";
  return "info";
}

function saveMoneyGoalFromForm(form) {
  const formData = new FormData(form);
  const now = new Date().toLocaleString();
  const goalId = formData.get("goalId");
  const goalData = migrateMoneyGoal({
    id: goalId || undefined,
    name: (formData.get("name") || "").trim(),
    targetAmount: formData.get("targetAmount"),
    currentAmount: formData.get("currentAmount"),
    category: (formData.get("category") || "").trim(),
    deadline: formData.get("deadline"),
    notes: (formData.get("notes") || "").trim(),
    createdAt: now,
    updatedAt: now
  });

  moneyGoals = goalId
    ? moneyGoals.map((goal) => goal.id === goalId ? { ...goalData, createdAt: goal.createdAt || goalData.createdAt } : goal)
    : [goalData, ...moneyGoals];

  editingMoneyGoalId = null;
  saveMoneyGoals();
  renderAll();
}

function deleteMoneyGoal(goalId) {
  moneyGoals = moneyGoals.filter((goal) => goal.id !== goalId);
  saveMoneyGoals();
  renderAll();
}

function renderMoneyBreakdown() {
  const expenseEntries = getMoneyMonthEntries().filter((entry) => entry.type === "expense");
  const total = sumMoney(expenseEntries);
  const breakdown = Object.entries(groupMoneyByCategory(expenseEntries)).sort((first, second) => second[1] - first[1]);

  const bodyMarkup = breakdown.length
    ? `<div class="money-mini-list">${breakdown.map(([category, amount]) => {
        const percent = total > 0 ? Math.round((amount / total) * 100) : 0;
        return `<article class="money-breakdown-row"><strong>${escapeHTML(category)}</strong><span>${escapeHTML(formatMoney(amount))}</span><em>${percent}%</em></article>`;
      }).join("")}</div>`
    : `<div class="empty-state">Category breakdown appears after you add expenses for ${escapeHTML(formatMonthLabel(selectedMoneyMonth))}.</div>`;

  renderMoneySection("#moneyBreakdownSection", "breakdown", bodyMarkup);
}

function renderMoneyProjectSpend() {
  const monthlyProjectSpend = groupMoneyByProject(getMoneyMonthEntries().filter((entry) => entry.type === "expense" && entry.relatedProject));
  const totalProjectSpend = groupMoneyByProject(moneyEntries.filter((entry) => entry.type === "expense" && entry.relatedProject));
  const projects = Object.keys(totalProjectSpend).sort((first, second) => (monthlyProjectSpend[second] || 0) - (monthlyProjectSpend[first] || 0));

  const bodyMarkup = projects.length
    ? `<div class="money-mini-list">${projects.map((project) => `
        <article class="money-breakdown-row">
          <strong>${escapeHTML(project)}</strong>
          <span>${escapeHTML(formatMoney(monthlyProjectSpend[project] || 0))} this month</span>
          <em>${escapeHTML(formatMoney(totalProjectSpend[project] || 0))} total</em>
        </article>
      `).join("")}</div>`
    : `<div class="empty-state">Project spend appears when expenses include a related project.</div>`;

  renderMoneySection("#moneyProjectSpendSection", "projectSpend", bodyMarkup);
}

function renderMoneyInsights() {
  const metrics = getMoneyMonthMetrics();
  const expenseEntries = metrics.entries.filter((entry) => entry.type === "expense");
  const breakdown = Object.entries(groupMoneyByCategory(expenseEntries)).sort((first, second) => second[1] - first[1]);
  const topCategory = breakdown[0];
  const dueSoon = getBillsDueSoon();
  const overBudgets = getOverBudgetCategories();
  const insights = [];

  insights.push(`Monthly net is ${formatSignedMoney(metrics.net)} for ${formatMonthLabel(selectedMoneyMonth)}.`);
  if (topCategory) insights.push(`Top spending category is ${topCategory[0]} at ${formatMoney(topCategory[1])}.`);
  insights.push(`${dueSoon.length} bill${dueSoon.length === 1 ? "" : "s"} due in the next 7 days.`);
  insights.push(`Project / business spend is ${formatMoney(metrics.projectSpend)} this month.`);
  if (overBudgets.length) insights.push(`${overBudgets.length} budget categor${overBudgets.length === 1 ? "y is" : "ies are"} over plan: ${overBudgets.join(", ")}.`);
  if (!metrics.entries.length && !moneyBills.length && !moneyBudgets.length) insights.push("Insights will become sharper after you add real entries, bills, and budgets.");

  const bodyMarkup = `<div class="money-insight-list">${insights.map((insight) => `<article>${escapeHTML(insight)}</article>`).join("")}</div>`;
  renderMoneySection("#moneyInsightsSection", "insights", bodyMarkup, "money-insight-panel");
}

function groupMoneyByCategory(entries) {
  return entries.reduce((groups, entry) => {
    const category = entry.category || "Other";
    groups[category] = (groups[category] || 0) + normalizeMoneyAmount(entry.amount);
    return groups;
  }, {});
}

function groupMoneyByProject(entries) {
  return entries.reduce((groups, entry) => {
    const project = (entry.relatedProject || "").trim();
    if (!project) return groups;
    groups[project] = (groups[project] || 0) + normalizeMoneyAmount(entry.amount);
    return groups;
  }, {});
}

function getBillsDueSoon() {
  const today = getLocalDateValue();
  const sevenDaysFromNow = getLocalDateValue(new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate() + 7));
  return moneyBills.filter((bill) => bill.status !== "Paid" && bill.dueDate >= today && bill.dueDate <= sevenDaysFromNow);
}

function getOverBudgetCategories() {
  const actualByCategory = groupMoneyByCategory(getMoneyMonthEntries().filter((entry) => entry.type === "expense"));
  return moneyBudgets
    .filter((budget) => budget.monthlyBudget > 0 && (actualByCategory[budget.category] || 0) > budget.monthlyBudget)
    .map((budget) => budget.category);
}

function formatMonthLabel(monthValue) {
  const [year, month] = String(monthValue || getLocalMonthValue()).split("-").map(Number);
  return new Date(year, month - 1, 1).toLocaleDateString(undefined, { month: "long", year: "numeric" });
}

function renderContentStudio() {
  const list = document.querySelector("[data-content-list]");
  const contentIdeas = getFilteredContentIdeas();

  renderContentStudioHeader();
  renderContentStudioFollowUps();
  renderContentStudioPipeline();
  renderContentStudioGroups(contentIdeas);
  renderContentStudioBlueprint();

  if (!list) {
    return;
  }

  if (contentIdeas.length === 0) {
    list.innerHTML = `<div class="empty-state">No content ideas match the current filters. Add one or choose All.</div>`;
    return;
  }

  list.innerHTML = contentIdeas.map((contentIdea) => renderContentStudioCard(normalizeContentStudioIdea(contentIdea))).join("");
}

function renderContentStudioSectionHeader(sectionKey, collapseId) {
  const meta = getContentStudioMeta(sectionKey);
  return `
    <div class="collapse-header content-section-head">
      <div>
        <h3>${escapeHTML(meta.title)}</h3>
        <p>${escapeHTML(meta.description)}</p>
      </div>
      <div class="content-section-actions">
        <button class="widget-inline-btn" data-edit-content-studio-section="${escapeHTML(sectionKey)}" type="button">Edit</button>
        <button class="collapse-toggle" data-collapse-toggle="${escapeHTML(collapseId)}" type="button">Collapse</button>
      </div>
    </div>
  `;
}

function getContentStudioMeta(sectionKey) {
  const defaults = getDefaultContentStudioPanelMeta();
  return {
    ...defaults[sectionKey],
    ...(isPlainObject(contentStudioPanelMeta[sectionKey]) ? contentStudioPanelMeta[sectionKey] : {})
  };
}

function renderContentStudioHeader() {
  const target = document.querySelector("#contentStudioHeader");
  if (!target) return;

  const ideas = getNormalizedContentStudioIdeas();
  const readyDraft = ideas.filter((idea) => idea.status === "Ready to Draft").length;
  const readyPost = ideas.filter((idea) => idea.status === "Ready to Post").length;
  const recent = ideas.filter((idea) => isRecentContentIdea(idea)).length;

  target.innerHTML = `
    ${renderContentStudioSectionHeader("header", "contentStudio:header")}
    <div class="content-header-body">
      <div>
        <h2>Content Studio</h2>
        <p>Capture, organize, and turn ideas into posts, videos, pages, or content experiments.</p>
      </div>
      <div class="content-stat-grid">
        <span><strong>${ideas.length}</strong><em>Total Ideas</em></span>
        <span><strong>${readyDraft}</strong><em>Ready to Draft</em></span>
        <span><strong>${readyPost}</strong><em>Ready to Post</em></span>
        <span><strong>${recent}</strong><em>Recent Ideas</em></span>
      </div>
    </div>
  `;
}

function renderContentStudioFollowUps() {
  const target = document.querySelector("#contentStudioFollowups");
  if (!target) return;
  const items = getContentStudioFollowUps();

  if (items.length === 0) {
    target.innerHTML = `<div class="empty-state">Content follow-ups will appear here when ideas are marked ready to draft, ready to post, or connected to a project.</div>`;
    return;
  }

  target.innerHTML = items.map((idea) => renderContentStudioFollowUpCard(idea)).join("");
}

function renderContentStudioFollowUpCard(idea) {
  const expansionId = `followup:${idea.id}`;
  const isExpanded = isCardExpanded("contentFollowup", expansionId);
  const body = [getContentStudioFollowUpReason(idea), idea.hook, idea.outline].filter(Boolean).join("\n\n");
  const shouldTruncate = isLongPreviewText(body, 190);
  const preview = isExpanded || !shouldTruncate ? body : makeLongPreview(body, 190);

  return `
    <article class="content-followup-card">
      <div class="content-chip-row">
        <span>${escapeHTML(getContentStudioFollowUpReason(idea))}</span>
        <span>${escapeHTML(idea.contentType)}</span>
        ${idea.platform ? `<span>${escapeHTML(idea.platform)}</span>` : ""}
      </div>
      <strong>${escapeHTML(makeLongPreview(idea.title, 92))}</strong>
      <p>${escapeHTML(preview || "Review this idea and choose the next content move.")}</p>
      <div class="content-card-actions">
        ${shouldTruncate ? `<button class="details-toggle" data-toggle-card-section="contentFollowup" data-toggle-card-id="${escapeHTML(expansionId)}" type="button">${isExpanded ? "Show less" : "Keep reading"}</button>` : ""}
        <button class="edit-btn" data-edit-content-id="${escapeHTML(idea.id)}" type="button">Edit</button>
      </div>
    </article>
  `;
}

function renderContentStudioPipeline() {
  const target = document.querySelector("#contentStudioPipeline");
  if (!target) return;
  const ideas = getNormalizedContentStudioIdeas();

  target.innerHTML = getContentStudioStatuses().map((status) => {
    const count = ideas.filter((idea) => idea.status === status).length;
    return `
      <span class="content-pipeline-pill">
        <strong>${escapeHTML(status)}</strong>
        <span>${count}</span>
      </span>
    `;
  }).join("");
}

function renderContentStudioGroups(filteredIdeas) {
  const target = document.querySelector("#contentStudioGroups");
  if (!target) return;
  const groups = getContentStudioGroups(filteredIdeas.map(normalizeContentStudioIdea));

  if (groups.length === 0) {
    target.innerHTML = `<div class="empty-state">Content groups will appear when you save ideas with a type, platform, project, business tag, AI tag, or lesson tag.</div>`;
    return;
  }

  target.innerHTML = groups.map((group) => `
    <section class="content-group-row">
      <div class="content-group-head">
        <div>
          <p class="eyebrow">${escapeHTML(group.eyebrow)}</p>
          <h4>${escapeHTML(group.title)}</h4>
        </div>
        <span>${group.items.length}</span>
      </div>
      <div class="content-mini-row">
        ${group.items.slice(0, 6).map((idea) => renderContentStudioMiniCard(idea)).join("")}
      </div>
    </section>
  `).join("");
}

function renderContentStudioBlueprint() {
  const target = document.querySelector("#contentStudioBlueprint");
  if (!target) return;
  const idea = getContentStudioFollowUps()[0] || getNormalizedContentStudioIdeas()[0];

  if (!idea) {
    target.innerHTML = `<div class="empty-state">Choose or save a content idea to map Hook → Main Point → Format → Platform → Next Step.</div>`;
    return;
  }

  const steps = [
    ["Hook", makeLongPreview(idea.hook || idea.title || "What opens the idea?", 120)],
    ["Main Point", makeLongPreview(idea.outline || "What should the audience understand or do?", 120)],
    ["Format", idea.contentType || "Other"],
    ["Platform", idea.platform || "Choose the best channel"],
    ["Next Step", makeLongPreview(getContentStudioNextStep(idea), 120)]
  ];

  target.innerHTML = `
    <div class="content-blueprint-context">
      <p class="eyebrow">Current Idea</p>
      <h3>${escapeHTML(makeLongPreview(idea.title, 95))}</h3>
      <p>${escapeHTML(makeLongPreview([idea.hook, idea.outline].filter(Boolean).join(" "), 160) || "Add a hook and outline to make this easier to draft.")}</p>
    </div>
    <div class="content-blueprint-steps">
      ${steps.map(([label, value]) => `<span><strong>${escapeHTML(label)}</strong><em>${escapeHTML(value)}</em></span>`).join("")}
    </div>
  `;
}

function renderContentStudioCard(contentIdea) {
  if (editingContentId === contentIdea.id) {
    return renderContentStudioEditCard(contentIdea);
  }

  const isExpanded = isCardExpanded("content", contentIdea.id);
  const body = getContentStudioBody(contentIdea);
  const shouldTruncate = isLongPreviewText(body, 220);
  const preview = isExpanded || !shouldTruncate ? body : makeLongPreview(body, 220);
  const pinButtonText = contentIdea.pinned ? "Unpin" : "Pin";

  return `
    <article class="content-idea-card ${contentIdea.pinned ? "pinned" : ""}">
      ${contentIdea.pinned ? `<div class="pin-label">Pinned</div>` : ""}
      <div class="content-card-head">
        <h3>${escapeHTML(makeLongPreview(contentIdea.title, 95))}</h3>
        <span>${escapeHTML(contentIdea.createdAt || "No date")}</span>
      </div>
      <div class="content-chip-row">
        <span>${escapeHTML(contentIdea.contentType)}</span>
        ${contentIdea.platform ? `<span>${escapeHTML(contentIdea.platform)}</span>` : ""}
        <span>${escapeHTML(contentIdea.status)}</span>
      </div>
      <p class="content-preview">${escapeHTML(preview || "No hook or outline saved yet.")}</p>
      ${contentIdea.relatedProject ? `<div class="content-related">Project: ${escapeHTML(contentIdea.relatedProject)}</div>` : ""}
      ${contentIdea.tags.length ? `<div class="tag-list">${contentIdea.tags.slice(0, 5).map((tag) => `<span class="tag-pill">${escapeHTML(tag)}</span>`).join("")}</div>` : ""}
      <div class="content-card-actions">
        ${shouldTruncate ? `<button class="details-toggle" data-toggle-card-section="content" data-toggle-card-id="${escapeHTML(contentIdea.id)}" type="button">${isExpanded ? "Show less" : "Keep reading"}</button>` : ""}
        <button class="pin-btn" data-pin-section="content" data-pin-id="${escapeHTML(contentIdea.id)}" type="button">${pinButtonText}</button>
        <button class="edit-btn" data-edit-content-id="${escapeHTML(contentIdea.id)}" type="button">Edit</button>
        <button class="delete-btn" data-delete-section="content" data-delete-id="${escapeHTML(contentIdea.id)}" type="button">Delete</button>
      </div>
    </article>
  `;
}

function renderContentStudioMiniCard(contentIdea) {
  return `
    <article class="content-mini-card">
      <div class="content-chip-row">
        <span>${escapeHTML(contentIdea.status)}</span>
        <span>${escapeHTML(contentIdea.contentType)}</span>
      </div>
      <strong>${escapeHTML(makeLongPreview(contentIdea.title, 78))}</strong>
      <p>${escapeHTML(makeLongPreview(getContentStudioBody(contentIdea), 120) || "No preview saved yet.")}</p>
      <button class="edit-btn" data-edit-content-id="${escapeHTML(contentIdea.id)}" type="button">Edit</button>
    </article>
  `;
}

function renderContentStudioEditCard(contentIdea) {
  return `
    <article class="content-idea-card content-edit-card is-expanded ${contentIdea.pinned ? "pinned" : ""}" data-content-card="${contentIdea.id}">
      ${contentIdea.pinned ? `<div class="pin-label">Pinned</div>` : ""}
      <div class="project-edit-grid">
        <label>Title<input name="editContentTitle" type="text" value="${escapeHTML(contentIdea.title)}"></label>
        <label>Content Type<select name="editContentType">${renderProjectOptions(["YouTube Video", "YouTube Short", "TikTok/Reel", "Website Post", "Guide", "Social Post"], contentIdea.rawContentType || contentIdea.contentType)}</select></label>
        <label>Platform<input name="editContentPlatform" type="text" value="${escapeHTML(contentIdea.rawPlatform || contentIdea.platform)}"></label>
        <label>Status<select name="editContentStatus">${renderProjectOptions(["Idea", "Drafting", "Ready", "Posted", "Later"], contentIdea.rawStatus || contentIdea.status)}</select></label>
        <label class="full-width">Hook / Opening<textarea name="editContentHook" rows="2">${escapeHTML(contentIdea.hook)}</textarea></label>
        <label class="full-width">Notes / Outline<textarea name="editContentOutline" rows="4">${escapeHTML(contentIdea.outline)}</textarea></label>
        <label>Related Project<input name="editContentProject" type="text" value="${escapeHTML(contentIdea.relatedProject)}"></label>
        <label>Related Tags<input name="editContentTags" type="text" value="${escapeHTML(contentIdea.tags.join(", "))}"></label>
      </div>
      <div class="entry-meta">Added ${escapeHTML(contentIdea.createdAt || "")}</div>
      <div class="entry-actions">
        <button class="save-edit-btn" data-save-content-id="${escapeHTML(contentIdea.id)}">Save Content Idea</button>
        <button class="cancel-edit-btn" data-cancel-content-edit="true">Cancel</button>
      </div>
    </article>
  `;
}

function getNormalizedContentStudioIdeas() {
  return (appData.content || []).map(normalizeContentStudioIdea);
}

function normalizeContentStudioIdea(contentIdea) {
  const tags = Array.isArray(contentIdea.tags) ? contentIdea.tags : [];
  const rawTitle = contentIdea.title || contentIdea.text || contentIdea.hook || contentIdea.outline || "";
  return {
    ...contentIdea,
    title: rawTitle ? getFirstLine(rawTitle) : "Untitled Content Idea",
    rawContentType: contentIdea.contentType || "",
    contentType: normalizeContentStudioType(contentIdea.contentType),
    rawPlatform: contentIdea.platform || "",
    platform: normalizeContentStudioPlatform(contentIdea.platform),
    rawStatus: contentIdea.status || "",
    status: normalizeContentStudioStatus(contentIdea.status),
    hook: contentIdea.hook || "",
    outline: contentIdea.outline || contentIdea.text || "",
    relatedProject: contentIdea.relatedProject || "",
    tags
  };
}

function getContentStudioBody(contentIdea) {
  return [contentIdea.hook, contentIdea.outline].filter(Boolean).join("\n\n");
}

function getContentStudioStatuses() {
  return ["Idea Inbox", "Research Needed", "Outline", "Drafting", "Ready to Draft", "Ready to Post", "Posted / Archived"];
}

function normalizeContentStudioStatus(status) {
  const map = {
    Idea: "Idea Inbox",
    Later: "Idea Inbox",
    Researching: "Research Needed",
    Outline: "Outline",
    Drafting: "Drafting",
    Draft: "Drafting",
    "Ready to Draft": "Ready to Draft",
    Ready: "Ready to Post",
    "Ready to Post": "Ready to Post",
    Posted: "Posted / Archived",
    Archived: "Posted / Archived",
    "Posted / Archived": "Posted / Archived"
  };
  const normalized = map[status] || status;
  return getContentStudioStatuses().includes(normalized) ? normalized : "Idea Inbox";
}

function normalizeContentStudioType(type) {
  const value = String(type || "").toLowerCase();
  if (value.includes("short") || value.includes("reel") || value.includes("tiktok")) return "Reel";
  if (value.includes("youtube") || value.includes("video")) return "Video";
  if (value.includes("blog") || value.includes("website")) return value.includes("website") ? "Website" : "Blog";
  if (value.includes("guide") || value.includes("tutorial")) return value.includes("tutorial") ? "Tutorial" : "Tutorial";
  if (value.includes("thread")) return "Thread";
  if (value.includes("social") || value.includes("post")) return "Post";
  if (value.includes("note")) return "Note";
  return type ? makeLongPreview(type, 24) : "Other";
}

function normalizeContentStudioPlatform(platform) {
  const value = String(platform || "").toLowerCase();
  if (!value) return "";
  if (value.includes("instagram")) return "Instagram";
  if (value.includes("youtube")) return "YouTube";
  if (value.includes("website") || value.includes("blog")) return "Website";
  if (value.includes("tiktok")) return "TikTok";
  if (value === "x" || value.includes("twitter")) return "X";
  if (value.includes("newsletter") || value.includes("email")) return "Newsletter";
  return makeLongPreview(platform, 28);
}

function isRecentContentIdea(idea) {
  const date = getComparableDateTime(idea.updatedAt || idea.createdAt);
  if (!date) return false;
  return Date.now() - date <= 1000 * 60 * 60 * 24 * 14;
}

function getContentStudioFollowUps() {
  return getNormalizedContentStudioIdeas()
    .filter((idea) => ["Ready to Draft", "Ready to Post"].includes(idea.status)
      || String(idea.relatedProject || "").trim()
      || hasContentStudioMoneyConnection(idea)
      || hasContentStudioAiLearningConnection(idea)
      || isMissingContentStudioMetadata(idea))
    .slice(0, 8);
}

function getContentStudioFollowUpReason(idea) {
  if (idea.status === "Ready to Draft") return "Ready to draft";
  if (idea.status === "Ready to Post") return "Ready to post";
  if (String(idea.relatedProject || "").trim()) return "Project-linked";
  if (hasContentStudioMoneyConnection(idea)) return "Business / money angle";
  if (hasContentStudioAiLearningConnection(idea)) return "AI / lesson connection";
  if (isMissingContentStudioMetadata(idea)) return "Needs metadata";
  return idea.status;
}

function isMissingContentStudioMetadata(idea) {
  return !String(idea.rawContentType || "").trim()
    || !String(idea.rawStatus || "").trim()
    || !String(idea.rawPlatform || "").trim()
    || !getContentStudioBody(idea).trim();
}

function hasContentStudioMoneyConnection(idea) {
  const text = getContentStudioSearchText(idea);
  return ["money", "business", "offer", "service", "product", "revenue", "client", "sell"].some((word) => text.includes(word));
}

function hasContentStudioAiLearningConnection(idea) {
  const text = getContentStudioSearchText(idea);
  return ["ai", "chatgpt", "codex", "automation", "lesson", "learned", "learning", "research"].some((word) => text.includes(word));
}

function getContentStudioSearchText(idea) {
  return [
    idea.title,
    idea.rawContentType,
    idea.platform,
    idea.status,
    idea.hook,
    idea.outline,
    idea.relatedProject,
    ...(Array.isArray(idea.tags) ? idea.tags : [])
  ].join(" ").toLowerCase();
}

function getContentStudioGroups(ideas) {
  const groups = [
    ["Social Posts", "Social", (idea) => ["Post", "Reel", "Thread"].includes(idea.contentType) || ["Instagram", "TikTok", "X"].includes(idea.platform)],
    ["Video Ideas", "Video", (idea) => ["Video", "Reel"].includes(idea.contentType) || idea.platform === "YouTube"],
    ["Website / Blog Ideas", "Website", (idea) => ["Website", "Blog"].includes(idea.contentType) || idea.platform === "Website"],
    ["Tutorials / PlayBook Ideas", "Tutorial", (idea) => idea.contentType === "Tutorial" || getContentStudioSearchText(idea).includes("playbook")],
    ["Business / Money Content", "Business", hasContentStudioMoneyConnection],
    ["AI Learning Content", "AI / Learning", hasContentStudioAiLearningConnection]
  ];
  const used = new Set();
  const rendered = groups.map(([title, eyebrow, match]) => {
    const items = ideas.filter((idea) => !used.has(idea.id) && match(idea));
    items.forEach((idea) => used.add(idea.id));
    return { title, eyebrow, items };
  }).filter((group) => group.items.length);
  const other = ideas.filter((idea) => !used.has(idea.id));
  if (other.length || !rendered.length) rendered.push({ title: "Other / Uncategorized", eyebrow: "Other", items: other });
  return rendered.filter((group) => group.items.length);
}

function getContentStudioNextStep(idea) {
  if (idea.status === "Ready to Post") return "Review the final draft, choose the channel, and publish or schedule it.";
  if (idea.status === "Ready to Draft") return "Turn the hook and main points into a first draft.";
  if (idea.status === "Drafting") return "Finish the draft and mark it ready to post when it has a clear call to action.";
  if (idea.status === "Outline") return "Expand the outline into a draftable structure.";
  if (idea.status === "Research Needed") return "Add supporting examples, sources, or lessons before drafting.";
  if (!idea.rawPlatform) return "Choose the best platform or channel.";
  if (!idea.hook) return "Write the hook or opening angle.";
  return "Choose whether this should become an outline, draft, or scheduled post.";
}

function editContentStudioSection(sectionKey) {
  const defaults = getDefaultContentStudioPanelMeta();
  const currentMeta = getContentStudioMeta(sectionKey);
  if (!defaults[sectionKey]) return;

  const title = prompt("Content Studio section title", currentMeta.title);
  if (title === null) return;
  const description = prompt("Content Studio section description", currentMeta.description);
  if (description === null) return;

  contentStudioPanelMeta[sectionKey] = {
    title: title.trim() || defaults[sectionKey].title,
    description: description.trim() || defaults[sectionKey].description
  };
  saveContentStudioPanelMeta();
  renderContentStudio();
  applyCollapseState();
}

function renderMoneyLab() {
  const list = document.querySelector("[data-money-list]");
  const moneyIdeas = getFilteredMoneyLabIdeas();

  renderMoneyLabStatus();
  renderMoneyLabFollowUps();
  renderMoneyLabPipeline();
  renderMoneyLabBlueprint();
  renderMoneyLabFilterBar();

  if (!list) {
    return;
  }

  if (moneyIdeas.length === 0) {
    list.innerHTML = `<div class="empty-state">No money ideas match the current filters. Add one or choose All.</div>`;
    return;
  }

  list.innerHTML = `
    <div class="money-lab-card-grid">
      ${moneyIdeas.map((moneyIdea) => renderMoneyLabCard(moneyIdea)).join("")}
    </div>
  `;
}

function renderMoneyLabCard(moneyIdea) {
  if (editingMoneyId === moneyIdea.id) {
    return renderMoneyLabEditCard(moneyIdea);
  }

  const isExpanded = isCardExpanded("money", moneyIdea.id);
  const body = [moneyIdea.firstStep, moneyIdea.notes].filter(Boolean).join("\n\n");
  const shouldTruncate = isLongPreviewText(body, 220);
  const preview = isExpanded || !shouldTruncate ? body : makeLongPreview(body, 220);
  const valueDifficulty = [moneyIdea.potential ? `${moneyIdea.potential} Value` : "", moneyIdea.difficulty].filter(Boolean).join(" / ");

  return `
    <article class="money-lab-card ${moneyIdea.pinned ? "pinned" : ""}">
      <div class="money-lab-card-head">
        <h3>${escapeHTML(makeLongPreview(moneyIdea.title, 95))}</h3>
      </div>
      <div class="money-lab-chip-row">
        <span>${escapeHTML(moneyIdea.status)}</span>
        <span>${escapeHTML(moneyIdea.type)}</span>
        ${valueDifficulty ? `<span>${escapeHTML(valueDifficulty)}</span>` : ""}
      </div>
      <p class="money-lab-preview">${escapeHTML(preview || "No validation notes saved yet.")}</p>
      <div class="money-lab-actions">
        ${shouldTruncate ? `<button class="details-toggle" data-toggle-card-section="money" data-toggle-card-id="${escapeHTML(moneyIdea.id)}" type="button">${isExpanded ? "Show less" : "Keep reading"}</button>` : ""}
        <button class="edit-btn" data-edit-money-id="${escapeHTML(moneyIdea.id)}" type="button">Edit</button>
        <button class="delete-btn" data-delete-section="money" data-delete-id="${escapeHTML(moneyIdea.id)}" type="button">Delete</button>
      </div>
    </article>
  `;
}

function renderMoneyLabEditCard(moneyIdea) {
  const moneyTags = Array.isArray(moneyIdea.tags) ? moneyIdea.tags : [];
  return `
    <article class="money-lab-card money-lab-edit-card is-expanded" data-money-card="${moneyIdea.id}">
      <div class="project-edit-grid">
        <label>Title<input name="editMoneyTitle" type="text" value="${escapeHTML(moneyIdea.title)}"></label>
        <label>Type<select name="editMoneyType">${renderProjectOptions(getMoneyLabTypes(), moneyIdea.type)}</select></label>
        <label>Status<select name="editMoneyStatus">${renderProjectOptions(getMoneyLabStatuses(), moneyIdea.status)}</select></label>
        <label>Difficulty<select name="editMoneyDifficulty">${renderProjectOptions(["Easy", "Medium", "Hard"], moneyIdea.difficulty)}</select></label>
        <label>Potential<select name="editMoneyPotential">${renderProjectOptions(["Low", "Medium", "High"], moneyIdea.potential)}</select></label>
        <label>Audience / Customer<input name="editMoneyAudience" type="text" value="${escapeHTML(moneyIdea.audience || "")}"></label>
        <label>Offer<input name="editMoneyOffer" type="text" value="${escapeHTML(moneyIdea.offer || "")}"></label>
        <label>Related Project<input name="editMoneyProject" type="text" value="${escapeHTML(moneyIdea.relatedProject)}"></label>
        <label>Related Content Idea<input name="editMoneyContent" type="text" value="${escapeHTML(moneyIdea.relatedContentIdea)}"></label>
        <label class="full-width">Smallest Test / First Step<textarea name="editMoneyFirstStep" rows="2">${escapeHTML(moneyIdea.firstStep)}</textarea></label>
        <label class="full-width">Notes<textarea name="editMoneyNotes" rows="4">${escapeHTML(moneyIdea.notes)}</textarea></label>
        <label class="full-width">Tags<input name="editMoneyTags" type="text" value="${escapeHTML(moneyTags.join(", "))}"></label>
      </div>
      <div class="entry-actions">
        <button class="save-edit-btn" data-save-money-id="${escapeHTML(moneyIdea.id)}">Save Money Idea</button>
        <button class="cancel-edit-btn" data-cancel-money-edit="true">Cancel</button>
      </div>
    </article>
  `;
}

function renderMoneyLabSectionHeader(sectionKey, collapseId) {
  const meta = getMoneyLabMeta(sectionKey);
  return `
    <div class="collapse-header money-lab-section-head">
      <div>
        <h3>${escapeHTML(meta.title)}</h3>
        <p>${escapeHTML(meta.description)}</p>
      </div>
      <div class="money-lab-section-actions">
        <button class="widget-inline-btn" data-edit-money-lab-section="${escapeHTML(sectionKey)}" type="button">Edit</button>
        <button class="collapse-toggle" data-collapse-toggle="${escapeHTML(collapseId)}" type="button">Collapse</button>
      </div>
    </div>
  `;
}

function getMoneyLabMeta(sectionKey) {
  const defaults = getDefaultMoneyLabPanelMeta();
  return {
    ...defaults[sectionKey],
    ...(isPlainObject(moneyLabPanelMeta[sectionKey]) ? moneyLabPanelMeta[sectionKey] : {})
  };
}

function renderMoneyLabStatus() {
  const target = document.querySelector("#moneyLabStatusPanel");
  if (!target) return;
  const ideas = getNormalizedMoneyLabIdeas();
  const quickWins = ideas.filter((idea) => idea.status === "Quick Win" || (idea.potential === "High" && idea.difficulty === "Easy")).length;
  const highPotential = ideas.filter((idea) => idea.potential === "High").length;
  const ready = ideas.filter((idea) => ["Ready to Test", "Active Experiment"].includes(idea.status)).length;

  target.innerHTML = `
    ${renderMoneyLabSectionHeader("status", "moneyLab:status")}
    <div class="money-lab-status-body">
      <div>
        <h2>Money Lab / Money Ideas</h2>
        <p>Capture, evaluate, and turn money ideas into experiments.</p>
      </div>
      <div class="money-lab-stat-grid">
        <button data-money-lab-filter="all" type="button"><strong>${ideas.length}</strong><span>Total Ideas</span></button>
        <button data-money-lab-filter="quick" type="button"><strong>${quickWins}</strong><span>Quick Wins</span></button>
        <button data-money-lab-filter="high" type="button"><strong>${highPotential}</strong><span>High Potential</span></button>
        <button data-money-lab-filter="ready" type="button"><strong>${ready}</strong><span>Ready to Test</span></button>
        <button data-scroll-money-lab-add="true" type="button"><strong>+</strong><span>Add Idea</span></button>
      </div>
    </div>
  `;
}

function renderMoneyLabFollowUps() {
  const target = document.querySelector("#moneyLabFollowupsList");
  if (!target) return;
  const items = getMoneyLabFollowUps();

  if (items.length === 0) {
    target.innerHTML = `<div class="empty-state">Money follow-ups will appear here when ideas are marked high-potential, ready to test, or connected to a project.</div>`;
    return;
  }

  target.innerHTML = items.map((idea) => renderMoneyLabFollowUpCard(idea)).join("");
}

function renderMoneyLabFollowUpCard(idea) {
  const expansionId = `followup:${idea.id}`;
  const isExpanded = isCardExpanded("moneyLab", expansionId);
  const body = [getMoneyLabFollowUpReason(idea), idea.firstStep, idea.notes].filter(Boolean).join("\n\n");
  const shouldTruncate = isLongPreviewText(body, 190);
  const preview = isExpanded || !shouldTruncate ? body : makeLongPreview(body, 190);

  return `
    <article class="money-lab-followup-card">
      <div class="money-lab-chip-row">
        <span>${escapeHTML(getMoneyLabFollowUpReason(idea))}</span>
        <span>${escapeHTML(idea.type)}</span>
        <span>${escapeHTML(idea.potential)} / ${escapeHTML(idea.difficulty)}</span>
      </div>
      <strong>${escapeHTML(makeLongPreview(idea.title, 90))}</strong>
      <p>${escapeHTML(preview || "Review this idea and choose the next test.")}</p>
      <div class="money-lab-actions">
        ${shouldTruncate ? `<button class="details-toggle" data-toggle-card-section="moneyLab" data-toggle-card-id="${escapeHTML(expansionId)}" type="button">${isExpanded ? "Show less" : "Keep reading"}</button>` : ""}
        <button class="edit-btn" data-edit-money-id="${escapeHTML(idea.id)}" type="button">Edit</button>
        <button class="delete-btn" data-delete-section="money" data-delete-id="${escapeHTML(idea.id)}" type="button">Delete</button>
      </div>
    </article>
  `;
}

function renderMoneyLabPipeline() {
  const target = document.querySelector("#moneyLabPipelineBoard");
  if (!target) return;
  const ideas = getNormalizedMoneyLabIdeas();

  target.innerHTML = getMoneyLabStatuses().map((status) => {
    const count = ideas.filter((idea) => idea.status === status).length;
    return `
      <button class="money-lab-pipeline-pill" data-money-lab-filter="${escapeHTML(status === "Done / Archived" ? "done" : status === "Research Needed" ? "research" : status === "Ready to Test" ? "ready" : status === "Quick Win" ? "quick" : "all")}" type="button">
        <strong>${escapeHTML(status)}</strong>
        <span>${count}</span>
      </button>
    `;
  }).join("");
}

function renderMoneyLabBlueprint() {
  const target = document.querySelector("#moneyLabBlueprint");
  if (!target) return;
  const idea = getMoneyLabFollowUps()[0] || getNormalizedMoneyLabIdeas()[0];
  const steps = [
    ["Problem", makeLongPreview(idea?.notes || "What pain or opportunity does this solve?", 120)],
    ["Offer", makeLongPreview(idea?.offer || idea?.title || "What could you sell or build?", 120)],
    ["Audience", makeLongPreview(idea?.audience || "Who is this for?", 120)],
    ["Test", makeLongPreview(idea?.firstStep || "What is the smallest validation test?", 120)],
    ["Next Step", makeLongPreview(idea ? getMoneyLabNextStep(idea) : "Choose one idea and define the first test.", 120)]
  ];

  target.innerHTML = `
    <div class="money-lab-blueprint-context">
      <p class="eyebrow">${idea ? "Current Idea" : "Blueprint"}</p>
      <h3>${escapeHTML(makeLongPreview(idea?.title || "Structure the next money idea", 90))}</h3>
      <p>${escapeHTML(idea ? makeLongPreview([idea.firstStep, idea.notes].filter(Boolean).join(" "), 150) : "Use this shape before turning an idea into a project, content test, or offer.")}</p>
    </div>
    <div class="money-lab-blueprint-steps">
      ${steps.map(([label, value]) => `<span><strong>${escapeHTML(label)}</strong><em>${escapeHTML(value)}</em></span>`).join("")}
    </div>
  `;
}

function renderMoneyLabFilterBar() {
  const target = document.querySelector("#moneyLabFilterBar");
  if (!target) return;
  const filters = [
    ["all", "All"],
    ["quick", "Quick Wins"],
    ["high", "High Potential"],
    ["ready", "Ready to Test"],
    ["research", "Research Needed"],
    ["project", "Related to Project"],
    ["done", "Done"]
  ];

  target.innerHTML = filters.map(([value, label]) => `
    <button class="${moneyLabFilter === value ? "active" : ""}" data-money-lab-filter="${value}" type="button">${label}</button>
  `).join("");
}

function getNormalizedMoneyLabIdeas() {
  return (appData.money || []).map((idea) => ({
    ...idea,
    title: idea.title || getFirstLine(idea.notes) || "Untitled Money Idea",
    type: normalizeMoneyLabType(idea.type),
    status: normalizeMoneyLabStatus(idea.status),
    potential: ["Low", "Medium", "High"].includes(idea.potential) ? idea.potential : "Medium",
    difficulty: ["Easy", "Medium", "Hard"].includes(idea.difficulty) ? idea.difficulty : "Medium",
    audience: idea.audience || "",
    offer: idea.offer || "",
    firstStep: idea.firstStep || "",
    notes: idea.notes || "",
    searchText: [
      idea.title,
      idea.type,
      idea.status,
      idea.difficulty,
      idea.potential,
      idea.audience,
      idea.offer,
      idea.firstStep,
      idea.notes,
      idea.relatedProject,
      idea.relatedContentIdea,
      ...(Array.isArray(idea.tags) ? idea.tags : [])
    ].join(" ").toLowerCase()
  }));
}

function getFilteredMoneyLabIdeas() {
  const searchTerm = searchInput.value.trim().toLowerCase();
  const selectedTag = tagFilter.value.toLowerCase();
  return getNormalizedMoneyLabIdeas()
    .filter((idea) => {
      const tags = Array.isArray(idea.tags) ? idea.tags : [];
      const matchesSearch = !searchTerm || idea.searchText.includes(searchTerm) || tags.some((tag) => tag.toLowerCase().includes(searchTerm));
      const matchesTag = !selectedTag || tags.some((tag) => tag.toLowerCase() === selectedTag);
      return matchesSearch && matchesTag && matchesMoneyLabFilter(idea, moneyLabFilter);
    })
    .sort((first, second) => getComparableDateTime(second.updatedAt || second.createdAt) - getComparableDateTime(first.updatedAt || first.createdAt));
}

function matchesMoneyLabFilter(idea, filter) {
  if (!filter || filter === "all") return true;
  if (filter === "quick") return idea.status === "Quick Win" || (idea.potential === "High" && idea.difficulty === "Easy");
  if (filter === "high") return idea.potential === "High";
  if (filter === "ready") return ["Ready to Test", "Active Experiment"].includes(idea.status);
  if (filter === "research") return idea.status === "Research Needed";
  if (filter === "project") return Boolean(String(idea.relatedProject || "").trim());
  if (filter === "done") return idea.status === "Done / Archived";
  return true;
}

function getMoneyLabGroups(ideas) {
  const groups = [
    ["Service Ideas", "Services", (idea) => idea.type === "Service"],
    ["Digital Product Ideas", "Products", (idea) => idea.type === "Digital Product"],
    ["Content / Audience Ideas", "Content", (idea) => idea.type === "Content"],
    ["Local Business Ideas", "Local", (idea) => idea.type === "Local Business"],
    ["AI / Automation Ideas", "AI", (idea) => ["AI Tool", "Automation", "Automation Service"].includes(idea.type)],
    ["Website / Template Ideas", "Templates", (idea) => ["Template", "Website"].includes(idea.type)],
    ["Side Hustle Ideas", "Side Hustle", (idea) => idea.type === "Side Hustle"]
  ];
  const used = new Set();
  const rendered = groups.map(([title, eyebrow, match]) => {
    const items = ideas.filter((idea) => !used.has(idea.id) && match(idea));
    items.forEach((idea) => used.add(idea.id));
    return { title, eyebrow, items };
  }).filter((group) => group.items.length);
  const other = ideas.filter((idea) => !used.has(idea.id));
  if (other.length || !rendered.length) rendered.push({ title: "Other / Uncategorized", eyebrow: "Other", items: other });
  return rendered;
}

function getMoneyLabFollowUps() {
  return getNormalizedMoneyLabIdeas()
    .filter((idea) => idea.potential === "High"
      || ["Ready to Test", "Research Needed", "Active Experiment", "Turn Into Project", "Quick Win"].includes(idea.status)
      || String(idea.relatedProject || "").trim()
      || String(idea.relatedContentIdea || "").trim()
      || !String(idea.firstStep || "").trim()
      || !String(idea.notes || "").trim())
    .slice(0, 6);
}

function getMoneyLabFollowUpReason(idea) {
  if (idea.potential === "High") return "High potential";
  if (idea.status === "Ready to Test") return "Ready to test";
  if (idea.status === "Research Needed") return "Needs research";
  if (idea.status === "Quick Win") return "Quick win";
  if (String(idea.relatedProject || "").trim()) return "Project-linked";
  if (!String(idea.firstStep || "").trim() || !String(idea.notes || "").trim()) return "Needs review";
  return idea.status;
}

function getMoneyLabNextStep(idea) {
  if (idea.firstStep) return idea.firstStep;
  if (idea.status === "Research Needed") return "Research the audience, offer, and smallest validation test.";
  if (idea.status === "Ready to Test") return "Run the smallest test and record what happened.";
  return "Define the smallest next validation step.";
}

function getMoneyLabStatuses() {
  return ["Idea Inbox", "Research Needed", "Quick Win", "Ready to Test", "Active Experiment", "Turn Into Project", "Done / Archived"];
}

function getMoneyLabTypes() {
  return ["Service", "Digital Product", "Content", "Local Business", "AI Tool", "Automation", "Template", "Website", "Side Hustle", "Other"];
}

function normalizeMoneyLabStatus(status) {
  const map = {
    Idea: "Idea Inbox",
    Researching: "Research Needed",
    Testing: "Ready to Test",
    Active: "Active Experiment",
    Done: "Done / Archived",
    Later: "Idea Inbox",
    Paused: "Idea Inbox"
  };
  const normalized = map[status] || status;
  return getMoneyLabStatuses().includes(normalized) ? normalized : "Idea Inbox";
}

function normalizeMoneyLabType(type) {
  const map = {
    "App / Tool": "AI Tool",
    "Automation Service": "Automation"
  };
  const normalized = map[type] || type;
  return getMoneyLabTypes().includes(normalized) ? normalized : "Other";
}

function editMoneyLabSection(sectionKey) {
  const defaults = getDefaultMoneyLabPanelMeta();
  const currentMeta = getMoneyLabMeta(sectionKey);
  if (!defaults[sectionKey]) return;

  const title = prompt("Section title", currentMeta.title);
  if (title === null) return;
  const description = prompt("Section description", currentMeta.description);
  if (description === null) return;

  moneyLabPanelMeta[sectionKey] = {
    title: title.trim() || defaults[sectionKey].title,
    description: description.trim() || defaults[sectionKey].description
  };
  saveMoneyLabPanelMeta();
  renderMoneyLab();
}

function renderExperiments() {
  const list = document.querySelector("[data-experiment-list]");
  const experiments = getFilteredExperiments();

  if (!list) {
    return;
  }

  if (experiments.length === 0) {
    list.innerHTML = `<div class="empty-state">${emptyMessages.experiments}</div>`;
    return;
  }

  list.innerHTML = experiments.map((experiment) => {
    const experimentTags = Array.isArray(experiment.tags) ? experiment.tags : [];
    const tagDisplay = experimentTags.length > 0
      ? `<div class="tag-list">${experimentTags.map((tag) => `<span class="tag-pill">${escapeHTML(tag)}</span>`).join("")}</div>`
      : "";
    const pinnedLabel = experiment.pinned ? `<div class="pin-label">Pinned</div>` : "";
    const pinButtonText = experiment.pinned ? "Unpin" : "Pin";

    if (editingExperimentId === experiment.id) {
      return `
        <article class="project-card ${experiment.pinned ? "pinned" : ""}" data-experiment-card="${experiment.id}">
          ${pinnedLabel}
          <div class="project-edit-grid">
            <label>
              Experiment Name
              <input name="editExperimentName" type="text" value="${escapeHTML(experiment.name)}">
            </label>
            <label>
              Date
              <input name="editExperimentDate" type="date" value="${escapeHTML(experiment.date)}">
            </label>
            <label>
              Tool Used
              <select name="editToolUsed">
                ${renderProjectOptions(["ChatGPT", "Codex", "ChatGPT + Codex", "Other AI Tool"], experiment.toolUsed)}
              </select>
            </label>
            <label>
              Related Project
              <input name="editExperimentProject" type="text" value="${escapeHTML(experiment.relatedProject)}">
            </label>
            <label class="full-width">
              Prompt Used
              <textarea name="editPromptUsed" rows="3">${escapeHTML(experiment.promptUsed)}</textarea>
            </label>
            <label class="full-width">
              Goal
              <textarea name="editGoal" rows="2">${escapeHTML(experiment.goal)}</textarea>
            </label>
            <label class="full-width">
              Result
              <textarea name="editResult" rows="3">${escapeHTML(experiment.result)}</textarea>
            </label>
            <label>
              Tags
              <input name="editExperimentTags" type="text" value="${escapeHTML(experimentTags.join(", "))}">
            </label>
            <label class="full-width">
              What Worked
              <textarea name="editWorked" rows="3">${escapeHTML(experiment.worked)}</textarea>
            </label>
            <label class="full-width">
              What Failed / Got Confusing
              <textarea name="editFailed" rows="3">${escapeHTML(experiment.failed)}</textarea>
            </label>
            <label class="full-width">
              Lesson Learned
              <textarea name="editLesson" rows="3">${escapeHTML(experiment.lesson)}</textarea>
            </label>
            <label class="full-width">
              Next Step
              <textarea name="editNextStep" rows="2">${escapeHTML(experiment.nextStep)}</textarea>
            </label>
          </div>
          <div class="entry-meta">Added ${experiment.createdAt}</div>
          <div class="entry-actions">
            <button class="save-edit-btn" data-save-experiment-id="${experiment.id}">Save Experiment</button>
            <button class="cancel-edit-btn" data-cancel-experiment-edit="true">Cancel</button>
          </div>
        </article>
      `;
    }

    return `
      <article class="project-card collapsible-card ${getCardExpandClass("experiments", experiment.id)} ${experiment.pinned ? "pinned" : ""}">
        ${pinnedLabel}
        <div class="project-header">
          <div>
            <h3>${escapeHTML(experiment.name)}</h3>
            <div class="entry-meta">Added ${experiment.createdAt}</div>
          </div>
          <div class="project-badges">
            <span class="project-badge">${escapeHTML(experiment.toolUsed)}</span>
            <span class="project-badge">${escapeHTML(formatDateForDisplay(experiment.date))}</span>
          </div>
          ${renderDetailsToggle("experiments", experiment.id)}
        </div>
        ${tagDisplay}
        <div class="card-details">
        <div class="project-detail-grid">
          <div class="project-detail">
            <span>Related Project</span>
            <p>${escapeHTML(experiment.relatedProject || "No related project.")}</p>
          </div>
          <div class="project-detail">
            <span>Goal</span>
            <p>${escapeHTML(experiment.goal || "No goal recorded.")}</p>
          </div>
          <div class="project-detail full-width">
            <span>Prompt Used</span>
            <p>${escapeHTML(experiment.promptUsed || "No prompt recorded.")}</p>
          </div>
          <div class="project-detail">
            <span>Result</span>
            <p>${escapeHTML(experiment.result || "No result recorded.")}</p>
          </div>
          <div class="project-detail">
            <span>What Worked</span>
            <p>${escapeHTML(experiment.worked || "Nothing recorded yet.")}</p>
          </div>
          <div class="project-detail">
            <span>What Failed / Got Confusing</span>
            <p>${escapeHTML(experiment.failed || "Nothing recorded yet.")}</p>
          </div>
          <div class="project-detail">
            <span>Lesson Learned</span>
            <p>${escapeHTML(experiment.lesson || "No lesson recorded.")}</p>
          </div>
          <div class="project-detail full-width">
            <span>Next Step</span>
            <p>${escapeHTML(experiment.nextStep || "No next step yet.")}</p>
          </div>
        </div>
        <div class="entry-actions">
          <button class="pin-btn" data-pin-section="experiments" data-pin-id="${experiment.id}">${pinButtonText}</button>
          ${renderConvertControl("experiments", experiment.id)}
          <button class="edit-btn" data-edit-experiment-id="${experiment.id}">Edit</button>
          <button class="delete-btn" data-delete-section="experiments" data-delete-id="${experiment.id}">Delete</button>
        </div>
        </div>
      </article>
    `;
  }).join("");
}

function renderWebsitePipeline() {
  const list = document.querySelector("[data-pipeline-list]");
  const pipelineItems = getFilteredPipelineItems();

  if (!list) {
    return;
  }

  if (pipelineItems.length === 0) {
    list.innerHTML = `<div class="empty-state">${emptyMessages.websitePipeline}</div>`;
    return;
  }

  list.innerHTML = pipelineItems.map((item) => {
    const itemTags = Array.isArray(item.tags) ? item.tags : [];
    const tagDisplay = itemTags.length > 0
      ? `<div class="tag-list">${itemTags.map((tag) => `<span class="tag-pill">${escapeHTML(tag)}</span>`).join("")}</div>`
      : "";
    const pinnedLabel = item.pinned ? `<div class="pin-label">Pinned</div>` : "";
    const pinButtonText = item.pinned ? "Unpin" : "Pin";

    if (editingPipelineId === item.id) {
      return `
        <article class="project-card ${item.pinned ? "pinned" : ""}" data-pipeline-card="${item.id}">
          ${pinnedLabel}
          <div class="project-edit-grid">
            <label>
              Title
              <input name="editPipelineTitle" type="text" value="${escapeHTML(item.title)}">
            </label>
            <label>
              Source Type
              <select name="editPipelineSourceType">
                ${renderProjectOptions(["AI Library Note", "Daily Learning Log", "Codex Experiment", "Project Update", "Content Idea", "Money Lab Idea", "Other"], item.sourceType)}
              </select>
            </label>
            <label>
              Content Format
              <select name="editPipelineContentFormat">
                ${renderProjectOptions(["Website Post", "Beginner Guide", "Project Update", "YouTube Video", "Short/Reel/TikTok", "Social Post", "Newsletter"], item.contentFormat)}
              </select>
            </label>
            <label>
              Status
              <select name="editPipelineStatus">
                ${renderProjectOptions(["Idea", "Outline", "Drafting", "Ready to Publish", "Published", "Later"], item.status)}
              </select>
            </label>
            <label class="full-width">
              Main Idea
              <textarea name="editPipelineMainIdea" rows="3">${escapeHTML(item.mainIdea)}</textarea>
            </label>
            <label class="full-width">
              Draft Notes
              <textarea name="editPipelineDraftNotes" rows="4">${escapeHTML(item.draftNotes)}</textarea>
            </label>
            <label>
              Related Project
              <input name="editPipelineProject" type="text" value="${escapeHTML(item.relatedProject)}">
            </label>
            <label>
              Related AI Library Note
              <input name="editPipelineLibraryNote" type="text" value="${escapeHTML(item.relatedAiLibraryNote)}">
            </label>
            <label>
              Related Content Idea
              <input name="editPipelineContentIdea" type="text" value="${escapeHTML(item.relatedContentIdea)}">
            </label>
            <label>
              Tags
              <input name="editPipelineTags" type="text" value="${escapeHTML(itemTags.join(", "))}">
            </label>
          </div>
          <div class="entry-meta">Added ${item.createdAt}</div>
          <div class="entry-actions">
            <button class="save-edit-btn" data-save-pipeline-id="${item.id}">Save Pipeline Item</button>
            <button class="cancel-edit-btn" data-cancel-pipeline-edit="true">Cancel</button>
          </div>
        </article>
      `;
    }

    return `
      <article class="project-card collapsible-card ${getCardExpandClass("websitePipeline", item.id)} ${item.pinned ? "pinned" : ""}">
        ${pinnedLabel}
        <div class="project-header">
          <div>
            <h3>${escapeHTML(item.title)}</h3>
            <div class="entry-meta">Added ${item.createdAt}</div>
          </div>
          <div class="project-badges">
            <span class="project-badge">${escapeHTML(item.sourceType)}</span>
            <span class="project-badge">${escapeHTML(item.contentFormat)}</span>
            <span class="project-badge">${escapeHTML(item.status)}</span>
          </div>
          ${renderDetailsToggle("websitePipeline", item.id)}
        </div>
        ${tagDisplay}
        <div class="card-details">
        <div class="project-detail-grid">
          <div class="project-detail full-width">
            <span>Main Idea</span>
            <p>${escapeHTML(item.mainIdea || "No main idea yet.")}</p>
          </div>
          <div class="project-detail full-width">
            <span>Draft Notes</span>
            <p>${escapeHTML(item.draftNotes || "No draft notes yet.")}</p>
          </div>
          <div class="project-detail">
            <span>Related Project</span>
            <p>${escapeHTML(item.relatedProject || "No related project.")}</p>
          </div>
          <div class="project-detail">
            <span>Related AI Library Note</span>
            <p>${escapeHTML(item.relatedAiLibraryNote || "No related AI Library note.")}</p>
          </div>
          <div class="project-detail full-width">
            <span>Related Content Idea</span>
            <p>${escapeHTML(item.relatedContentIdea || "No related content idea.")}</p>
          </div>
        </div>
        <div class="entry-actions">
          <button class="pin-btn" data-pin-section="websitePipeline" data-pin-id="${item.id}">${pinButtonText}</button>
          <button class="edit-btn" data-edit-pipeline-id="${item.id}">Edit</button>
          <button class="delete-btn" data-delete-section="websitePipeline" data-delete-id="${item.id}">Delete</button>
        </div>
        </div>
      </article>
    `;
  }).join("");
}

function renderAutomationIdeas() {
  const list = document.querySelector("[data-automation-list]");
  const entries = getFilteredAutomationIdeas();

  renderAutomationStatus();
  renderAutomationReadyForCodex();
  renderAutomationPipeline();
  renderAutomationBlueprint();
  renderAutomationFilterBar();

  if (!list) {
    return;
  }

  if (entries.length === 0) {
    list.innerHTML = `<div class="empty-state">No automation ideas match the current filters. Add one or choose All.</div>`;
    return;
  }

  list.innerHTML = entries.map((entry) => renderAutomationIdeaCard(entry)).join("");
}

function getNormalizedAutomationIdeas() {
  return (appData.ideas || []).map((entry) => normalizeAutomationIdea(entry));
}

function normalizeAutomationIdea(entry) {
  const title = entry.title || getFirstLine(entry.text) || "Untitled Automation Idea";
  const text = String(entry.text || "");
  const description = entry.description || removeLabeledAutomationLines(text).replace(title, "").trim() || text;
  const status = normalizeAutomationStatus(entry.status || inferAutomationStatus(entry));
  const value = normalizeAutomationValue(entry.value || inferAutomationValue(entry));
  const difficulty = normalizeAutomationDifficulty(entry.difficulty || inferAutomationDifficulty(entry));
  const tool = entry.tool || entry.platform || inferAutomationTool(entry);
  const trigger = entry.trigger || extractLabeledLine(text, "trigger");
  const action = entry.action || extractLabeledLine(text, "action");

  return {
    ...entry,
    title,
    description,
    trigger,
    action,
    tool,
    relatedProject: entry.relatedProject || "",
    value,
    difficulty,
    status,
    notes: entry.notes || "",
    source: getAutomationSource(entry),
    searchText: [
      title,
      text,
      description,
      trigger,
      action,
      tool,
      entry.relatedProject,
      status,
      value,
      difficulty,
      ...(Array.isArray(entry.tags) ? entry.tags : [])
    ].join(" ").toLowerCase()
  };
}

function renderAutomationSectionHeader(sectionKey, collapseId) {
  const meta = getAutomationMeta(sectionKey);
  return `
    <div class="collapse-header automation-section-head">
      <div>
        <p class="eyebrow">${escapeHTML(meta.title)}</p>
        <h3>${escapeHTML(meta.title)}</h3>
        <p>${escapeHTML(meta.description)}</p>
      </div>
      <div class="automation-section-actions">
        <button class="widget-inline-btn" data-edit-automation-section="${escapeHTML(sectionKey)}" type="button">Edit</button>
        <button class="collapse-toggle" data-collapse-toggle="${escapeHTML(collapseId)}" type="button">Collapse</button>
      </div>
    </div>
  `;
}

function getAutomationMeta(sectionKey) {
  const defaults = getDefaultAutomationPanelMeta();
  return {
    ...defaults[sectionKey],
    ...(isPlainObject(automationPanelMeta[sectionKey]) ? automationPanelMeta[sectionKey] : {})
  };
}

function renderAutomationStatus() {
  const target = document.querySelector("#automationStatusPanel");
  if (!target) return;
  const ideas = getNormalizedAutomationIdeas();
  const readyCount = ideas.filter(isAutomationReadyForCodex).length;
  const highValueCount = ideas.filter((idea) => idea.value === "High").length;
  const projectCount = ideas.filter((idea) => String(idea.relatedProject || "").trim()).length;

  target.innerHTML = `
    ${renderAutomationSectionHeader("status", "automation:status")}
    <div class="automation-status-body">
      <div>
        <h2>Automation Ideas</h2>
        <p>Capture, evaluate, and turn automation ideas into workflows.</p>
      </div>
      <div class="automation-stat-grid">
        <button data-automation-filter="all" type="button"><strong>${ideas.length}</strong><span>Total Ideas</span></button>
        <button data-automation-filter="ready" type="button"><strong>${readyCount}</strong><span>Ready to Build</span></button>
        <button data-automation-filter="high" type="button"><strong>${highValueCount}</strong><span>High Value</span></button>
        <button data-automation-filter="project" type="button"><strong>${projectCount}</strong><span>Project Linked</span></button>
        <button data-scroll-automation-add="true" type="button"><strong>+</strong><span>Add Idea</span></button>
      </div>
    </div>
  `;
}

function renderAutomationReadyForCodex() {
  const target = document.querySelector("#automationReadyList");
  if (!target) return;
  const readyIdeas = getNormalizedAutomationIdeas().filter(isAutomationReadyForCodex).slice(0, 4);

  if (readyIdeas.length === 0) {
    target.innerHTML = `<div class="empty-state">No automation ideas are ready for Codex yet. Mark an idea as Ready to Build when it has a clear trigger, action, and goal.</div>`;
    return;
  }

  target.innerHTML = readyIdeas.map((idea) => renderAutomationReadyCard(idea)).join("");
}

function renderAutomationReadyCard(idea) {
  const expansionId = `ready:${idea.id}`;
  const isExpanded = isCardExpanded("automation", expansionId);
  const reason = getAutomationWhyItMatters(idea);
  const codexTask = getAutomationCodexTask(idea);
  const fullText = [reason, codexTask].filter(Boolean).join("\n\n");
  const shouldTruncate = isLongPreviewText(fullText, 190);
  const preview = isExpanded || !shouldTruncate ? fullText : makeLongPreview(fullText, 190);

  return `
    <article class="automation-ready-card">
      <div class="automation-chip-row">
        <span>${escapeHTML(idea.status)}</span>
        <span>${escapeHTML(idea.value)} Value</span>
        <span>${escapeHTML(idea.difficulty)}</span>
      </div>
      <strong>${escapeHTML(makeLongPreview(idea.title, 90))}</strong>
      <p>${escapeHTML(preview || "No Codex handoff context saved yet.")}</p>
      ${idea.relatedProject ? `<small>Project: ${escapeHTML(idea.relatedProject)}</small>` : ""}
      <div class="automation-actions">
        ${shouldTruncate ? `<button class="details-toggle" data-toggle-card-section="automation" data-toggle-card-id="${escapeHTML(expansionId)}" type="button">${isExpanded ? "Show less" : "Keep reading"}</button>` : ""}
        <button class="details-toggle" data-edit-section="ideas" data-edit-id="${escapeHTML(idea.id)}" type="button">Open / Edit</button>
      </div>
    </article>
  `;
}

function renderAutomationPipeline() {
  const target = document.querySelector("#automationPipelineBoard");
  if (!target) return;
  const ideas = getNormalizedAutomationIdeas();
  const statuses = getAutomationStatuses();

  target.innerHTML = statuses.map((status) => {
    const items = ideas.filter((idea) => idea.status === status).slice(0, 4);
    return `
      <section class="automation-pipeline-column">
        <div>
          <strong>${escapeHTML(status)}</strong>
          <span>${ideas.filter((idea) => idea.status === status).length}</span>
        </div>
        ${items.length ? items.map((idea) => `
          <button data-automation-filter="${escapeHTML(status === "Done / Archived" ? "done" : status === "Research Needed" ? "research" : status === "Ready to Build" ? "ready" : "all")}" type="button">
            ${escapeHTML(makeLongPreview(idea.title, 72))}
            <em>${escapeHTML(makeLongPreview(`${idea.value} value · ${idea.difficulty}${idea.tool ? ` · ${idea.tool}` : ""}`, 90))}</em>
          </button>
        `).join("") : `<p>No ideas here yet.</p>`}
      </section>
    `;
  }).join("");
}

function renderAutomationBlueprint() {
  const target = document.querySelector("#automationBlueprint");
  if (!target) return;
  const selectedIdea = getNormalizedAutomationIdeas().find(isAutomationReadyForCodex) || getNormalizedAutomationIdeas()[0];
  const steps = [
    ["Trigger", makeLongPreview(selectedIdea?.trigger || "What starts the workflow?", 120)],
    ["Logic", makeLongPreview(selectedIdea ? getAutomationLogic(selectedIdea) : "What rule or decision should happen?", 120)],
    ["Action", makeLongPreview(selectedIdea?.action || "What should the system do?", 120)],
    ["Result", makeLongPreview(selectedIdea ? getAutomationResult(selectedIdea) : "What improves when it works?", 120)]
  ];

  target.innerHTML = `
    <div class="automation-blueprint-context">
      <p class="eyebrow">${selectedIdea ? "Current Blueprint" : "Blueprint"}</p>
      <h3>${escapeHTML(makeLongPreview(selectedIdea?.title || "Structure the next automation idea", 90))}</h3>
      <p>${escapeHTML(selectedIdea ? makeLongPreview(selectedIdea.description || selectedIdea.text, 150) : "Use this shape before sending an idea to Codex or turning it into a workflow.")}</p>
    </div>
    <div class="automation-blueprint-steps">
      ${steps.map(([label, value]) => `
        <span>
          <strong>${escapeHTML(label)}</strong>
          <em>${escapeHTML(value)}</em>
        </span>
      `).join("")}
    </div>
  `;
}

function renderAutomationFilterBar() {
  const target = document.querySelector("#automationFilterBar");
  if (!target) return;
  const filters = [
    ["all", "All"],
    ["ready", "Ready to Build"],
    ["high", "High Value"],
    ["easy", "Easy Wins"],
    ["research", "Research Needed"],
    ["project", "Related to Project"],
    ["done", "Done"]
  ];

  target.innerHTML = filters.map(([value, label]) => `
    <button class="${automationFilter === value ? "active" : ""}" data-automation-filter="${value}" type="button">${label}</button>
  `).join("");
}

function renderAutomationIdeaCard(idea) {
  if (editingEntry && editingEntry.section === "ideas" && editingEntry.id === idea.id) {
    return renderAutomationEditCard(idea);
  }

  const isExpanded = isCardExpanded("ideas", idea.id);
  const body = [idea.description, idea.notes].filter(Boolean).join("\n\n") || idea.text || "";
  const shouldTruncate = isLongPreviewText(body, 220);
  const preview = isExpanded || !shouldTruncate ? body : makeLongPreview(body, 220);
  const tagDisplay = Array.isArray(idea.tags) && idea.tags.length
    ? `<div class="tag-list">${idea.tags.slice(0, 5).map((tag) => `<span class="tag-pill">${escapeHTML(tag)}</span>`).join("")}</div>`
    : "";

  return `
    <article class="automation-card ${idea.pinned ? "pinned" : ""}">
      <div class="automation-card-head">
        <div>
          <p class="eyebrow">${escapeHTML(idea.source)}</p>
          <h3>${escapeHTML(makeLongPreview(idea.title, 95))}</h3>
        </div>
        ${idea.pinned ? `<span class="pin-label">Pinned</span>` : ""}
      </div>
      <div class="automation-chip-row">
        <span>${escapeHTML(idea.status)}</span>
        <span>${escapeHTML(idea.source)}</span>
        <span>${escapeHTML(idea.value)} Value</span>
        <span>${escapeHTML(idea.difficulty)}</span>
        ${idea.tool ? `<span>${escapeHTML(idea.tool)}</span>` : ""}
        ${idea.relatedProject ? `<span>Project: ${escapeHTML(idea.relatedProject)}</span>` : ""}
      </div>
      <p class="automation-preview">${escapeHTML(preview || "No automation notes saved yet.")}</p>
      <div class="automation-mini-flow">
        <span><strong>Trigger</strong><em>${escapeHTML(makeLongPreview(idea.trigger || "Not set", 95))}</em></span>
        <span><strong>Action</strong><em>${escapeHTML(makeLongPreview(idea.action || "Not set", 95))}</em></span>
      </div>
      ${tagDisplay}
      <div class="entry-meta">Saved ${escapeHTML(idea.createdAt || "date unknown")}</div>
      <div class="automation-actions">
        ${shouldTruncate ? `<button class="details-toggle" data-toggle-card-section="ideas" data-toggle-card-id="${escapeHTML(idea.id)}" type="button">${isExpanded ? "Show less" : "Keep reading"}</button>` : ""}
        <button class="pin-btn" data-pin-section="ideas" data-pin-id="${escapeHTML(idea.id)}" type="button">${idea.pinned ? "Unpin" : "Pin"}</button>
        <button class="edit-btn" data-edit-section="ideas" data-edit-id="${escapeHTML(idea.id)}" type="button">Edit</button>
        ${renderConvertControl("ideas", idea.id)}
        <button class="delete-btn" data-delete-section="ideas" data-delete-id="${escapeHTML(idea.id)}" type="button">Delete</button>
      </div>
    </article>
  `;
}

function renderAutomationEditCard(idea) {
  return `
    <article class="automation-card automation-edit-card is-expanded" data-automation-card="${idea.id}">
      <div class="project-edit-grid">
        <label>
          Title
          <input name="editAutomationTitle" type="text" value="${escapeHTML(idea.title)}">
        </label>
        <label>
          Status
          <select name="editAutomationStatus">${renderProjectOptions(getAutomationStatuses(), idea.status)}</select>
        </label>
        <label>
          Value
          <select name="editAutomationValue">${renderProjectOptions(["Low", "Medium", "High"], idea.value)}</select>
        </label>
        <label>
          Difficulty
          <select name="editAutomationDifficulty">${renderProjectOptions(["Easy", "Medium", "Hard"], idea.difficulty)}</select>
        </label>
        <label>
          Tool / Platform
          <input name="editAutomationTool" type="text" value="${escapeHTML(idea.tool)}">
        </label>
        <label>
          Related Project
          <input name="editAutomationProject" type="text" value="${escapeHTML(idea.relatedProject)}">
        </label>
        <label>
          Trigger
          <input name="editAutomationTrigger" type="text" value="${escapeHTML(idea.trigger)}">
        </label>
        <label>
          Action
          <input name="editAutomationAction" type="text" value="${escapeHTML(idea.action)}">
        </label>
        <label class="full-width">
          Idea / Description
          <textarea name="editAutomationDescription" rows="4">${escapeHTML(idea.description)}</textarea>
        </label>
        <label class="full-width">
          Notes
          <textarea name="editAutomationNotes" rows="3">${escapeHTML(idea.notes)}</textarea>
        </label>
        <label class="full-width">
          Tags
          <input name="editAutomationTags" type="text" value="${escapeHTML(Array.isArray(idea.tags) ? idea.tags.join(", ") : "")}">
        </label>
      </div>
      <div class="entry-actions">
        <button class="save-edit-btn" data-save-automation-id="${escapeHTML(idea.id)}" type="button">Save Idea</button>
        <button class="cancel-edit-btn" data-cancel-edit="true" type="button">Cancel</button>
      </div>
    </article>
  `;
}

function getFilteredAutomationIdeas() {
  const searchTerm = searchInput.value.trim().toLowerCase();
  const selectedTag = tagFilter.value.toLowerCase();
  return getNormalizedAutomationIdeas()
    .filter((idea) => {
      const tags = Array.isArray(idea.tags) ? idea.tags : [];
      const matchesSearch = !searchTerm || idea.searchText.includes(searchTerm) || tags.some((tag) => tag.toLowerCase().includes(searchTerm));
      const matchesTag = !selectedTag || tags.some((tag) => tag.toLowerCase() === selectedTag);
      return matchesSearch && matchesTag && matchesAutomationFilter(idea, automationFilter);
    })
    .sort((first, second) => {
      const readyDelta = Number(isAutomationReadyForCodex(second)) - Number(isAutomationReadyForCodex(first));
      if (readyDelta !== 0) return readyDelta;
      return getComparableDateTime(second.createdAt) - getComparableDateTime(first.createdAt);
    });
}

function matchesAutomationFilter(idea, filter) {
  if (!filter || filter === "all") return true;
  if (filter === "ready") return ["Ready to Build", "Send to Codex"].includes(idea.status);
  if (filter === "high") return idea.value === "High";
  if (filter === "easy") return idea.value === "High" && ["Easy", "Medium"].includes(idea.difficulty);
  if (filter === "research") return idea.status === "Research Needed";
  if (filter === "project") return Boolean(String(idea.relatedProject || "").trim());
  if (filter === "done") return idea.status === "Done / Archived" || idea.done === true;
  return true;
}

function saveEditedAutomationIdea(ideaId, card) {
  const idea = appData.ideas.find((item) => item.id === ideaId);
  if (!idea || !card) return;

  const title = card.querySelector('[name="editAutomationTitle"]').value.trim();
  if (!title) return;

  idea.title = title;
  idea.description = card.querySelector('[name="editAutomationDescription"]').value.trim();
  idea.trigger = card.querySelector('[name="editAutomationTrigger"]').value.trim();
  idea.action = card.querySelector('[name="editAutomationAction"]').value.trim();
  idea.tool = card.querySelector('[name="editAutomationTool"]').value.trim();
  idea.relatedProject = card.querySelector('[name="editAutomationProject"]').value.trim();
  idea.value = card.querySelector('[name="editAutomationValue"]').value;
  idea.difficulty = card.querySelector('[name="editAutomationDifficulty"]').value;
  idea.status = card.querySelector('[name="editAutomationStatus"]').value;
  idea.notes = card.querySelector('[name="editAutomationNotes"]').value.trim();
  idea.tags = parseTags(card.querySelector('[name="editAutomationTags"]').value);
  idea.text = combineTitleAndDetails(idea.title, [
    idea.description,
    idea.trigger ? `Trigger: ${idea.trigger}` : "",
    idea.action ? `Action: ${idea.action}` : "",
    idea.notes
  ].filter(Boolean).join("\n\n"));
  idea.updatedAt = new Date().toLocaleString();

  editingEntry = null;
  saveData();
  renderAll();
}

function editAutomationSection(sectionKey) {
  const defaults = getDefaultAutomationPanelMeta();
  const currentMeta = getAutomationMeta(sectionKey);
  if (!defaults[sectionKey]) return;

  const title = prompt("Section title", currentMeta.title);
  if (title === null) return;
  const description = prompt("Section description", currentMeta.description);
  if (description === null) return;

  automationPanelMeta[sectionKey] = {
    title: title.trim() || defaults[sectionKey].title,
    description: description.trim() || defaults[sectionKey].description
  };
  saveAutomationPanelMeta();
  renderAutomationIdeas();
}

function getAutomationStatuses() {
  return ["Idea Inbox", "Research Needed", "Ready to Build", "Send to Codex", "Active / Testing", "Done / Archived"];
}

function normalizeAutomationStatus(value) {
  return getAutomationStatuses().includes(value) ? value : "Idea Inbox";
}

function normalizeAutomationValue(value) {
  return ["Low", "Medium", "High"].includes(value) ? value : "Medium";
}

function normalizeAutomationDifficulty(value) {
  return ["Easy", "Medium", "Hard"].includes(value) ? value : "Medium";
}

function inferAutomationStatus(entry) {
  if (entry.done) return "Done / Archived";
  if (itemMatchesWords(entry, ["send to codex", "codex task"])) return "Send to Codex";
  if (itemMatchesWords(entry, ["ready", "clear trigger", "build"])) return "Ready to Build";
  if (itemMatchesWords(entry, ["research", "learn", "compare"])) return "Research Needed";
  if (itemMatchesWords(entry, ["testing", "active"])) return "Active / Testing";
  return "Idea Inbox";
}

function inferAutomationValue(entry) {
  if (itemMatchesWords(entry, ["high value", "important", "save time", "revenue"])) return "High";
  if (itemMatchesWords(entry, ["low value", "minor"])) return "Low";
  return "Medium";
}

function inferAutomationDifficulty(entry) {
  if (itemMatchesWords(entry, ["easy", "quick", "simple"])) return "Easy";
  if (itemMatchesWords(entry, ["hard", "complex", "difficult"])) return "Hard";
  return "Medium";
}

function inferAutomationTool(entry) {
  const text = String(entry.text || "").toLowerCase();
  if (text.includes("codex")) return "Codex";
  if (text.includes("chatgpt")) return "ChatGPT";
  if (text.includes("n8n")) return "n8n";
  if (text.includes("zapier")) return "Zapier";
  if (text.includes("make.com") || text.includes("make ")) return "Make";
  if (text.includes("browser")) return "Browser";
  return "";
}

function getAutomationSource(entry) {
  if (entry.source) return entry.source;
  if (itemMatchesWords(entry, ["quick capture"])) return "Quick Capture";
  if (itemMatchesWords(entry, ["research", "github", "resource"])) return "Research";
  if (String(entry.relatedProject || "").trim()) return "Project";
  return "Manual";
}

function extractLabeledLine(text, label) {
  const pattern = new RegExp(`${label}:\\s*([^\\n]+)`, "i");
  const match = String(text || "").match(pattern);
  return match ? match[1].trim() : "";
}

function removeLabeledAutomationLines(text) {
  return String(text || "").replace(/^Trigger:\s.*$/gim, "").replace(/^Action:\s.*$/gim, "").trim();
}

function isAutomationReadyForCodex(idea) {
  return ["Ready to Build", "Send to Codex"].includes(idea.status)
    || (idea.value === "High" && ["Easy", "Medium"].includes(idea.difficulty));
}

function getAutomationWhyItMatters(idea) {
  return idea.description || idea.notes || idea.action || "This automation has enough value to review as a workflow or Codex task.";
}

function getAutomationCodexTask(idea) {
  const trigger = idea.trigger || "Define the trigger";
  const action = idea.action || "define the action";
  return `Codex task: Build or outline automation where "${trigger}" leads to "${action}".`;
}

function getAutomationLogic(idea) {
  if (idea.status === "Research Needed") return "Research the workflow and decide the best tool.";
  if (idea.difficulty === "Hard") return "Break into smaller implementation steps.";
  return "Check conditions, then run the action.";
}

function getAutomationResult(idea) {
  if (idea.value === "High") return "Save meaningful time or remove repeated work.";
  return idea.relatedProject ? `Support ${idea.relatedProject}.` : "Make the repeated workflow easier.";
}

function renderResources() {
  const list = document.querySelector("[data-resource-list]");
  const resources = getFilteredResources();

  ensureResearchFollowUpsPanel();
  renderResearchStatus();
  renderResearchFilterBar();
  renderPinnedResearch();
  renderResearchFollowUps();
  renderResearchTopics();

  if (!list) {
    return;
  }

  if (resources.length === 0) {
    list.innerHTML = `<div class="empty-state">No resources match the current filters. Add a resource, clear search, or choose All.</div>`;
    return;
  }

  list.innerHTML = getResearchGroups(resources).map((group) => `
    <section class="research-group">
      <div class="research-group-head">
        <div>
          <p class="eyebrow">${escapeHTML(group.eyebrow)}</p>
          <h3>${escapeHTML(group.title)}</h3>
        </div>
        <span>${group.items.length} saved</span>
      </div>
      <div class="research-card-grid">
        ${group.items.map((resource) => renderResearchCard(resource)).join("")}
      </div>
    </section>
  `).join("");
}

function renderResearchCard(resource, compact = false) {
  const resourceTags = Array.isArray(resource.tags) ? resource.tags : [];
  const tagDisplay = resourceTags.length > 0
    ? `<div class="tag-list">${resourceTags.slice(0, compact ? 3 : 5).map((tag) => `<span class="tag-pill">${escapeHTML(tag)}</span>`).join("")}</div>`
    : "";
  const pinnedLabel = resource.pinned ? `<span class="pin-label">Pinned</span>` : "";
  const pinButtonText = resource.pinned ? "Unpin" : "Pin";
  const safeUrl = normalizeUrl(resource.url);
  const isExpanded = isCardExpanded("links", resource.id);
  const notes = resource.description || resource.text || resource.url || "";
  const shouldTruncate = String(notes || "").replace(/\s+/g, " ").trim().length > 220;
  const preview = isExpanded || !shouldTruncate ? notes : makeLongPreview(notes, 220);
  const sourceType = getResearchSourceType(resource);
  const status = getResearchStatus(resource);

  if (editingResourceId === resource.id) {
    return renderResourceEditCard(resource);
  }

  return `
    <article class="research-card ${resource.pinned ? "pinned" : ""}">
      <div class="research-card-head">
        <div>
          <p class="eyebrow">${escapeHTML(sourceType)}</p>
          <h3>${escapeHTML(resource.title || getFirstLine(resource.description) || "Untitled Resource")}</h3>
        </div>
        ${pinnedLabel}
      </div>
      <div class="research-chip-row">
        <span>${escapeHTML(resource.category || "Other")}</span>
        <span>${escapeHTML(status)}</span>
        ${resource.relatedProject ? `<span>Project: ${escapeHTML(resource.relatedProject)}</span>` : ""}
      </div>
      <p class="research-preview">${escapeHTML(preview || "No notes yet.")}</p>
      ${tagDisplay}
      <div class="entry-meta">Saved ${escapeHTML(resource.createdAt || "date unknown")}</div>
      <div class="research-actions">
        ${safeUrl ? `<a class="v2-link" href="${escapeHTML(safeUrl)}" target="_blank" rel="noopener noreferrer">Open Link</a>` : ""}
        ${shouldTruncate ? `<button class="details-toggle" data-toggle-card-section="links" data-toggle-card-id="${escapeHTML(resource.id)}" type="button">${isExpanded ? "Show less" : "Keep reading"}</button>` : ""}
        <button class="pin-btn" data-pin-section="links" data-pin-id="${escapeHTML(resource.id)}" type="button">${pinButtonText}</button>
        <button class="edit-btn" data-edit-resource-id="${escapeHTML(resource.id)}" type="button">Edit</button>
        <button class="delete-btn" data-delete-section="links" data-delete-id="${escapeHTML(resource.id)}" type="button">Delete</button>
      </div>
    </article>
  `;
}

function renderResourceEditCard(resource) {
  const resourceTags = Array.isArray(resource.tags) ? resource.tags : [];
  return `
    <article class="research-card research-edit-card ${resource.pinned ? "pinned" : ""}" data-resource-card="${resource.id}">
      <div class="project-edit-grid">
        <label>
          Title
          <input name="editResourceTitle" type="text" value="${escapeHTML(resource.title)}">
        </label>
        <label>
          URL
          <input name="editResourceUrl" type="url" value="${escapeHTML(resource.url)}">
        </label>
        <label>
          Category
          <select name="editResourceCategory">
            ${renderProjectOptions(["AI Tool", "Coding", "Website / Blogging", "Content Creation", "Business", "Tech Help", "Learning Resource", "Reference", "Other"], resource.category)}
          </select>
        </label>
        <label>
          Related Project
          <input name="editResourceProject" type="text" value="${escapeHTML(resource.relatedProject)}">
        </label>
        <label class="full-width">
          Description / Notes
          <textarea name="editResourceDescription" rows="4">${escapeHTML(resource.description)}</textarea>
        </label>
        <label class="full-width">
          Tags
          <input name="editResourceTags" type="text" value="${escapeHTML(resourceTags.join(", "))}">
        </label>
      </div>
      <div class="entry-meta">Added ${escapeHTML(resource.createdAt || "date unknown")}</div>
      <div class="entry-actions">
        <button class="save-edit-btn" data-save-resource-id="${escapeHTML(resource.id)}">Save Resource</button>
        <button class="cancel-edit-btn" data-cancel-resource-edit="true">Cancel</button>
      </div>
    </article>
  `;
}

function renderResearchSectionHeader(sectionKey, collapseId) {
  const meta = getResearchMeta(sectionKey);
  return `
    <div class="collapse-header research-section-head">
      <div>
        <p class="eyebrow">${escapeHTML(meta.title)}</p>
        <h3>${escapeHTML(meta.title)}</h3>
        <p>${escapeHTML(meta.description)}</p>
      </div>
      <div class="research-section-actions">
        <button class="widget-inline-btn" data-edit-research-section="${escapeHTML(sectionKey)}" type="button">Edit</button>
        <button class="collapse-toggle" data-collapse-toggle="${escapeHTML(collapseId)}" type="button">Collapse</button>
      </div>
    </div>
  `;
}

function getResearchMeta(sectionKey) {
  const defaults = getDefaultResearchPanelMeta();
  return {
    ...defaults[sectionKey],
    ...(isPlainObject(researchPanelMeta[sectionKey]) ? researchPanelMeta[sectionKey] : {})
  };
}

function renderResearchStatus() {
  const target = document.querySelector("#researchStatusPanel");
  if (!target) return;
  const resources = Array.isArray(appData.links) ? appData.links : [];
  const recentCount = resources.filter((resource) => isRecentResearchResource(resource)).length;
  const pinnedCount = resources.filter((resource) => resource.pinned).length;
  const projectCount = resources.filter((resource) => String(resource.relatedProject || "").trim()).length;

  target.innerHTML = `
    ${renderResearchSectionHeader("status", "research:status")}
    <div class="research-status-body">
      <div>
        <h2>GitHub Research Tracker</h2>
        <p>Track useful projects, tools, repos, and research discoveries.</p>
      </div>
      <div class="research-stat-grid">
        <button data-resource-filter="all" type="button"><strong>${resources.length}</strong><span>Total Resources</span></button>
        <button data-resource-filter="all" type="button"><strong>${recentCount}</strong><span>Recent</span></button>
        <button data-resource-filter="favorites" type="button"><strong>${pinnedCount}</strong><span>Pinned</span></button>
        <button data-resource-filter="project" type="button"><strong>${projectCount}</strong><span>Project Links</span></button>
        <button data-scroll-research-add="true" type="button"><strong>+</strong><span>Add Resource</span></button>
      </div>
    </div>
  `;
}

function renderResearchFilterBar() {
  const target = document.querySelector("#researchFilterBar");
  if (!target) return;
  const filters = [
    ["all", "All"],
    ["github", "GitHub"],
    ["tools", "Tools"],
    ["learning", "Learning"],
    ["build", "Build Later"],
    ["project", "Related to Project"],
    ["favorites", "Favorites"]
  ];

  target.innerHTML = filters.map(([value, label]) => `
    <button class="${resourceFilter === value ? "active" : ""}" data-resource-filter="${value}" type="button">${label}</button>
  `).join("");
}

function renderPinnedResearch() {
  const target = document.querySelector("#researchPinnedList");
  if (!target) return;
  const resources = getPinnedOrImportantResearchItems();

  if (resources.length === 0) {
    target.innerHTML = `<div class="empty-state">Pin a resource or save research to make the most important items easy to revisit.</div>`;
    return;
  }

  target.innerHTML = resources.map((resource) => renderResearchCard(resource, true)).join("");
}

function renderResearchFollowUps() {
  ensureResearchFollowUpsPanel();
  const target = document.querySelector("#researchFollowupsList");
  if (!target) return;
  const items = getResearchFollowUpItems();

  if (items.length === 0) {
    target.innerHTML = `<div class="empty-state">Research follow-ups will appear here when resources are marked for review, implementation, learning, or tied to a project.</div>`;
    return;
  }

  target.innerHTML = items.map((item) => renderResearchFollowUpCard(item)).join("");
}

function ensureResearchFollowUpsPanel() {
  const existingPanel = document.querySelector("#researchFollowupsPanel");
  const statusPanel = document.querySelector("#researchStatusPanel");

  if (existingPanel && statusPanel && existingPanel.previousElementSibling !== statusPanel) {
    statusPanel.insertAdjacentElement("afterend", existingPanel);
    return;
  }

  if (existingPanel || !statusPanel) {
    return;
  }

  statusPanel.insertAdjacentHTML("afterend", `
    <section class="research-panel research-followups-panel collapsible-section" data-collapse-id="research:followups" id="researchFollowupsPanel">
      ${renderResearchSectionHeader("followups", "research:followups")}
      <div class="research-followup-grid" id="researchFollowupsList"></div>
    </section>
  `);
}

function renderResearchFollowUpCard(item) {
  const resource = item.resource || {};
  const safeUrl = normalizeUrl(resource.url);
  const isExpanded = isCardExpanded("researchFollowup", item.id);
  const shouldTruncate = isLongPreviewText(item.detail, 190);
  const preview = isExpanded || !shouldTruncate ? item.detail : makeLongPreview(item.detail, 190);

  return `
    <article class="research-followup-card">
      <div class="research-chip-row">
        <span>${escapeHTML(item.reason)}</span>
        <span>${escapeHTML(item.sourceType)}</span>
        ${resource.relatedProject ? `<span>Project: ${escapeHTML(resource.relatedProject)}</span>` : ""}
      </div>
      <strong>${escapeHTML(makeLongPreview(item.title, 90))}</strong>
      <p>${escapeHTML(preview || "Review this resource and decide where it belongs.")}</p>
      <div class="research-actions">
        ${safeUrl ? `<a class="v2-link" href="${escapeHTML(safeUrl)}" target="_blank" rel="noopener noreferrer">Open Link</a>` : ""}
        ${shouldTruncate ? `<button class="details-toggle" data-toggle-card-section="researchFollowup" data-toggle-card-id="${escapeHTML(item.id)}" type="button">${isExpanded ? "Show less" : "Keep reading"}</button>` : ""}
        <button class="edit-btn" data-edit-resource-id="${escapeHTML(item.id)}" type="button">Edit</button>
        <button class="delete-btn" data-delete-section="links" data-delete-id="${escapeHTML(item.id)}" type="button">Delete</button>
      </div>
    </article>
  `;
}

function renderResearchTopics() {
  const target = document.querySelector("#researchTopicsList");
  if (!target) return;
  const topics = getResearchTopicSummary();

  if (topics.length === 0) {
    target.innerHTML = `<div class="empty-state">Add tags or categories to resources to build a useful research topic map.</div>`;
    return;
  }

  target.innerHTML = topics.map((topic) => `
    <span>
      <strong>${escapeHTML(topic.label)}</strong>
      <em>${topic.count} item${topic.count === 1 ? "" : "s"}</em>
    </span>
  `).join("");
}

function getPinnedOrImportantResearchItems() {
  const resources = Array.isArray(appData.links) ? appData.links : [];
  const pinned = resources.filter((resource) => resource.pinned);
  if (pinned.length) return sortResourcesNewestFirst(pinned).slice(0, 4);
  return sortResourcesNewestFirst(resources).slice(0, 2);
}

function getResearchGroups(resources) {
  const groupDefinitions = [
    {
      id: "automation",
      eyebrow: "Tools",
      title: "AI Tools / Automation",
      match: (resource) => resourceMatchesWords(resource, ["ai", "automation", "tool", "agent", "workflow"])
    },
    {
      id: "github",
      eyebrow: "Open Source",
      title: "GitHub Repos / Open Source",
      match: (resource) => getResearchSourceType(resource) === "GitHub" || resourceMatchesWords(resource, ["github", "repo", "open source"])
    },
    {
      id: "learning",
      eyebrow: "Study",
      title: "Learning Resources",
      match: (resource) => resourceMatchesWords(resource, ["learning", "course", "guide", "tutorial", "docs", "reference"])
    },
    {
      id: "build",
      eyebrow: "Build",
      title: "App Ideas / Build Inspiration",
      match: (resource) => resourceMatchesWords(resource, ["app", "build", "codex", "project", "implement", "later", "inspiration"])
    },
    {
      id: "content",
      eyebrow: "Create",
      title: "Content / Business Ideas",
      match: (resource) => resourceMatchesWords(resource, ["content", "business", "money", "offer", "website", "blogging"])
    }
  ];
  const usedIds = new Set();
  const groups = groupDefinitions.map((group) => {
    const items = resources.filter((resource) => !usedIds.has(resource.id) && group.match(resource));
    items.forEach((resource) => usedIds.add(resource.id));
    return { ...group, items };
  }).filter((group) => group.items.length > 0);
  const otherItems = resources.filter((resource) => !usedIds.has(resource.id));

  if (otherItems.length > 0 || groups.length === 0) {
    groups.push({
      id: "other",
      eyebrow: "Saved",
      title: "Saved Links / Other Resources",
      items: otherItems
    });
  }

  return groups;
}

function getResearchSourceType(resource) {
  const text = getResourceSearchText(resource);
  const category = String(resource.category || "").toLowerCase();
  const url = String(resource.url || "").toLowerCase();

  if (url.includes("github.com") || text.includes("github") || text.includes("repo")) return "GitHub";
  if (category.includes("ai") || text.includes("ai tool") || text.includes("agent")) return "AI Tool";
  if (category.includes("coding") || category.includes("tech") || text.includes("tool")) return "Tool";
  if (text.includes("youtube") || text.includes("video")) return "Video";
  if (category.includes("learning") || text.includes("course") || text.includes("tutorial") || text.includes("guide")) return "Learning";
  if (url && !url.includes("github.com")) return "Website";
  if (text.includes("article") || text.includes("blog")) return "Article";
  return "Resource";
}

function getResearchStatus(resource) {
  if (resource.status) return resource.status;
  const text = getResourceSearchText(resource);
  if (text.includes("done") || text.includes("finished")) return "Done";
  if (text.includes("learning") || text.includes("study")) return "Learning";
  if (text.includes("implement") || text.includes("build later") || text.includes("later")) return "Implement Later";
  if (text.includes("useful") || resource.pinned) return "Useful";
  return "To Review";
}

function getResearchFollowUpItems() {
  return sortResourcesNewestFirst(appData.links || [])
    .filter((resource) => {
      const status = getResearchStatus(resource);
      return ["Implement Later", "To Review", "Learning", "Useful"].includes(status)
        || String(resource.relatedProject || "").trim()
        || resourceMatchesWords(resource, ["automation", "app idea", "codex", "ai tool", "project", "learning", "business", "content", "research needed"])
        || !String(resource.description || "").trim()
        || !String(resource.category || "").trim()
        || !String(resource.status || "").trim();
    })
    .slice(0, 6)
    .map((resource) => {
      const status = getResearchStatus(resource);
      const missingContext = !String(resource.description || "").trim() || !String(resource.category || "").trim();
      const sourceType = getResearchSourceType(resource);
      const reason = getResearchFollowUpReason(resource, status, missingContext);
      return {
        id: resource.id,
        title: resource.title || getFirstLine(resource.description) || "Untitled Resource",
        reason,
        sourceType,
        resource,
        detail: resource.relatedProject
          ? `Connected to ${resource.relatedProject}. Review whether it should become a task, library note, or project resource.`
          : resource.description || resource.url || "Review this resource and decide where it belongs."
      };
    });
}

function getResearchFollowUpReason(resource, status, missingContext) {
  if (missingContext) return "Needs review";
  if (String(resource.relatedProject || "").trim()) return "Project-linked";
  if (status === "Implement Later") return "Implement later";
  if (status === "Learning") return "Learning";
  if (status === "Useful") return "Useful";
  if (resourceMatchesWords(resource, ["automation", "app idea", "codex", "ai tool"])) return "Build signal";
  return "To Review";
}

function getResearchTopicSummary() {
  const counts = {};
  (appData.links || []).forEach((resource) => {
    [resource.category, getResearchSourceType(resource), ...(Array.isArray(resource.tags) ? resource.tags : [])]
      .filter(Boolean)
      .forEach((topic) => {
        const label = String(topic).trim();
        if (!label) return;
        counts[label] = (counts[label] || 0) + 1;
      });
  });

  return Object.entries(counts)
    .sort((first, second) => second[1] - first[1])
    .slice(0, 16)
    .map(([label, count]) => ({ label, count }));
}

function sortResourcesNewestFirst(resources) {
  return [...resources].sort((first, second) => getComparableDateTime(second.createdAt) - getComparableDateTime(first.createdAt));
}

function getResourceSearchText(resource) {
  return [
    resource.title,
    resource.url,
    resource.category,
    resource.description,
    resource.relatedProject,
    ...(Array.isArray(resource.tags) ? resource.tags : [])
  ].join(" ").toLowerCase();
}

function resourceMatchesWords(resource, words) {
  const text = getResourceSearchText(resource);
  return words.some((word) => text.includes(word));
}

function isRecentResearchResource(resource) {
  const date = new Date(resource.createdAt || "");
  if (Number.isNaN(date.getTime())) return false;
  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
  return date >= sevenDaysAgo;
}

function editResearchSection(sectionKey) {
  const defaults = getDefaultResearchPanelMeta();
  const currentMeta = getResearchMeta(sectionKey);

  if (!defaults[sectionKey]) return;

  const title = prompt("Section title", currentMeta.title);
  if (title === null) return;
  const description = prompt("Section description", currentMeta.description);
  if (description === null) return;

  researchPanelMeta[sectionKey] = {
    title: title.trim() || defaults[sectionKey].title,
    description: description.trim() || defaults[sectionKey].description
  };
  saveResearchPanelMeta();
  renderResources();
}

function renderRecentContentSummary() {
  if (!recentContentStudio) {
    return;
  }

  if (appData.content.length === 0) {
    recentContentStudio.classList.add("hidden");
    recentContentStudio.innerHTML = "";
    return;
  }

  const latestContent = appData.content[0];

  recentContentStudio.classList.remove("hidden");
  recentContentStudio.innerHTML = `
    <div>
      <p class="eyebrow">Latest content idea</p>
      <h3>${escapeHTML(latestContent.title || latestContent.text || "Untitled Content Idea")}</h3>
    </div>
    <div class="project-detail-grid">
      <div class="project-detail">
        <span>Type / Status</span>
        <p>${escapeHTML(latestContent.contentType || "Content Idea")} · ${escapeHTML(latestContent.status || "Idea")}</p>
      </div>
      <div class="project-detail">
        <span>Platform</span>
        <p>${escapeHTML(latestContent.platform || "No platform set.")}</p>
      </div>
      <div class="project-detail full-width">
        <span>Hook</span>
        <p>${escapeHTML(latestContent.hook || "No hook yet.")}</p>
      </div>
    </div>
  `;
}

function renderRecentMoneySummary() {
  if (!recentMoneyLab) {
    return;
  }

  if (appData.money.length === 0) {
    recentMoneyLab.classList.add("hidden");
    recentMoneyLab.innerHTML = "";
    return;
  }

  const latestMoneyIdea = appData.money[0];

  recentMoneyLab.classList.remove("hidden");
  recentMoneyLab.innerHTML = `
    <div>
      <p class="eyebrow">Latest money lab idea</p>
      <h3>${escapeHTML(latestMoneyIdea.title || latestMoneyIdea.text || "Untitled Money Idea")}</h3>
    </div>
    <div class="project-detail-grid">
      <div class="project-detail">
        <span>Type / Status</span>
        <p>${escapeHTML(latestMoneyIdea.type || "Other")} · ${escapeHTML(latestMoneyIdea.status || "Idea")}</p>
      </div>
      <div class="project-detail">
        <span>Potential</span>
        <p>${escapeHTML(latestMoneyIdea.potential || "Medium")}</p>
      </div>
      <div class="project-detail full-width">
        <span>First Step</span>
        <p>${escapeHTML(latestMoneyIdea.firstStep || "No first step yet.")}</p>
      </div>
    </div>
  `;
}

function renderRecentExperimentSummary() {
  if (!recentExperiment) {
    return;
  }

  if (appData.experiments.length === 0) {
    recentExperiment.classList.add("hidden");
    recentExperiment.innerHTML = "";
    return;
  }

  const latestExperiment = [...appData.experiments].sort((firstExperiment, secondExperiment) => {
    return (secondExperiment.date || "").localeCompare(firstExperiment.date || "");
  })[0];

  recentExperiment.classList.remove("hidden");
  recentExperiment.innerHTML = `
    <div>
      <p class="eyebrow">Latest Codex experiment</p>
      <h3>${escapeHTML(latestExperiment.name || latestExperiment.text || "Untitled Experiment")}</h3>
    </div>
    <div class="project-detail-grid">
      <div class="project-detail">
        <span>Tool / Date</span>
        <p>${escapeHTML(latestExperiment.toolUsed || "ChatGPT + Codex")} · ${escapeHTML(formatDateForDisplay(latestExperiment.date))}</p>
      </div>
      <div class="project-detail">
        <span>Related Project</span>
        <p>${escapeHTML(latestExperiment.relatedProject || "No related project.")}</p>
      </div>
      <div class="project-detail full-width">
        <span>Lesson Learned</span>
        <p>${escapeHTML(latestExperiment.lesson || "No lesson recorded.")}</p>
      </div>
    </div>
  `;
}

function renderRecentPipelineSummary() {
  if (!recentWebsitePipeline) {
    return;
  }

  if (appData.websitePipeline.length === 0) {
    recentWebsitePipeline.classList.add("hidden");
    recentWebsitePipeline.innerHTML = "";
    return;
  }

  const latestItem = appData.websitePipeline[0];

  recentWebsitePipeline.classList.remove("hidden");
  recentWebsitePipeline.innerHTML = `
    <div>
      <p class="eyebrow">Latest website pipeline item</p>
      <h3>${escapeHTML(latestItem.title || "Untitled Pipeline Item")}</h3>
    </div>
    <div class="project-detail-grid">
      <div class="project-detail">
        <span>Source / Format</span>
        <p>${escapeHTML(latestItem.sourceType || "Other")} · ${escapeHTML(latestItem.contentFormat || "Website Post")}</p>
      </div>
      <div class="project-detail">
        <span>Status</span>
        <p>${escapeHTML(latestItem.status || "Idea")}</p>
      </div>
      <div class="project-detail full-width">
        <span>Main Idea</span>
        <p>${escapeHTML(latestItem.mainIdea || "No main idea yet.")}</p>
      </div>
    </div>
  `;
}

function renderRecentResourceSummary() {
  if (!recentResource) {
    return;
  }

  if (appData.links.length === 0) {
    recentResource.classList.add("hidden");
    recentResource.innerHTML = "";
    return;
  }

  const latestResource = appData.links[0];
  const safeUrl = normalizeUrl(latestResource.url);

  recentResource.classList.remove("hidden");
  recentResource.innerHTML = `
    <div>
      <p class="eyebrow">Latest resource</p>
      <h3>${escapeHTML(latestResource.title || latestResource.text || "Untitled Resource")}</h3>
    </div>
    <div class="project-detail-grid">
      <div class="project-detail">
        <span>Category</span>
        <p>${escapeHTML(latestResource.category || "Other")}</p>
      </div>
      <div class="project-detail">
        <span>Related Project</span>
        <p>${escapeHTML(latestResource.relatedProject || "No related project.")}</p>
      </div>
      <div class="project-detail full-width">
        <span>URL</span>
        <p>${safeUrl ? `<a href="${escapeHTML(safeUrl)}" target="_blank" rel="noopener noreferrer">${escapeHTML(latestResource.url)}</a>` : "No URL added."}</p>
      </div>
    </div>
  `;
}

function renderTodayAtGlance() {
  const panel = document.querySelector("#todayAtGlance");
  const mission = appData.currentMission;
  const latestLog = getLatestDailyLog();
  const todayScheduleItems = getTodayScheduleItems();
  const moneySummary = getMoneyTrackerDashboardSummary();

  panel.innerHTML = `
    <div>
      <p class="eyebrow">Command overview</p>
      <h3>Today at a Glance</h3>
    </div>
    <div class="overview-list">
      <div class="overview-item">
        <strong>Current Active Project</strong>
        <p>${escapeHTML(mission.activeProject || "No current active project saved yet.")}</p>
      </div>
      <div class="overview-item">
        <strong>Last Active Step</strong>
        <p>${escapeHTML(mission.lastActiveStep || "No last step saved yet.")}</p>
      </div>
      <div class="overview-item">
        <strong>Next Recommended Action</strong>
        <p>${escapeHTML(mission.nextRecommendedAction || "No next action saved yet.")}</p>
      </div>
      <div class="overview-item">
        <strong>Important Reminder</strong>
        <p>${escapeHTML(mission.reminders || "No mission reminders saved yet.")}</p>
      </div>
      <div class="overview-item">
        <strong>Latest Daily Learning</strong>
        <p>${latestLog ? escapeHTML(formatDateForDisplay(latestLog.date)) : "No entries yet."}</p>
      </div>
      <div class="overview-item">
        <strong>Today's Schedule</strong>
        <p>${todayScheduleItems.length ? escapeHTML(todayScheduleItems.slice(0, 3).map(formatScheduleSummary).join(" · ")) : "No schedule items today."}</p>
      </div>
      <div class="overview-item">
        <strong>Money Tracker</strong>
        <p>${escapeHTML(moneySummary)}</p>
      </div>
    </div>
  `;
}

function getMoneyTrackerDashboardSummary() {
  const metrics = getMoneyMonthMetrics(getLocalMonthValue());
  const dueSoon = getBillsDueSoon().length;
  const breakdown = Object.entries(groupMoneyByCategory(getMoneyMonthEntries(getLocalMonthValue()).filter((entry) => entry.type === "expense"))).sort((first, second) => second[1] - first[1]);
  const topCategory = breakdown[0] ? `${breakdown[0][0]} ${formatMoney(breakdown[0][1])}` : "No spending yet";

  return `Net ${formatSignedMoney(metrics.net)} · Bills due soon ${dueSoon} · Top category ${topCategory}`;
}

function getTodayScheduleItems() {
  const today = getLocalDateValue();
  return scheduleItems
    .filter((item) => item.date === today && !item.done)
    .sort(sortScheduleItems);
}

function formatScheduleSummary(item) {
  return `${item.startTime || "Anytime"} ${item.title}`;
}

function renderDailyCommandBriefing() {
  const panel = document.querySelector("#dailyCommandBriefing");

  if (!panel) {
    return;
  }

  const briefing = getDailyCommandBriefing();

  panel.innerHTML = `
    <div>
      <p class="eyebrow">Mission control</p>
      <h3>Daily Command Briefing</h3>
    </div>
    <div class="briefing-grid">
      <div class="briefing-block full-width">
        <h4>Active Project or Current Mission</h4>
        <strong>${escapeHTML(briefing.activeMission.title)}</strong>
        <p>${escapeHTML(briefing.activeMission.preview)}</p>
      </div>
      <div class="briefing-block">
        <h4>Paused Projects / Come Back Later</h4>
        ${renderBriefingList(briefing.pausedItems, "No paused projects or later actions yet. Mark a project as Later when you want it saved for future you.")}
      </div>
      <div class="briefing-block">
        <h4>Recent Lessons or Notes</h4>
        ${renderBriefingList(briefing.recentLessons, "No recent lessons yet. Add a Daily Note, Daily Log, Library item, or Prompt Library entry when you learn something useful.")}
      </div>
      <div class="briefing-block">
        <h4>Recommended Focus</h4>
        <strong>${escapeHTML(briefing.recommendedFocus.title)}</strong>
        <p>${escapeHTML(briefing.recommendedFocus.preview)}</p>
      </div>
      <div class="briefing-block">
        <h4>Automation Idea</h4>
        <strong>${escapeHTML(briefing.contentIdea.title)}</strong>
        <p>${escapeHTML(briefing.contentIdea.preview)}</p>
      </div>
    </div>
  `;
}

function getDailyCommandBriefing() {
  const activeMission = getBriefingActiveMission();
  const pausedItems = getBriefingPausedItems().slice(0, 3);
  const recentLessons = getBriefingRecentLessons().slice(0, 3);
  const recommendedFocus = getBriefingRecommendedFocus(activeMission, pausedItems);
  const contentIdea = getBriefingContentIdea();

  return {
    activeMission: activeMission,
    pausedItems: pausedItems,
    recentLessons: recentLessons,
    recommendedFocus: recommendedFocus,
    contentIdea: contentIdea
  };
}

function getBriefingActiveMission() {
  const mission = appData.currentMission;

  if (mission.activeProject || mission.nextRecommendedAction || mission.lastActiveStep) {
    return createBriefingItem(
      "Current Mission",
      mission.activeProject || "Current Mission",
      mission.nextRecommendedAction || mission.lastActiveStep || mission.reminders || "Mission saved without next-step details yet.",
      "dashboard",
      new Date().toLocaleString()
    );
  }

  const activeProject = appData.projects
    .filter((project) => project.status === "Active")
    .sort(sortNewestSavedItem)[0];

  if (activeProject) {
    return createBriefingItem(
      "Projects",
      activeProject.name,
      activeProject.nextAction || activeProject.description || "No next action set yet.",
      "projects",
      activeProject.createdAt
    );
  }

  return createBriefingItem(
    "Current Mission",
    "No active mission saved yet.",
    "Save a Current Mission or mark a project Active to make this briefing useful.",
    "dashboard",
    ""
  );
}

function getBriefingPausedItems() {
  return [
    ...appData.projects
      .filter((project) => ["Waiting", "Later"].includes(project.status))
      .map((project) => createBriefingItem("Projects", project.name, project.nextAction || project.description || project.notes, "projects", project.createdAt)),
    ...appData.actions
      .filter((task) => !task.done && String(task.notes || task.title || "").toLowerCase().includes("come back later"))
      .map((task) => createBriefingItem("Next Actions", task.title, task.notes || task.relatedProject, "actions", task.createdAt))
  ].sort(sortNewestBriefingItem);
}

function getBriefingRecentLessons() {
  return [
    ...appData.dailyNotes.map((note) => createBriefingItem("Daily Note", note.title || "Daily Note", note.body, "dashboard", note.createdAt)),
    ...appData.dailyLogs.map((log) => createBriefingItem("Daily Log", formatDateForDisplay(log.date), log.learned || log.remember || log.nextSteps || log.focus, "dailyLog", log.createdAt || log.date)),
    ...appData.notes.map((entry) => createBriefingItem("Library Note", getFirstLine(entry.text), entry.text, "archiveLibrary", entry.createdAt)),
    ...appData.library
      .filter((entry) => {
        const text = String(entry.text || "").toLowerCase();
        const tags = Array.isArray(entry.tags) ? entry.tags.map((tag) => tag.toLowerCase()) : [];
        return text.includes("lesson") || tags.includes("lesson");
      })
      .map((entry) => createBriefingItem("AI Library", getFirstLine(entry.text), entry.text, "library", entry.createdAt)),
  ].sort(sortNewestBriefingItem);
}

function getBriefingRecommendedFocus(activeMission, pausedItems) {
  const mission = appData.currentMission;

  if (mission.nextRecommendedAction) {
    return createBriefingItem("Recommended Focus", "Continue the Current Mission", mission.nextRecommendedAction, "dashboard", new Date().toLocaleString());
  }

  const missionProject = appData.projects.find((project) => {
    return project.name.toLowerCase() === String(mission.activeProject || "").toLowerCase();
  });

  if (missionProject && missionProject.nextAction) {
    return createBriefingItem("Recommended Focus", missionProject.name, missionProject.nextAction, "projects", missionProject.createdAt);
  }

  const nextTask = appData.actions
    .filter((task) => !task.done)
    .sort((firstTask, secondTask) => comparePriority(firstTask.priority, secondTask.priority) || compareDates(secondTask.createdAt, firstTask.createdAt))[0];

  if (nextTask) {
    return createBriefingItem("Recommended Focus", nextTask.title, nextTask.notes || nextTask.relatedProject || "This is your highest-priority open next action.", "actions", nextTask.createdAt);
  }

  if (activeMission.title !== "No active mission saved yet.") {
    return createBriefingItem("Recommended Focus", activeMission.title, activeMission.preview, activeMission.sectionKey, activeMission.createdAt);
  }

  if (pausedItems.length > 0) {
    return createBriefingItem("Recommended Focus", pausedItems[0].title, `Pick this back up: ${pausedItems[0].preview}`, pausedItems[0].sectionKey, pausedItems[0].createdAt);
  }

  return createBriefingItem(
    "Recommended Focus",
    "Set one clear focus for today.",
    "Save a Current Mission or add a Next Action so the app can recommend a concrete next step.",
    "dashboard",
    ""
  );
}

function getBriefingContentIdea() {
  const automationIdea = [...appData.ideas]
    .filter((item) => item.status !== "Archived")
    .sort(sortNewestSavedItem)[0];

  if (automationIdea) {
    return createBriefingItem("Automation Ideas", getFirstLine(automationIdea.text || automationIdea.title), automationIdea.text || automationIdea.notes || automationIdea.description, "ideas", automationIdea.createdAt);
  }

  return createBriefingItem(
    "Automation Ideas",
    "No automation idea saved yet.",
    "Add one in Automation Ideas when a repeated workflow, project helper, or service idea is worth revisiting.",
    "ideas",
    ""
  );
}

function createBriefingItem(section, title, preview, sectionKey, createdAt) {
  return {
    section: section,
    title: title || "Untitled",
    preview: makeSnippet(preview || "No details yet."),
    sectionKey: sectionKey,
    createdAt: createdAt || ""
  };
}

function renderBriefingList(items, emptyText) {
  if (items.length === 0) {
    return `<p>${escapeHTML(emptyText)}</p>`;
  }

  return `
    <ul class="briefing-list">
      ${items.map((item) => `
        <li>
          <span class="overview-meta">${escapeHTML(item.section)}</span>
          <strong>${escapeHTML(item.title)}</strong>
          <span>${escapeHTML(item.preview)}</span>
        </li>
      `).join("")}
    </ul>
  `;
}

function sortNewestBriefingItem(firstItem, secondItem) {
  return compareDates(secondItem.createdAt, firstItem.createdAt);
}

function sortNewestSavedItem(firstItem, secondItem) {
  return compareDates(secondItem.createdAt, firstItem.createdAt);
}

function renderPriorityTasksPanel() {
  const panel = document.querySelector("#priorityTasksPanel");
  const highPriorityTasks = appData.actions
    .filter((task) => !task.done && task.priority === "High")
    .slice(0, 3);
  const dueSoonTasks = getDueSoonTasks(3);

  panel.innerHTML = `
    <div>
      <p class="eyebrow">Focus list</p>
      <h3>Open High-Priority Tasks</h3>
    </div>
    <div class="overview-list">
      <div class="overview-item">
        ${renderOverviewTaskList(highPriorityTasks)}
      </div>
      <div class="overview-item">
        <strong>Due Soon</strong>
        ${renderOverviewTaskList(dueSoonTasks)}
      </div>
    </div>
    <div class="entry-actions">
      <button class="secondary-btn" data-go-section="actions" type="button">Go to Next Actions</button>
    </div>
  `;
}

function renderProjectMomentum() {
  const panel = document.querySelector("#projectMomentum");
  const missionProjectName = appData.currentMission.activeProject;
  const missionProject = appData.projects.find((project) => {
    return project.name.toLowerCase() === String(missionProjectName).toLowerCase();
  });
  const activeProjects = appData.projects
    .filter((project) => project.status === "Active")
    .slice(0, 3);

  panel.innerHTML = `
    <div>
      <p class="eyebrow">Active work</p>
      <h3>Project Momentum</h3>
    </div>
    <div class="overview-list">
      ${missionProjectName ? `
        <div class="overview-item">
          <span class="overview-meta">Current Active Project</span>
          <strong>${escapeHTML(missionProjectName)}</strong>
          <p>${escapeHTML(missionProject ? (missionProject.nextAction || missionProject.description || "No project next action set.") : (appData.currentMission.nextRecommendedAction || "This project is not in Projects yet."))}</p>
        </div>
      ` : ""}
      ${activeProjects.length > 0 ? activeProjects.map((project) => {
        return `
          <div class="overview-item">
            <strong>${escapeHTML(project.name)}</strong>
            <p>${escapeHTML(project.nextAction || "No next action set.")}</p>
          </div>
        `;
      }).join("") : `<div class="empty-state">No entries yet.</div>`}
    </div>
    <div class="entry-actions">
      <button class="secondary-btn" data-go-section="projects" type="button">Go to Projects</button>
    </div>
  `;
}

function renderRecentActivity() {
  const panel = document.querySelector("#recentActivity");

  if (appPreferences.dashboardDensity === "minimal") {
    panel.classList.add("hidden");
    panel.innerHTML = "";
    return;
  }

  panel.classList.remove("hidden");
  const activityItems = getRecentActivityItems().slice(0, 3);

  panel.innerHTML = `
    <div>
      <p class="eyebrow">Latest saved items</p>
      <h3>Recent Activity</h3>
    </div>
    <div class="overview-list">
      ${activityItems.length > 0 ? activityItems.map((item) => {
        return `
          <div class="overview-item">
            <span class="overview-meta">${escapeHTML(item.section)}</span>
            <strong>${escapeHTML(item.title)}</strong>
            <p>${escapeHTML(makeSnippet(item.preview || "No details yet.").slice(0, 90))}</p>
          </div>
        `;
      }).join("") : `<div class="empty-state">No entries yet.</div>`}
    </div>
  `;
}

function renderOverviewTaskList(tasks) {
  if (tasks.length === 0) {
    return `<p>No entries yet.</p>`;
  }

  return tasks.map((task) => {
    return `<p>${escapeHTML(task.title)}${task.relatedProject ? ` · ${escapeHTML(task.relatedProject)}` : ""}</p>`;
  }).join("");
}

function getLatestDailyLog() {
  if (appData.dailyLogs.length === 0) {
    return null;
  }

  return [...appData.dailyLogs].sort((firstLog, secondLog) => {
    return secondLog.date.localeCompare(firstLog.date);
  })[0];
}

function getRecentActivityItems() {
  const items = [];

  appData.projects.forEach((project) => {
    items.push(createActivityItem("Projects", project.name, project.nextAction || project.description, project.createdAt));
  });

  getRecentProjectProgressLogs(20).forEach((log) => {
    items.push(log);
  });

  appData.actions.forEach((task) => {
    items.push(createActivityItem("Next Actions", task.title, task.notes || task.relatedProject, task.createdAt));
  });

  appData.library.forEach((entry) => {
    items.push(createActivityItem("AI Library", getFirstLine(entry.text), entry.text, entry.createdAt));
  });

  appData.dailyLogs.forEach((log) => {
    items.push(createActivityItem("Daily Notes", formatDateForDisplay(log.date), log.learned || log.focus, log.createdAt));
  });

  appData.links.forEach((resource) => {
    items.push(createActivityItem("Useful Resources", resource.title, resource.description || resource.url, resource.createdAt));
  });

  if (appData.currentMission.activeProject || appData.currentMission.nextRecommendedAction) {
    items.push(createActivityItem("Current Mission", appData.currentMission.activeProject || "Current Mission", appData.currentMission.nextRecommendedAction || appData.currentMission.lastActiveStep, new Date().toLocaleString()));
  }

  return items.sort((firstItem, secondItem) => {
    return new Date(secondItem.createdAt) - new Date(firstItem.createdAt);
  });
}

function createActivityItem(section, title, preview, createdAt) {
  return {
    section: section,
    title: title || "Untitled",
    preview: makeSnippet(preview || ""),
    createdAt: createdAt || ""
  };
}

// Smart surfacing uses references to existing entries instead of duplicating data.
function getRelatedItemsForProject(project) {
  const projectName = String(project.name || "").toLowerCase();
  const projectTags = Array.isArray(project.tags) ? project.tags.map((tag) => tag.toLowerCase()) : [];

  return [
    ...appData.actions
      .filter((task) => !task.done && isRelatedToProject(task, projectName, projectTags))
      .map((task) => createSmartItem("Next Action", task.title, task.notes || task.nextStep || task.relatedProject, "actions")),
    ...appData.content
      .filter((item) => isRelatedToProject(item, projectName, projectTags))
      .map((item) => createSmartItem("Related Content Idea", item.title, item.hook || item.outline, "projects")),
    ...appData.money
      .filter((item) => isRelatedToProject(item, projectName, projectTags))
      .map((item) => createSmartItem("Related Money Idea", item.title, item.firstStep || item.notes, "projects")),
    ...appData.websitePipeline
      .filter((item) => isRelatedToProject(item, projectName, projectTags))
      .map((item) => createSmartItem("Related Draft", item.title, item.mainIdea || item.draftNotes, "projects")),
    ...appData.experiments
      .filter((item) => isRelatedToProject(item, projectName, projectTags))
      .map((item) => createSmartItem("Related Build Note", item.name, item.lesson || item.result, "projects")),
    ...appData.library
      .filter((entry) => itemSharesTags(entry, projectTags))
      .map((entry) => createSmartItem("AI Library", getFirstLine(entry.text), entry.text, "library")),
    ...appData.links
      .filter((item) => isRelatedToProject(item, projectName, projectTags))
      .map((item) => createSmartItem("Useful Resource", item.title, item.description || item.url, "links"))
  ].slice(0, 5);
}

function isRelatedToProject(item, projectName, projectTags) {
  const relatedProject = String(item.relatedProject || "").toLowerCase();

  return relatedProject === projectName || itemSharesTags(item, projectTags);
}

function itemSharesTags(item, projectTags) {
  const itemTags = Array.isArray(item.tags) ? item.tags.map((tag) => tag.toLowerCase()) : [];

  return projectTags.length > 0 && itemTags.some((tag) => projectTags.includes(tag));
}

function createSmartItem(section, title, preview, sectionKey) {
  return {
    section: section,
    title: title || "Untitled",
    preview: makeSnippet(preview || ""),
    sectionKey: sectionKey
  };
}

function renderSmartList(items, emptyText) {
  if (items.length === 0) {
    return `<div class="empty-state">${escapeHTML(emptyText)} Add or tag an item in the related module to surface it here.</div>`;
  }

  return `
    <div class="smart-list">
      ${items.map((item) => `
        <div class="smart-row">
          <span class="overview-meta">${escapeHTML(item.section)}</span>
          <strong>${escapeHTML(item.title)}</strong>
          <p>${escapeHTML(item.preview || "No details yet.")}</p>
        </div>
      `).join("")}
    </div>
  `;
}

function getRecentProjectProgressLogs(limit = 5) {
  const logs = [];

  appData.projects.forEach((project) => {
    if (!Array.isArray(project.progressLogs)) {
      return;
    }

    project.progressLogs.forEach((log) => {
      logs.push(createActivityItem("Project Progress", `${project.name}: ${log.title}`, `${log.updateType} · ${log.notes}`, log.createdAt || log.date));
    });
  });

  return logs.sort((firstLog, secondLog) => {
    return new Date(secondLog.createdAt) - new Date(firstLog.createdAt);
  }).slice(0, limit);
}

function getDueSoonTasks(limit = 5) {
  const today = getTodayDateValue();
  const soon = new Date();
  soon.setDate(soon.getDate() + 7);
  const soonValue = soon.toISOString().slice(0, 10);

  return appData.actions
    .filter((task) => !task.done && task.dueDate && task.dueDate >= today && task.dueDate <= soonValue)
    .slice(0, limit);
}

function countAllSavedItems() {
  const projectLogCount = appData.projects.reduce((total, project) => {
    return total + (Array.isArray(project.progressLogs) ? project.progressLogs.length : 0);
  }, 0);

  return appData.projects.length
    + projectLogCount
    + appData.ideas.length
    + appData.library.length
    + appData.dailyNotes.length
    + appData.dailyLogs.length
    + appData.missionLogs.length
    + appData.actions.length
    + appData.content.length
    + appData.money.length
    + appData.experiments.length
    + appData.websitePipeline.length
    + appData.links.length
    + appData.notes.length
    + appData.archiveLibrary.length
    + appData.journal.length
    + scheduleItems.length
    + moneyEntries.length
    + moneyGoals.length
    + moneyBudgets.length
    + moneyBills.length;
}

function renderConvertControl(sectionKey, itemId) {
  const optionsBySection = {
    library: [
      { value: "projects", label: "Project Note" },
      { value: "actions", label: "Next Action" }
    ],
    dailyLog: [
      { value: "archiveLibrary", label: "Library" }
    ],
    ideas: [
      { value: "actions", label: "Next Action" },
      { value: "projects", label: "Project Note" }
    ],
    experiments: [
      { value: "library", label: "AI Library" },
      { value: "websitePipeline", label: "Website Pipeline" }
    ]
  };

  const options = optionsBySection[sectionKey];

  if (!options) {
    return "";
  }

  return `
    <select class="convert-select" data-convert-section="${sectionKey}" data-convert-id="${itemId}" aria-label="Convert entry">
      <option value="">Convert To...</option>
      ${options.map((option) => `<option value="${option.value}">${option.label}</option>`).join("")}
    </select>
  `;
}

function convertEntry(sourceSection, sourceId, targetSection) {
  if (!targetSection) {
    return;
  }

  const source = getConversionSource(sourceSection, sourceId);

  if (!source) {
    return;
  }

  if (targetSection === "actions") {
    appData.actions.unshift(createTask({
      title: source.title,
      relatedProject: source.relatedProject,
      priority: "Medium",
      dueDate: "",
      notes: source.details,
      tags: source.tags
    }));
  }

  if (targetSection === "content") {
    appData.content.unshift(createContentIdea({
      title: source.title,
      contentType: "Website Post",
      platform: "",
      status: "Idea",
      hook: "",
      outline: source.details,
      relatedProject: source.relatedProject,
      tags: source.tags
    }));
  }

  if (targetSection === "money") {
    appData.money.unshift(createMoneyIdea({
      title: source.title,
      type: "Other",
      status: "Idea",
      difficulty: "Medium",
      potential: "Medium",
      firstStep: source.details,
      notes: "",
      relatedProject: source.relatedProject,
      relatedContentIdea: "",
      tags: source.tags
    }));
  }

  if (targetSection === "websitePipeline") {
    appData.websitePipeline.unshift(createPipelineItem({
      title: source.title,
      sourceType: getPipelineSourceType(sourceSection),
      contentFormat: "Website Post",
      status: "Idea",
      mainIdea: source.details,
      draftNotes: "",
      relatedProject: source.relatedProject,
      relatedAiLibraryNote: sourceSection === "library" ? source.title : "",
      relatedContentIdea: "",
      tags: source.tags
    }));
  }

  if (targetSection === "library") {
    appData.library.unshift(createEntry(combineTitleAndDetails(source.title, source.details), source.tags));
  }

  if (targetSection === "experiments") {
    appData.experiments.unshift(createExperiment({
      name: source.title,
      date: getTodayDateValue(),
      toolUsed: "ChatGPT + Codex",
      promptUsed: source.details,
      goal: "Run and evaluate this prompt handoff.",
      result: "",
      worked: "",
      failed: "",
      lesson: "",
      nextStep: "",
      relatedProject: source.relatedProject,
      tags: source.tags
    }));
  }

  saveData();
  renderAll();
  showToast(`Converted to ${getSectionLabel(targetSection)}.`);
}

function getConversionSource(sectionKey, itemId) {
  if (sectionKey === "ideas" || sectionKey === "library") {
    const entry = appData[sectionKey].find((item) => item.id === itemId);

    if (!entry) {
      return null;
    }

    return {
      title: getFirstLine(entry.text),
      details: entry.text,
      relatedProject: "",
      tags: Array.isArray(entry.tags) ? entry.tags : []
    };
  }

  if (sectionKey === "dailyLog") {
    const log = appData.dailyLogs.find((item) => item.id === itemId);

    if (!log) {
      return null;
    }

    return {
      title: `Daily Log: ${formatDateForDisplay(log.date)}`,
      details: [log.focus, log.learned, log.built, log.confused, log.remember, log.nextSteps].filter(Boolean).join("\n\n"),
      relatedProject: "",
      tags: ["Lesson"]
    };
  }

  if (sectionKey === "experiments") {
    const experiment = appData.experiments.find((item) => item.id === itemId);

    if (!experiment) {
      return null;
    }

    return {
      title: experiment.name,
      details: [experiment.promptUsed, experiment.goal, experiment.result, experiment.worked, experiment.failed, experiment.lesson, experiment.nextStep].filter(Boolean).join("\n\n"),
      relatedProject: experiment.relatedProject || "",
      tags: Array.isArray(experiment.tags) ? experiment.tags : []
    };
  }

  return null;
}

function getPipelineSourceType(sectionKey) {
  if (sectionKey === "library") {
    return "AI Library Note";
  }

  if (sectionKey === "dailyLog") {
    return "Daily Learning Log";
  }

  if (sectionKey === "experiments") {
    return "Build Note";
  }

  return "Other";
}

function getSectionLabel(sectionKey) {
  const labels = {
    actions: "Next Actions",
    content: "Content Studio",
    money: "Money Lab",
    moneyTracker: "Money Tracker",
    websitePipeline: "Website Pipeline",
    library: "Prompt Library",
    experiments: "Build Notes"
  };

  return labels[sectionKey] || sectionKey;
}

function showToast(message) {
  appToast.textContent = message;
  appToast.classList.remove("hidden");

  setTimeout(() => {
    appToast.classList.add("hidden");
  }, 2600);
}

function shouldShowNoteTemplateWelcome() {
  return localStorage.getItem(NOTE_TEMPLATE_WELCOME_KEY) !== "true";
}

function openNoteTemplateWelcome() {
  if (!noteTemplateWelcomeModal) {
    return;
  }

  noteTemplateWelcomeModal.classList.remove("hidden");
  noteTemplateWelcomeModal.setAttribute("aria-hidden", "false");
}

function closeNoteTemplateWelcome() {
  if (!noteTemplateWelcomeModal) {
    return;
  }

  noteTemplateWelcomeModal.classList.add("hidden");
  noteTemplateWelcomeModal.setAttribute("aria-hidden", "true");
}

function hideNoteTemplateWelcomePermanently() {
  localStorage.setItem(NOTE_TEMPLATE_WELCOME_KEY, "true");
  closeNoteTemplateWelcome();
  showToast("Note template guide hidden. You can reopen it from Settings.");
}

function toggleNoteTemplateExamples() {
  if (!noteTemplateExamples || !viewNoteTemplateExamplesBtn) {
    return;
  }

  const isHidden = noteTemplateExamples.classList.toggle("hidden");
  viewNoteTemplateExamplesBtn.textContent = isHidden ? "View Examples" : "Hide Examples";
}

function initializeNoteTemplateWelcome() {
  if (shouldShowNoteTemplateWelcome()) {
    window.setTimeout(openNoteTemplateWelcome, 250);
  }
}

function openStructuredNoteModal() {
  structuredNoteModal.classList.remove("hidden");
  structuredNoteModal.setAttribute("aria-hidden", "false");
  structuredNoteForm.querySelector('[name="structuredText"]').focus();
}

function closeStructuredNoteModal() {
  structuredNoteModal.classList.add("hidden");
  structuredNoteModal.setAttribute("aria-hidden", "true");
  structuredNotePreview.classList.add("hidden");
  structuredNotePreview.innerHTML = "";
}

function previewStructuredNote() {
  const parsedNote = parseStructuredNote(structuredNoteForm.querySelector('[name="structuredText"]').value);
  const destination = detectStructuredNoteDestination(parsedNote);

  structuredNoteDestination.value = destination;

  structuredNotePreview.classList.remove("hidden");
  structuredNotePreview.innerHTML = `
    Title: ${escapeHTML(parsedNote.title)}
    Suggested Destination: ${escapeHTML(getSectionLabel(destination))}
    Category: ${escapeHTML(parsedNote.category)}
    Tags: ${escapeHTML(parsedNote.tags.join(", "))}

    ${escapeHTML(parsedNote.body)}
  `;
}

function saveStructuredNote() {
  const parsedNote = parseStructuredNote(structuredNoteForm.querySelector('[name="structuredText"]').value);
  const destination = structuredNoteDestination.value || detectStructuredNoteDestination(parsedNote);

  saveParsedStructuredNote(parsedNote, destination);
  saveData();
  structuredNoteForm.reset();
  closeStructuredNoteModal();
  renderAll();
  showToast(`Structured note saved to ${getSectionLabel(destination)}.`);
}

// Parse ChatGPT-style notes where labels introduce sections.
function parseStructuredNote(rawText) {
  const labels = [
    "Title",
    "Project Name",
    "Date",
    "Category",
    "Tags",
    "Main Idea",
    "Description",
    "Why It Matters",
    "Key Insights",
    "Practical Use",
    "Related Ideas",
    "Next Step",
    "Next Action",
    "Project",
    "Update",
    "Notes",
    "Purpose",
    "What I Learned",
    "What I Did",
    "What Was Added",
    "Current Status",
    "Next Recommended Upgrade",
    "Prompt Used",
    "Goal",
    "Result",
    "What Worked",
    "What Failed",
    "Lesson Learned",
    "Platform",
    "Content Type",
    "Status",
    "First Step",
    "Potential",
    "Difficulty",
    "Priority",
    "Due Date",
    "URL",
    "Hook"
  ];
  const normalizedText = formatImportedPlainText(rawText);
  const labelPattern = new RegExp(`^(${labels.map(escapeRegExp).join("|")}):\\s*`, "i");
  const sections = {};
  let currentLabel = "";

  normalizedText.split("\n").forEach((line) => {
    const labelMatch = line.match(labelPattern);

    if (labelMatch) {
      currentLabel = labels.find((label) => label.toLowerCase() === labelMatch[1].toLowerCase());
      sections[currentLabel] = line.replace(labelPattern, "").trim();
      return;
    }

    if (currentLabel) {
      sections[currentLabel] = `${sections[currentLabel] ? `${sections[currentLabel]}\n` : ""}${line}`;
    }
  });

  const fallbackTitle = getFirstLine(normalizedText) || "Untitled Structured Note";
  const title = (sections.Title || sections["Project Name"] || sections.Project || fallbackTitle).trim();
  const category = (sections.Category || "Structured Note").trim();
  const tags = parseTags(sections.Tags || "");

  ["ChatGPT", "Structured Note"].forEach((tag) => {
    if (!tags.some((existingTag) => existingTag.toLowerCase() === tag.toLowerCase())) {
      tags.push(tag);
    }
  });

  const body = labels
    .filter((label) => !["Title", "Category", "Tags"].includes(label))
    .filter((label) => sections[label] && sections[label].trim())
    .map((label) => `${label}:\n${sections[label].trim()}`)
    .join("\n\n");

  return {
    title: title || "Untitled Structured Note",
    category: category || "Structured Note",
    tags: tags,
    body: body || normalizedText,
    fullText: normalizedText,
    sections: sections,
    rawText: normalizedText
  };
}

function detectStructuredNoteDestination(parsedNote) {
  const text = `${parsedNote.rawText} ${Object.keys(parsedNote.sections).join(" ")}`.toLowerCase();

  if (currentSection === "projects") {
    return "projects";
  }

  if (text.includes("project name") || text.includes("project:") || text.includes("next action") || text.includes("description:")) {
    return "projects";
  }

  if (text.includes("prompt used") || text.includes("result") || text.includes("what worked") || text.includes("what failed") || text.includes("lesson learned")) {
    return "experiments";
  }

  if (text.includes("content type") || text.includes("hook") || text.includes("platform") || text.includes("youtube") || text.includes("short") || text.includes("tiktok") || text.includes("reel") || text.includes("website post") || text.includes("guide")) {
    return "content";
  }

  if (text.includes("money") || text.includes("business") || text.includes("service") || text.includes("digital product") || text.includes("template") || text.includes("potential") || text.includes("difficulty") || text.includes("first step")) {
    return "money";
  }

  if (text.includes("website pipeline") || text.includes("publish") || text.includes("draft") || text.includes("public post") || text.includes("beginner guide") || text.includes("ready to publish")) {
    return "websitePipeline";
  }

  if (text.includes("task") || text.includes("next action") || text.includes("due date") || text.includes("priority")) {
    return "actions";
  }

  if (text.includes("url") || text.includes("resource") || text.includes("tool link") || text.includes("website")) {
    return "links";
  }

  if (text.includes("project") || text.includes("progress journal entry") || text.includes("update") || text.includes("what i did") || text.includes("what was added")) {
    return "dailyLog";
  }

  if (text.includes("chatgpt") || text.includes("codex") || text.includes("ai workflow") || text.includes("prompt") || text.includes("mcp") || text.includes("api") || text.includes("ai tool")) {
    return "library";
  }

  return "library";
}

function saveParsedStructuredNote(parsedNote, destination) {
  const section = parsedNote.sections;
  const relatedProject = section.Project || "";
  const tags = parsedNote.tags;
  const fullDetails = parsedNote.body || parsedNote.fullText || parsedNote.rawText || parsedNote.title;

  if (destination === "projects") {
    appData.projects.unshift(createProject({
      name: section["Project Name"] || section.Title || section.Project || parsedNote.title,
      status: normalizeOption(section.Status, ["Active", "Waiting", "Later", "Completed"], "Active"),
      priority: normalizeOption(section.Priority, ["High", "Medium", "Low"], "Medium"),
      description: section.Description || section["Main Idea"] || section.Purpose || "",
      nextAction: section["Next Action"] || section["Next Step"] || section["Next Recommended Upgrade"] || "",
      notes: combineProjectNoteSections(parsedNote),
      tags: tags
    }));
    return;
  }

  if (destination === "ideas") {
    appData.ideas.unshift(createEntry(combineTitleAndDetails(parsedNote.title, fullDetails), tags));
    return;
  }

  if (destination === "archiveLibrary") {
    appData.archiveLibrary.unshift(createEntry(combineTitleAndDetails(parsedNote.title, fullDetails), tags));
    return;
  }

  if (destination === "dailyLog") {
    appData.dailyLogs.unshift(createDailyLog({
      date: section.Date || getTodayDateValue(),
      focus: section.Purpose || section["Main Idea"] || parsedNote.title,
      learned: section["What I Learned"] || section["Key Insights"] || "",
      built: section["What I Did"] || section["What Was Added"] || section.Update || "",
      confused: "",
      remember: section["Why It Matters"] || section["Practical Use"] || fullDetails,
      nextSteps: section["Next Step"] || section["Next Recommended Upgrade"] || ""
    }));
    return;
  }

  if (destination === "actions") {
    appData.actions.unshift(createTask({
      title: parsedNote.title,
      relatedProject: relatedProject,
      priority: normalizeOption(section.Priority, ["High", "Medium", "Low"], "Medium"),
      dueDate: section["Due Date"] || "",
      notes: fullDetails,
      tags: tags
    }));
    return;
  }

  if (destination === "content") {
    appData.content.unshift(createContentIdea({
      title: parsedNote.title,
      contentType: normalizeOption(section["Content Type"], ["YouTube Video", "YouTube Short", "TikTok/Reel", "Website Post", "Guide", "Social Post"], "Website Post"),
      platform: section.Platform || "",
      status: normalizeOption(section.Status, ["Idea", "Drafting", "Ready", "Posted", "Later"], "Idea"),
      hook: section.Hook || section["Main Idea"] || "",
      outline: fullDetails,
      relatedProject: relatedProject,
      tags: tags
    }));
    return;
  }

  if (destination === "money") {
    appData.money.unshift(createMoneyIdea({
      title: parsedNote.title,
      type: parsedNote.category || "Structured Note",
      status: normalizeOption(section.Status, ["Idea", "Researching", "Testing", "Active", "Paused", "Done", "Later"], "Idea"),
      difficulty: normalizeOption(section.Difficulty, ["Easy", "Medium", "Hard"], "Medium"),
      potential: normalizeOption(section.Potential, ["Low", "Medium", "High"], "Medium"),
      firstStep: section["First Step"] || section["Next Step"] || "",
      notes: fullDetails,
      relatedProject: relatedProject,
      relatedContentIdea: "",
      tags: tags
    }));
    return;
  }

  if (destination === "experiments") {
    appData.experiments.unshift(createExperiment({
      name: parsedNote.title,
      date: section.Date || getTodayDateValue(),
      toolUsed: "ChatGPT + Codex",
      promptUsed: section["Prompt Used"] || "",
      goal: section.Goal || section.Purpose || "",
      result: section.Result || fullDetails,
      worked: section["What Worked"] || "",
      failed: section["What Failed"] || section["What Failed / Got Confusing"] || "",
      lesson: section["Lesson Learned"] || section["What I Learned"] || "",
      nextStep: section["Next Step"] || "",
      relatedProject: relatedProject,
      tags: tags
    }));
    return;
  }

  if (destination === "websitePipeline") {
    appData.websitePipeline.unshift(createPipelineItem({
      title: parsedNote.title,
      sourceType: "Other",
      contentFormat: "Website Post",
      status: normalizeOption(section.Status, ["Idea", "Outline", "Drafting", "Ready to Publish", "Published", "Later"], "Idea"),
      mainIdea: section["Main Idea"] || parsedNote.title,
      draftNotes: fullDetails,
      relatedProject: relatedProject,
      relatedAiLibraryNote: "",
      relatedContentIdea: "",
      tags: tags
    }));
    return;
  }

  if (destination === "links") {
    appData.links.unshift(createResource({
      title: parsedNote.title,
      url: section.URL || "",
      category: parsedNote.category || "Reference",
      description: fullDetails,
      relatedProject: relatedProject,
      tags: tags
    }));
    return;
  }

  const entry = createEntry(combineTitleAndDetails(parsedNote.title, fullDetails), tags);
  entry.category = parsedNote.category || "Structured Note";
  appData.library.unshift(entry);
}

function normalizeOption(value, allowedValues, fallback) {
  return allowedValues.includes(value) ? value : fallback;
}

function combineProjectNoteSections(parsedNote) {
  const section = parsedNote.sections;
  const noteLabels = [
    "Notes",
    "Why It Matters",
    "Key Insights",
    "Practical Use",
    "Related Ideas",
    "What I Learned",
    "What I Did",
    "What Was Added",
    "Current Status",
    "Lesson Learned",
    "Update"
  ];
  const combinedNotes = noteLabels
    .filter((label) => section[label] && section[label].trim())
    .map((label) => `${label}:\n${section[label].trim()}`)
    .join("\n\n");

  return combinedNotes || parsedNote.body || parsedNote.fullText || "";
}

function importAiLibraryFiles(files) {
  const selectedFiles = Array.from(files || []);

  if (selectedFiles.length === 0) {
    return;
  }

  let importedCount = 0;
  let skippedCount = 0;
  let finishedCount = 0;
  const readableFiles = selectedFiles.filter((file) => {
    const fileName = file.name.toLowerCase();

    if (fileName.endsWith(".json")) {
      skippedCount += 1;
      return false;
    }

    if (fileName.endsWith(".txt") || fileName.endsWith(".md") || fileName.endsWith(".rtf")) {
      return true;
    }

    skippedCount += 1;
    return false;
  });

  if (readableFiles.length === 0) {
    showToast("No notes imported. JSON backups belong in Settings / Backup.");
    return;
  }

  readableFiles.forEach((file) => {
    const reader = new FileReader();

    reader.addEventListener("load", () => {
      const title = removeFileExtension(file.name);
      const rawBody = String(reader.result || "");
      const isRtf = file.name.toLowerCase().endsWith(".rtf");
      const body = isRtf ? stripRtfToPlainText(rawBody) : formatImportedPlainText(rawBody);
      const tags = isRtf ? ["Imported", "AI Library", "TextEdit", "RTF"] : ["Imported", "AI Library"];
      const importedEntry = createEntry(combineTitleAndDetails(title, body), tags);

      importedEntry.category = "Imported Note";
      appData.library.unshift(importedEntry);
      importedCount += 1;
      finishedCount += 1;
      finishAiLibraryImport(importedCount, skippedCount, finishedCount, readableFiles.length);
    });

    reader.addEventListener("error", () => {
      skippedCount += 1;
      finishedCount += 1;
      finishAiLibraryImport(importedCount, skippedCount, finishedCount, readableFiles.length);
    });

    reader.readAsText(file);
  });
}

function finishAiLibraryImport(importedCount, skippedCount, finishedCount, totalReadableFiles) {
  if (finishedCount !== totalReadableFiles) {
    return;
  }

  saveData();
  renderAll();

  if (skippedCount > 0) {
    showToast(`Imported ${importedCount} AI Library notes. Skipped ${skippedCount} file(s).`);
    return;
  }

  showToast(`Imported ${importedCount} AI Library notes.`);
}

function removeFileExtension(fileName) {
  return fileName.replace(/\.[^/.]+$/, "");
}

// Imported plain text is normalized for readability before it is saved.
// This keeps real line breaks and adds helpful breaks when a source note is one long paragraph.
function formatImportedPlainText(text) {
  const sectionLabels = [
    "Title:",
    "Date:",
    "Category:",
    "Tags:",
    "Main Idea:",
    "Why It Matters:",
    "Key Insights:",
    "Practical Use:",
    "Related Ideas:",
    "Next Step:",
    "Notes:",
    "Purpose:",
    "What I Learned:",
    "What I Did:",
    "What Was Added:",
    "Why This Matters:",
    "Current Workflow:",
    "Next Recommended Upgrade:"
  ];

  let formattedText = String(text || "")
    .replace(/\r\n/g, "\n")
    .replace(/\r/g, "\n")
    .trim();

  sectionLabels.forEach((label) => {
    const escapedLabel = escapeRegExp(label);
    const labelPattern = new RegExp(`\\s+(${escapedLabel})`, "g");
    formattedText = formattedText.replace(labelPattern, "\n\n$1");
  });

  formattedText = formattedText
    .replace(/\s+(\d+\.\s+)/g, "\n$1")
    .replace(/\s+(-\s+)/g, "\n$1")
    .replace(/\s+(•\s*)/g, "\n$1")
    .replace(/\n{3,}/g, "\n\n");

  return formattedText.trim();
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// Best-effort RTF cleaner for TextEdit notes.
// RTF is a markup format, so this removes common metadata groups and formatting
// commands while keeping the readable words between those commands.
function stripRtfToPlainText(rtfText) {
  let text = String(rtfText || "");

  // Decode common escaped characters before removing backslash commands.
  text = text.replace(/\\'([0-9a-fA-F]{2})/g, (match, hexValue) => {
    return String.fromCharCode(parseInt(hexValue, 16));
  });

  text = text.replace(/\\u(-?\d+)\??/g, (match, codePoint) => {
    const parsedCode = Number(codePoint);

    if (parsedCode < 0) {
      return "";
    }

    return String.fromCharCode(parsedCode);
  });

  // Remove common RTF metadata groups that do not contain note text.
  text = removeRtfGroup(text, "fonttbl");
  text = removeRtfGroup(text, "colortbl");
  text = removeRtfGroup(text, "stylesheet");
  text = removeRtfGroup(text, "info");
  text = removeRtfGroup(text, "*");

  // Preserve paragraph-like breaks before stripping formatting commands.
  text = text
    .replace(/\\par[d]?[\s]?/g, "\n")
    .replace(/\\line[\s]?/g, "\n")
    .replace(/\\tab[\s]?/g, " ")
    .replace(/\\~[\s]?/g, " ")
    .replace(/\\_[\s]?/g, "-")
    .replace(/\\-[\s]?/g, "");

  // Remove common formatting/control commands but keep the plain words.
  text = text
    .replace(/\\rtf\d+/g, "")
    .replace(/\\ansi/g, "")
    .replace(/\\mac/g, "")
    .replace(/\\deff?\d*/g, "")
    .replace(/\\pard/g, "")
    .replace(/\\plain/g, "")
    .replace(/\\f\d+/g, "")
    .replace(/\\fs\d+/g, "")
    .replace(/\\cf\d+/g, "")
    .replace(/\\cb\d+/g, "")
    .replace(/\\b0?/g, "")
    .replace(/\\i0?/g, "")
    .replace(/\\ulnone/g, "")
    .replace(/\\ul0?/g, "")
    .replace(/\\qc/g, "")
    .replace(/\\ql/g, "")
    .replace(/\\qr/g, "")
    .replace(/\\qj/g, "");

  // Remove any remaining RTF commands like \viewkind4 or \paperw12240.
  text = text.replace(/\\[a-zA-Z*]+-?\d* ?/g, "");

  // Remove escaped punctuation markers and remaining braces.
  text = text
    .replace(/\\([{}\\])/g, "$1")
    .replace(/[{}]/g, "")
    .replace(/\r/g, "\n")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n[ \t]+/g, "\n")
    .replace(/[ \t]{2,}/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();

  return text;
}

// Remove an RTF group such as {\fonttbl ...} while respecting nested braces.
function removeRtfGroup(rtfText, groupName) {
  const marker = groupName === "*" ? "{\\*" : `{\\${groupName}`;
  let text = rtfText;
  let startIndex = text.indexOf(marker);

  while (startIndex !== -1) {
    let depth = 0;
    let endIndex = startIndex;

    for (; endIndex < text.length; endIndex += 1) {
      if (text[endIndex] === "{") {
        depth += 1;
      }

      if (text[endIndex] === "}") {
        depth -= 1;

        if (depth === 0) {
          endIndex += 1;
          break;
        }
      }
    }

    text = text.slice(0, startIndex) + text.slice(endIndex);
    startIndex = text.indexOf(marker);
  }

  return text;
}

function renderDailyLogs() {
  renderDailyLearningSummary();
  renderDailyLearningFilterBar();
  renderDailyLearningFollowUps();
  renderDailyLearningVisibleList();
}

function renderDailyLearningVisibleList() {
  const list = document.querySelector("[data-daily-log-list]");
  const entries = getFilteredUnifiedLearningEntries();

  if (!list) {
    return;
  }

  if (entries.length === 0) {
    list.innerHTML = `<div class="empty-state">No learning logs match the current filters. Reset filters or add a Daily Learning item.</div>`;
    return;
  }

  list.innerHTML = renderLearningEntrySections(entries);
}

function renderDailyLearningSummary() {
  const target = document.querySelector("#dailyLearningStatusSection");
  if (!target) return;
  const entries = getUnifiedLearningEntries();
  const counts = getLearningFilterCounts(entries);
  const latestDate = getLatestDailyLearningDate();
  target.innerHTML = `
    ${renderDailyLearningSectionHeader("status", "dailyLearning:status")}
    <div class="daily-learning-status-body">
      <p>${escapeHTML(getDailyLearningMeta("status").description)}</p>
      <div class="daily-learning-stats">
        <button data-scroll-daily-learning="logs" type="button"><strong id="dailyLearningLogCount">${entries.length}</strong><span>Total Logs</span></button>
        <button data-learning-filter="today" type="button"><strong>${counts.today}</strong><span>Today</span></button>
        <button data-learning-filter="thisWeek" type="button"><strong>${counts.thisWeek}</strong><span>This Week</span></button>
        <button data-learning-filter="followups" type="button"><strong>${counts.followups}</strong><span>Follow-Ups</span></button>
        <span><strong>${escapeHTML(latestDate || "None")}</strong><small>Most Recent</small></span>
        <button data-scroll-daily-learning="add" type="button"><strong>+</strong><span>Add Log</span></button>
      </div>
    </div>
  `;
}

function renderDailyLearningFeatured() {
  const target = document.querySelector("#dailyLearningFeatured");
  if (!target) return;

  const latestEntry = getUnifiedLearningEntries()[0];

  if (!latestEntry) {
    target.innerHTML = `
      ${renderDailyLearningSectionHeader("featured", "dailyLearning:featured")}
      <div>
        <h3>No learning entries yet.</h3>
        <p class="daily-learning-preview">Add a Daily Learning log or send a Quick Capture note to Daily Learning.</p>
      </div>
    `;
    return;
  }

  target.innerHTML = `
    ${renderDailyLearningSectionHeader("featured", "dailyLearning:featured")}
    ${renderUnifiedLearningCard(latestEntry, true)}
  `;
}

function renderDailyLearningSectionHeader(sectionKey, collapseId) {
  const meta = getDailyLearningMeta(sectionKey);
  return `
    <div class="collapse-header daily-learning-section-head">
      <div>
        <p class="eyebrow">${escapeHTML(meta.title)}</p>
        <h3>${escapeHTML(meta.description)}</h3>
      </div>
      <div class="daily-learning-section-actions">
        <button class="widget-inline-btn" data-edit-daily-learning-section="${escapeHTML(sectionKey)}" type="button">Edit</button>
        <button class="collapse-toggle" data-collapse-toggle="${escapeHTML(collapseId)}" type="button">Collapse</button>
      </div>
    </div>
  `;
}

function getDailyLearningMeta(sectionKey) {
  const defaults = getDefaultDailyLearningPanelMeta();
  return {
    ...defaults[sectionKey],
    ...(isPlainObject(dailyLearningPanelMeta[sectionKey]) ? dailyLearningPanelMeta[sectionKey] : {})
  };
}

function renderDailyLearningLogCard(log, featured = false) {
  const body = getDailyLogPreview(log);
  const isExpanded = expandedDailyLearningLogs[log.id] === true;
  const shouldTruncate = body.replace(/\s+/g, " ").trim().length > 220;
  const preview = isExpanded || !shouldTruncate ? body : makeLongPreview(body, 220);
  const title = log.focus || log.learned || `Learning Log - ${formatDateForDisplay(log.date)}`;

  return `
    <article class="daily-learning-note-card learning-log-card ${featured ? "featured" : ""}">
      <div class="daily-learning-card-head">
        <div>
          <p class="eyebrow">${featured ? "Most Recent Learning" : "Learning Log"}</p>
          <h3>${escapeHTML(title)}</h3>
        </div>
        <span>Learning Log</span>
      </div>
      <div class="daily-learning-card-meta">
        <em>${escapeHTML(formatDateForDisplay(log.date))}</em>
        <em>Added ${escapeHTML(log.createdAt || "No created date")}</em>
      </div>
      <p class="daily-learning-preview">${escapeHTML(preview || "No learning notes saved in this log.")}</p>
      <div class="daily-learning-log-fields">
        ${log.built ? `<span>Built: ${escapeHTML(makeLongPreview(log.built, 70))}</span>` : ""}
        ${log.nextSteps ? `<span>Next: ${escapeHTML(makeLongPreview(log.nextSteps, 70))}</span>` : ""}
      </div>
      <div class="entry-actions">
        ${shouldTruncate ? `<button class="text-link-btn" data-toggle-daily-learning-log="${escapeHTML(log.id)}" type="button">${isExpanded ? "Show less" : "Keep reading"}</button>` : ""}
        ${featured ? "" : renderConvertControl("dailyLog", log.id)}
        ${featured ? "" : `<button class="edit-btn" data-edit-daily-log-id="${escapeHTML(log.id)}">Edit</button><button class="delete-btn" data-delete-daily-log-id="${escapeHTML(log.id)}">Delete</button>`}
      </div>
    </article>
  `;
}

function getUnifiedLearningEntries() {
  const entries = [
    ...(Array.isArray(appData.dailyLogs) ? appData.dailyLogs : []).map((log) => normalizeDailyLogLearningEntry(log)),
    ...(Array.isArray(appData.dailyNotes) ? appData.dailyNotes : []).map((note) => normalizeDailyNoteLearningEntry(note)),
    ...getDailyLearningCaptureEntries()
  ];

  return entries
    .filter(Boolean)
    .sort(sortLearningEntriesNewest);
}

function normalizeDailyLogLearningEntry(log) {
  const note = isPlainObject(log) ? log : { text: String(log || "") };
  const body = getLearningEntryBody(note, ["focus", "learned", "built", "confused", "remember", "nextSteps"]);
  const title = getLearningEntryTitle(note, body, note.date ? `Learning Log - ${formatDateForDisplay(String(note.date).slice(0, 10))}` : "Untitled Learning Log");
  const dateInfo = getLearningEntryDateInfo(note);
  const tags = getLearningEntryTags(note);

  return {
    id: `log:${note.id || note.createdAt || title}`,
    rawId: note.id || "",
    kind: "dailyLog",
    source: "Manual",
    title,
    body,
    date: dateInfo.displayValue,
    sortDate: dateInfo.sortValue,
    dateKey: dateInfo.dateKey,
    hasDate: dateInfo.hasDate,
    tags,
    category: note.category || note.type || note.section || "",
    relatedProject: note.relatedProject || note.project || "",
    status: note.status || "",
    followUp: note.followUp || note.followup || note.nextStep || note.nextSteps || "",
    pinned: note.pinned === true || note.favorite === true || note.favorited === true,
    raw: note
  };
}

function normalizeDailyNoteLearningEntry(note) {
  const entry = isPlainObject(note) ? note : { text: String(note || "") };
  const body = getLearningEntryBody(entry);
  const title = getLearningEntryTitle(entry, body, "Untitled Learning Log");
  const dateInfo = getLearningEntryDateInfo(entry);

  return {
    id: `note:${entry.id || entry.createdAt || title}`,
    rawId: entry.id || "",
    kind: "dailyNote",
    source: getLearningEntrySource(entry, entry.category ? "Quick Capture" : "Manual"),
    title,
    body,
    date: dateInfo.displayValue,
    sortDate: dateInfo.sortValue,
    dateKey: dateInfo.dateKey,
    hasDate: dateInfo.hasDate,
    tags: getLearningEntryTags(entry),
    category: entry.category || entry.type || entry.section || "",
    relatedProject: entry.relatedProject || entry.project || "",
    status: entry.status || "",
    followUp: entry.followUp || entry.followup || entry.nextStep || entry.nextSteps || "",
    pinned: entry.pinned === true || entry.favorite === true || entry.favorited === true,
    raw: entry
  };
}

function getDailyLearningCaptureEntries() {
  const existingKeys = new Set((Array.isArray(appData.dailyNotes) ? appData.dailyNotes : []).map((note) => `${note.title || ""}|${note.body || ""}`.toLowerCase()));
  return (appData.captureHistory || [])
    .filter((capture) => Array.isArray(capture.destinations) && capture.destinations.includes("dailyNote"))
    .filter((capture) => !existingKeys.has(`${capture.title || ""}|${capture.details || ""}`.toLowerCase()))
    .map((capture) => {
      const body = getLearningEntryBody(capture, ["details", "bodyPreview"]);
      const title = getLearningEntryTitle(capture, body, "Untitled Learning Log");
      const dateInfo = getLearningEntryDateInfo(capture);
      return {
        id: `capture:${capture.id || capture.createdAt || title}`,
        rawId: capture.id || "",
        kind: "capture",
        source: "Quick Capture",
        title,
        body,
        date: dateInfo.displayValue,
        sortDate: dateInfo.sortValue,
        dateKey: dateInfo.dateKey,
        hasDate: dateInfo.hasDate,
        tags: getLearningEntryTags(capture),
        category: capture.intent || capture.category || "Daily Learning",
        relatedProject: capture.relatedProject || "",
        status: capture.status || "",
        followUp: capture.followUp || capture.followup || capture.nextStep || "",
        pinned: capture.pinned === true || capture.favorite === true || capture.favorited === true,
        raw: capture
      };
    });
}

function getFilteredUnifiedLearningEntries() {
  let entries = getUnifiedLearningEntries();
  entries = entries.filter(entryMatchesDailyLearningFilter);
  if (dailyLearningSourceFilter !== "all") {
    entries = entries.filter((entry) => entry.source === dailyLearningSourceFilter);
  }
  if (dailyLearningTopicFilter) {
    entries = entries.filter((entry) => getLearningEntryTopics(entry).includes(dailyLearningTopicFilter));
  }
  const searchTerm = dailyLearningSearch.trim().toLowerCase();
  if (searchTerm) {
    entries = entries.filter((entry) => getLearningEntrySearchText(entry).includes(searchTerm));
  }
  if (dailyLearningSort === "oldest") {
    return [...entries].sort(sortLearningEntriesOldest);
  }
  if (dailyLearningSort === "title") {
    return [...entries].sort((first, second) => first.title.localeCompare(second.title));
  }
  return [...entries].sort(sortLearningEntriesNewest);
}

function getThisWeekLearningEntries(entries) {
  return entries.filter((entry) => isLearningEntryThisWeek(entry));
}

function renderUnifiedLearningCard(entry, featured = false) {
  const isExpanded = expandedDailyLearningLogs[entry.id] === true;
  const compactBody = String(entry.body || "").replace(/\s+/g, " ").trim();
  const shouldTruncate = compactBody.length > 220;
  const preview = isExpanded
    ? makeLongPreview(entry.body, 900)
    : makeLongPreview(entry.body, 220);
  const topicMarkup = getLearningEntryTopics(entry).length
    ? `<div class="tag-list">${getLearningEntryTopics(entry).slice(0, 5).map((topic) => `<span class="tag-pill">${escapeHTML(topic)}</span>`).join("")}</div>`
    : "";
  const editAction = entry.kind === "dailyLog" && entry.rawId
    ? `${renderConvertControl("dailyLog", entry.rawId)}<button class="edit-btn" data-edit-daily-log-id="${escapeHTML(entry.rawId)}" type="button">Edit</button>`
    : "";
  const canDelete = Boolean(entry.rawId) || entry.kind === "capture";
  const deleteAction = canDelete ? `
    <button
      class="delete-btn"
      data-delete-daily-learning-kind="${escapeHTML(entry.kind)}"
      data-delete-daily-learning-raw-id="${escapeHTML(entry.rawId)}"
      data-delete-daily-learning-entry-id="${escapeHTML(entry.id)}"
      type="button"
    >Delete</button>
  ` : "";

  return `
    <article class="daily-learning-note-card learning-log-card ${featured ? "featured" : ""}">
      <div class="daily-learning-card-head">
        <div>
          <p class="eyebrow">${featured ? "Most Recent Learning" : "Learning Log"}</p>
          <h3>${escapeHTML(makeLongPreview(entry.title, 82))}</h3>
        </div>
        <span>${escapeHTML(entry.source)}</span>
      </div>
      <div class="daily-learning-card-meta">
        <em>${escapeHTML(formatLearningEntryDate(entry.date))}</em>
        ${entry.category ? `<em>${escapeHTML(entry.category)}</em>` : ""}
        ${entry.relatedProject ? `<em>Project: ${escapeHTML(entry.relatedProject)}</em>` : ""}
      </div>
      <p class="daily-learning-preview">${escapeHTML(preview || "No learning body saved.")}</p>
      ${topicMarkup}
      <div class="entry-actions">
        ${shouldTruncate ? `<button class="text-link-btn" data-toggle-daily-learning-log="${escapeHTML(entry.id)}" type="button">${isExpanded ? "Show less" : "Keep reading"}</button>` : ""}
        <button class="secondary-btn" data-open-daily-learning-log="${escapeHTML(entry.id)}" type="button">View Full Log</button>
        ${editAction}
        ${deleteAction}
      </div>
    </article>
  `;
}

function openDailyLearningLog(entryId) {
  const entry = getUnifiedLearningEntries().find((item) => item.id === entryId);

  if (!entry || !libraryDetailModal || !libraryDetailBody || !libraryDetailTitle) {
    showToast("Learning log could not be opened.");
    return;
  }

  const topics = getLearningEntryTopics(entry);
  const metaItems = [
    entry.source ? `Source: ${entry.source}` : "",
    entry.date ? `Date: ${formatLearningEntryDate(entry.date)}` : "Date: Undated",
    entry.category ? `Category: ${entry.category}` : "",
    entry.relatedProject ? `Project: ${entry.relatedProject}` : "",
    entry.status ? `Status: ${entry.status}` : ""
  ].filter(Boolean);
  const tagMarkup = topics.length
    ? `<div class="tag-list">${topics.slice(0, 8).map((topic) => `<span class="tag-pill">${escapeHTML(topic)}</span>`).join("")}</div>`
    : "";

  libraryDetailTitle.textContent = entry.title;
  if (libraryDetailEyebrow) {
    libraryDetailEyebrow.textContent = "Daily Command Log";
  }
  libraryDetailBody.innerHTML = `
    <div class="library-detail-meta">
      ${metaItems.map((item) => `<span>${escapeHTML(item)}</span>`).join("")}
    </div>
    ${tagMarkup}
    <div class="library-detail-content">${escapeHTML(entry.body || "No learning body saved.")}</div>
    ${entry.followUp ? `<div class="library-detail-content"><strong>Follow-up</strong>\n${escapeHTML(entry.followUp)}</div>` : ""}
  `;
  libraryDetailModal.classList.remove("hidden");
  libraryDetailModal.setAttribute("aria-hidden", "false");
}

function deleteDailyLearningEntry(kind, rawId, entryId = "") {
  if (kind === "dailyLog") {
    deleteDailyLog(rawId);
    return;
  }

  if (kind === "dailyNote") {
    const note = appData.dailyNotes.find((item) => item.id === rawId);
    appData.dailyNotes = appData.dailyNotes.filter((note) => note.id !== rawId);
    if (note) {
      removeMatchingDailyLearningCaptureHistory(note);
    }
  }

  if (kind === "capture") {
    appData.captureHistory = (appData.captureHistory || []).filter((capture) => {
      const captureEntryId = `capture:${capture.id || capture.createdAt || capture.title}`;
      return rawId ? capture.id !== rawId : captureEntryId !== entryId;
    });
  }

  delete expandedDailyLearningLogs[entryId];
  saveData();
  renderDailyNotes();
  renderDailyCommandBriefing();
  renderDailyLogs();
}

function removeMatchingDailyLearningCaptureHistory(note) {
  const noteTitle = String(note.title || "").trim().toLowerCase();
  const noteBody = String(note.body || "").trim().toLowerCase();

  appData.captureHistory = (appData.captureHistory || []).filter((capture) => {
    if (!Array.isArray(capture.destinations) || !capture.destinations.includes("dailyNote")) {
      return true;
    }

    const captureTitle = String(capture.title || "").trim().toLowerCase();
    const capturePreview = String(capture.bodyPreview || capture.details || "").trim().toLowerCase();
    const sameTitle = noteTitle && captureTitle === noteTitle;
    const sameBody = !noteBody || !capturePreview || noteBody.startsWith(capturePreview) || capturePreview.startsWith(noteBody.slice(0, capturePreview.length));

    return !(sameTitle && sameBody);
  });
}

function formatLearningEntryDate(value) {
  const rawValue = String(value || "").trim();
  if (!rawValue) return "No date saved";
  return /^\d{4}-\d{2}-\d{2}/.test(rawValue) ? formatDateForDisplay(rawValue.slice(0, 10)) : rawValue;
}

function getLearningEntryBody(entry, preferredFields = []) {
  const note = isPlainObject(entry) ? entry : { text: String(entry || "") };
  const fields = [
    ...preferredFields,
    "body",
    "content",
    "note",
    "notes",
    "text",
    "description",
    "summary",
    "details"
  ];
  const seenFields = new Set();

  return fields
    .filter((field) => {
      if (seenFields.has(field)) return false;
      seenFields.add(field);
      return true;
    })
    .map((field) => note[field])
    .map((value) => String(value || "").trim())
    .filter(Boolean)
    .join(" ");
}

function getLearningEntryTitle(entry, body, fallback = "Untitled Learning Log") {
  const note = isPlainObject(entry) ? entry : { text: String(entry || "") };
  const explicitTitle = String(note.title || note.name || note.heading || note.focus || "").trim();
  if (explicitTitle) return explicitTitle;

  const firstLine = getFirstLine(body || "");
  if (firstLine) return makeLongPreview(firstLine, 82);

  return fallback;
}

function getLearningEntryTags(entry) {
  const note = isPlainObject(entry) ? entry : { text: String(entry || "") };
  return Array.isArray(note.tags) ? note.tags : parseTags(String(note.tags || ""));
}

function getLearningEntrySource(entry, fallback = "Learning Log") {
  const source = String(entry.source || entry.origin || entry.from || "").trim();
  if (source) return source;

  const typeText = `${entry.type || ""} ${entry.category || ""} ${entry.section || ""}`.toLowerCase();
  if (typeText.includes("paste")) return "Paste Note";
  if (typeText.includes("import")) return "Import";
  if (typeText.includes("quick") || typeText.includes("capture")) return "Quick Capture";
  return fallback;
}

function getLearningEntryDateInfo(entry) {
  const note = isPlainObject(entry) ? entry : { text: String(entry || "") };
  const rawDate = ["createdAt", "updatedAt", "date", "timestamp", "savedAt"]
    .map((field) => note[field])
    .find((value) => String(value || "").trim());
  const parsedDate = parseLearningEntryDate(rawDate);

  if (!parsedDate) {
    return {
      displayValue: "",
      sortValue: "",
      dateKey: "",
      hasDate: false
    };
  }

  return {
    displayValue: String(rawDate || ""),
    sortValue: parsedDate.toISOString(),
    dateKey: getLocalDateKey(parsedDate),
    hasDate: true
  };
}

function parseLearningEntryDate(value) {
  const rawValue = String(value || "").trim();
  if (!rawValue) return null;

  if (/^\d{4}-\d{2}-\d{2}$/.test(rawValue)) {
    const [year, month, day] = rawValue.split("-").map(Number);
    return new Date(year, month - 1, day);
  }

  const parsed = new Date(rawValue);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

function getLocalDateKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function getStartOfLocalDay(date = new Date()) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function getStartOfCurrentWeek() {
  const today = getStartOfLocalDay(new Date());
  today.setDate(today.getDate() - today.getDay());
  return today;
}

function getStartOfCurrentMonth() {
  const today = new Date();
  return new Date(today.getFullYear(), today.getMonth(), 1);
}

function getLearningEntryDate(entry) {
  const parsedDate = parseLearningEntryDate(entry.sortDate || entry.date || "");
  return parsedDate ? getStartOfLocalDay(parsedDate) : null;
}

function isLearningEntryToday(entry) {
  return entry.dateKey && entry.dateKey === getLocalDateKey();
}

function isLearningEntryThisWeek(entry) {
  const date = getLearningEntryDate(entry);
  if (!date) return false;
  const start = getStartOfCurrentWeek();
  const end = new Date(start);
  end.setDate(start.getDate() + 7);
  return date >= start && date < end;
}

function isLearningEntryLast7Days(entry) {
  const date = getLearningEntryDate(entry);
  if (!date) return false;
  const start = getStartOfLocalDay(new Date());
  start.setDate(start.getDate() - 6);
  const end = getStartOfLocalDay(new Date());
  end.setDate(end.getDate() + 1);
  return date >= start && date < end;
}

function isLearningEntryThisMonth(entry) {
  const date = getLearningEntryDate(entry);
  if (!date) return false;
  const start = getStartOfCurrentMonth();
  const end = new Date(start.getFullYear(), start.getMonth() + 1, 1);
  return date >= start && date < end;
}

function isLearningEntryOlderOrUndated(entry) {
  return !entry.hasDate || !isLearningEntryThisMonth(entry);
}

function isLearningEntryFollowUp(entry) {
  const tags = getLearningEntryTopics(entry).map((tag) => tag.toLowerCase());
  const text = `${entry.status || ""} ${entry.followUp || ""} ${entry.title || ""} ${entry.body || ""}`.toLowerCase();
  const followUpTags = ["follow-up", "follow up", "revisit", "important", "research", "project", "codex", "idea"];
  return entry.pinned === true
    || Boolean(String(entry.status || entry.followUp || "").trim())
    || tags.some((tag) => followUpTags.includes(tag))
    || followUpTags.some((tag) => text.includes(tag));
}

function entryMatchesDailyLearningFilter(entry) {
  if (dailyLearningFilter === "today") return isLearningEntryToday(entry);
  if (dailyLearningFilter === "thisWeek") return isLearningEntryThisWeek(entry);
  if (dailyLearningFilter === "last7") return isLearningEntryLast7Days(entry);
  if (dailyLearningFilter === "thisMonth") return isLearningEntryThisMonth(entry);
  if (dailyLearningFilter === "older") return isLearningEntryOlderOrUndated(entry);
  if (dailyLearningFilter === "followups") return isLearningEntryFollowUp(entry);
  if (dailyLearningFilter === "quickCapture") return entry.source === "Quick Capture";
  if (dailyLearningFilter === "manual") return entry.source === "Manual";
  return true;
}

function getLearningEntrySearchText(entry) {
  return [
    entry.title,
    entry.body,
    entry.category,
    entry.source,
    entry.status,
    entry.followUp,
    entry.relatedProject,
    ...(Array.isArray(entry.tags) ? entry.tags : [])
  ].filter(Boolean).join(" ").toLowerCase();
}

function sortLearningEntriesNewest(first, second) {
  const firstTime = getComparableDateTime(first.sortDate);
  const secondTime = getComparableDateTime(second.sortDate);
  if (firstTime !== secondTime) return secondTime - firstTime;
  return first.title.localeCompare(second.title);
}

function sortLearningEntriesOldest(first, second) {
  const firstTime = getComparableDateTime(first.sortDate);
  const secondTime = getComparableDateTime(second.sortDate);
  if (firstTime !== secondTime) return firstTime - secondTime;
  return first.title.localeCompare(second.title);
}

function getLearningFilterCounts(entries = getUnifiedLearningEntries()) {
  return {
    all: entries.length,
    today: entries.filter(isLearningEntryToday).length,
    thisWeek: entries.filter(isLearningEntryThisWeek).length,
    last7: entries.filter(isLearningEntryLast7Days).length,
    thisMonth: entries.filter(isLearningEntryThisMonth).length,
    older: entries.filter(isLearningEntryOlderOrUndated).length,
    followups: entries.filter(isLearningEntryFollowUp).length,
    quickCapture: entries.filter((entry) => entry.source === "Quick Capture").length,
    manual: entries.filter((entry) => entry.source === "Manual").length
  };
}

function renderLearningEntrySections(entries) {
  if (dailyLearningFilter !== "all") {
    return renderLearningEntryGrid(entries);
  }

  const older = entries.filter(isLearningEntryOlderOrUndated);
  const current = entries.filter((entry) => !isLearningEntryOlderOrUndated(entry));
  return [
    renderLearningEntryGrid(current),
    renderLearningEntrySection("Older / Undated", older, "Older logs and entries without usable dates.")
  ].filter(Boolean).join("");
}

function renderLearningEntryGrid(entries) {
  if (!entries.length) return "";

  return `
    <div class="daily-learning-note-grid">
      ${entries.map(renderLearningEntryCardOrEditor).join("")}
    </div>
  `;
}

function renderLearningEntrySection(title, entries, description) {
  if (!entries.length) return "";

  return `
    <section class="daily-learning-log-group">
      <div class="daily-learning-group-head">
        <div>
          <strong>${escapeHTML(title)}</strong>
          <span>${escapeHTML(description)}</span>
        </div>
        <em>${entries.length}</em>
      </div>
      <div class="daily-learning-note-grid">
        ${entries.map(renderLearningEntryCardOrEditor).join("")}
      </div>
    </section>
  `;
}

function renderLearningEntryCardOrEditor(entry) {
  if (entry.kind === "dailyLog" && editingDailyLogId === entry.rawId) {
    const log = entry.raw;
    return `
      <article class="project-card daily-learning-note-card" data-daily-log-card="${escapeHTML(log.id)}">
        <div class="project-edit-grid">
          <label>
            Date
            <input name="editLogDate" type="date" value="${escapeHTML(log.date || "")}">
          </label>
          <label>
            Today's Focus
            <input name="editLogFocus" type="text" value="${escapeHTML(log.focus || "")}">
          </label>
          <label class="full-width">
            What I Learned
            <textarea name="editLogLearned" rows="3">${escapeHTML(log.learned || "")}</textarea>
          </label>
          <label class="full-width">
            What I Built
            <textarea name="editLogBuilt" rows="3">${escapeHTML(log.built || "")}</textarea>
          </label>
          <label class="full-width">
            What Confused Me
            <textarea name="editLogConfused" rows="3">${escapeHTML(log.confused || "")}</textarea>
          </label>
          <label class="full-width">
            What I Want to Remember
            <textarea name="editLogRemember" rows="3">${escapeHTML(log.remember || "")}</textarea>
          </label>
          <label class="full-width">
            Next Steps
            <textarea name="editLogNextSteps" rows="3">${escapeHTML(log.nextSteps || "")}</textarea>
          </label>
        </div>
        <div class="entry-meta">Added ${escapeHTML(log.createdAt || "No created date")}</div>
        <div class="entry-actions">
          <button class="save-edit-btn" data-save-daily-log-id="${escapeHTML(log.id)}">Save Log</button>
          <button class="cancel-edit-btn" data-cancel-daily-log-edit="true">Cancel</button>
        </div>
      </article>
    `;
  }

  return renderUnifiedLearningCard(entry);
}

function getActiveDailyLearningFilterLabel() {
  const labels = {
    older: "Older / Undated",
    followups: "Needs Follow-Up",
    quickCapture: "Quick Capture",
    manual: "Manual Logs"
  };
  return labels[dailyLearningFilter] || "Learning Logs";
}

function getLatestDailyLearningDate() {
  const values = getUnifiedLearningEntries().map((entry) => entry.sortDate || entry.date).filter(Boolean);
  return formatLatestActivityLabel(values) || "";
}

function renderDailyLearningFollowUps() {
  const target = document.querySelector("#dailyLearningFollowUpsList");
  if (!target) return;
  const followUps = getDailyLearningFollowUps();

  target.innerHTML = followUps.length
    ? followUps.slice(0, 12).map((item) => `
      <article class="daily-learning-followup-card" data-open-daily-learning-log="${escapeHTML(item.id)}">
        <span>${escapeHTML(item.source)}</span>
        <strong>${escapeHTML(item.title)}</strong>
        <p>${escapeHTML(item.preview)}</p>
      </article>
    `).join("")
    : `<div class="empty-state">Learning follow-ups will appear here when logs are marked important, pinned, or tagged for review.</div>`;
}

function getDailyLearningFollowUps() {
  return getUnifiedLearningEntries()
    .filter(isLearningEntryFollowUp)
    .map((entry) => ({
      id: entry.id,
      source: entry.source,
      title: entry.title,
      preview: makeLongPreview(entry.body, 150),
      createdAt: entry.sortDate
    }));
}

function renderDailyLearningTopics() {
  const target = document.querySelector("#dailyLearningTopicsList");
  if (!target) return;
  const topics = getDailyLearningTopics();

  target.innerHTML = topics.length
    ? topics.map((topic) => `<span><strong>${escapeHTML(topic.label)}</strong><em>${topic.count}</em></span>`).join("")
    : `<div class="empty-state">No tags or repeated topics found yet. Tags added to learning notes will appear here when available.</div>`;
}

function getDailyLearningTopics() {
  const topicCounts = {};
  const stopWords = new Set(["this", "that", "with", "from", "what", "when", "where", "about", "there", "their", "notes", "learned", "today", "quick", "note", "daily", "learning"]);
  const addTopic = (topic) => {
    const cleanTopic = String(topic || "").trim().toLowerCase();
    if (!cleanTopic || cleanTopic.length < 3 || stopWords.has(cleanTopic)) return;
    topicCounts[cleanTopic] = (topicCounts[cleanTopic] || 0) + 1;
  };

  getUnifiedLearningEntries().forEach((entry) => {
    getLearningEntryTopics(entry).forEach(addTopic);
    `${entry.title || ""} ${entry.body || ""}`.match(/\b[A-Za-z][A-Za-z0-9-]{3,}\b/g)?.slice(0, 12).forEach(addTopic);
  });

  return Object.entries(topicCounts)
    .filter(([, count]) => count > 1)
    .sort((first, second) => second[1] - first[1])
    .slice(0, 12)
    .map(([label, count]) => ({ label, count }));
}

function getLearningEntryTopics(entry) {
  return [
    ...(Array.isArray(entry.tags) ? entry.tags : []),
    entry.category,
    entry.status
  ].filter(Boolean);
}

function renderDailyLearningFilterBar() {
  const target = document.querySelector("#dailyLearningFilterBar");
  if (!target) return;
  const entries = getUnifiedLearningEntries();
  const counts = getLearningFilterCounts(entries);
  const filterButtons = [
    { value: "all", label: "Show All", count: counts.all },
    { value: "today", label: "Today", count: counts.today },
    { value: "thisWeek", label: "This Week", count: counts.thisWeek },
    { value: "last7", label: "Last 7 Days", count: counts.last7 },
    { value: "thisMonth", label: "This Month", count: counts.thisMonth },
    { value: "older", label: "Older / Undated", count: counts.older },
    counts.followups > 0 ? { value: "followups", label: "Needs Follow-Up", count: counts.followups } : null,
    counts.quickCapture > 0 ? { value: "quickCapture", label: "Quick Capture", count: counts.quickCapture } : null,
    counts.manual > 0 ? { value: "manual", label: "Manual Logs", count: counts.manual } : null
  ].filter(Boolean);

  target.innerHTML = `
    <div class="daily-learning-filter-buttons">
      ${filterButtons.map((filter) => `
        <button class="${dailyLearningFilter === filter.value ? "active" : ""}" data-learning-filter="${escapeHTML(filter.value)}" type="button">
          ${escapeHTML(filter.label)} <span>${filter.count}</span>
        </button>
      `).join("")}
    </div>
    <label class="daily-learning-search-label">
      Search
      <input data-learning-search type="search" value="${escapeHTML(dailyLearningSearch)}" placeholder="Search title, notes, tags, source">
    </label>
    <label>
      Sort
      <select data-learning-sort>
        <option value="newest" ${dailyLearningSort === "newest" ? "selected" : ""}>Newest first</option>
        <option value="oldest" ${dailyLearningSort === "oldest" ? "selected" : ""}>Oldest first</option>
        <option value="title" ${dailyLearningSort === "title" ? "selected" : ""}>Title A-Z</option>
      </select>
    </label>
  `;
}

function editDailyLearningSection(sectionKey) {
  const meta = getDailyLearningMeta(sectionKey);
  const title = prompt("Daily Learning section title", meta.title);
  if (title === null) return;
  const description = prompt("Daily Learning section description", meta.description);
  if (description === null) return;

  dailyLearningPanelMeta[sectionKey] = {
    title: title.trim() || meta.title,
    description: description.trim() || meta.description
  };
  saveDailyLearningPanelMeta();
  buildDailyLogPanel();
  renderDailyLogs();
  applyCollapseState();
}

function getComparableDateTime(value) {
  const date = new Date(value || "");
  return Number.isNaN(date.getTime()) ? 0 : date.getTime();
}

function getDailyLogPreview(log) {
  return [
    log.focus,
    log.learned,
    log.built,
    log.confused,
    log.remember,
    log.nextSteps
  ].filter(Boolean).join(" ");
}

function makeLongPreview(text, limit = 220) {
  const compactText = String(text || "").replace(/\s+/g, " ").trim();
  if (compactText.length <= limit) return compactText;
  return compactText.slice(0, limit).trim() + "...";
}

function isLongPreviewText(text, limit = 220) {
  return String(text || "").replace(/\s+/g, " ").trim().length > limit;
}

function renderRecentDailyLogSummary() {
  if (!recentDailyLog) {
    return;
  }

  if (appData.dailyLogs.length === 0) {
    recentDailyLog.classList.add("hidden");
    recentDailyLog.innerHTML = "";
    return;
  }

  const latestLog = [...appData.dailyLogs].sort((firstLog, secondLog) => {
    return secondLog.date.localeCompare(firstLog.date);
  })[0];

  recentDailyLog.classList.remove("hidden");
  recentDailyLog.innerHTML = `
    <div>
      <p class="eyebrow">Latest daily log</p>
      <h3>${formatDateForDisplay(latestLog.date)}</h3>
    </div>
    <div class="project-detail-grid">
      <div class="project-detail">
        <span>Focus</span>
        <p>${escapeHTML(latestLog.focus || "No focus recorded.")}</p>
      </div>
      <div class="project-detail">
        <span>Learned</span>
        <p>${escapeHTML(latestLog.learned || "No learning notes yet.")}</p>
      </div>
      <div class="project-detail full-width">
        <span>Next Steps</span>
        <p>${escapeHTML(latestLog.nextSteps || "No next steps yet.")}</p>
      </div>
    </div>
  `;
}

function renderProjectOptions(options, selectedValue) {
  return options.map((option) => {
    const selected = option === selectedValue ? "selected" : "";
    return `<option ${selected}>${option}</option>`;
  }).join("");
}

function renderDashboard() {
  setTextIfPresent("#projectCount", appData.projects.filter((project) => project.status === "Active").length);
  setTextIfPresent("#actionCount", appData.actions.filter((entry) => !entry.done).length);
  setTextIfPresent("#libraryCount", appData.library.length);
  focusInput.value = appData.focus;
  renderBackupReminder();
  renderCurrentMission();
  renderTodayAtGlance();
  renderDailyCommandBriefing();
  renderPriorityTasksPanel();
  renderProjectMomentum();
  renderFocusWorkspacePanels();
  renderFocusMode();
  renderRecentActivity();
  renderDailyNotes();
  renderRecentDailyLogSummary();
  renderRecentResourceSummary();
  renderEditableDashboardWidgets();
  renderDashboardTaskWidgets();
  renderDashboardActiveProjects();
  renderDashboardRecentKnowledge();
  renderVisibleMissionCard();
  renderVisibleTodayGlanceCard();
  renderDashboardCommandNavigation();
  renderCommandCenterStatusCard();
  renderDashboardFinancialSnapshot();
}

function setTextIfPresent(selector, value) {
  const target = document.querySelector(selector);
  if (target) {
    target.textContent = value;
  }
}

function renderDashboardCommandNavigation() {
  const panel = document.querySelector("#dashboardCommandNavigation");
  if (!panel) return;

  commandNavigationSettings = normalizeCommandNavigationSettings(commandNavigationSettings);
  const visibleShortcuts = getDashboardCommandNavigationShortcuts();
  const bodyMarkup = commandNavigationSettings.collapsed
    ? ""
    : `
      <p class="command-navigation-description">${escapeHTML(commandNavigationSettings.description)}</p>
      ${visibleShortcuts.length
        ? `<div class="command-tile-grid">${visibleShortcuts.map(renderCommandNavigationShortcut).join("")}</div>`
        : `<div class="empty-state">Command Navigation could not load saved shortcut settings. Reset to defaults to repair this panel.</div>`}
    `;

  panel.classList.toggle("is-collapsed", commandNavigationSettings.collapsed === true);
  panel.innerHTML = `
    <div class="v2-panel-head command-navigation-head">
      <div>
        <h3>${escapeHTML(commandNavigationSettings.title)}</h3>
        <span>${visibleShortcuts.length} visible</span>
      </div>
      <div class="command-navigation-actions">
        <button data-edit-command-navigation-meta="true" type="button">Edit</button>
        <button data-toggle-command-navigation="true" type="button">${commandNavigationSettings.collapsed ? "Expand" : "Collapse"}</button>
      </div>
    </div>
    ${bodyMarkup}
  `;
}

function getDashboardCommandNavigationShortcuts() {
  const catalog = getCommandNavigationShortcutCatalog();
  const byId = Object.fromEntries(catalog.map((shortcut) => [shortcut.configKey, shortcut]));

  return DEFAULT_COMMAND_NAVIGATION_IDS
    .map((id) => byId[id])
    .filter(Boolean);
}

function getCommandNavigationShortcutCatalog() {
  const launcherShortcuts = getAppLauncherModules()
    .filter((module) => !module.hidden)
    .map((module) => ({
      configKey: module.configKey,
      sectionKey: module.sectionKey,
      icon: module.icon,
      title: module.title,
      description: module.description,
      count: module.count,
      countLabel: module.countLabel,
      status: module.status,
      tone: module.tone,
      lastActivity: module.lastActivity,
      action: module.action,
      customId: module.customId
    }));

  const baseShortcuts = COMMAND_NAVIGATION_BASE_SHORTCUTS.map((shortcut) => {
    const runtime = getDefaultLauncherRuntime(shortcut);
    return {
      ...shortcut,
      count: runtime.count,
      status: runtime.status || shortcut.status,
      lastActivity: runtime.lastActivity
    };
  });

  return [...baseShortcuts, ...launcherShortcuts].filter((shortcut, index, shortcuts) => {
    return shortcut.configKey && shortcuts.findIndex((item) => item.configKey === shortcut.configKey) === index;
  });
}

function getCommandNavigationShortcuts() {
  const catalog = getCommandNavigationShortcutCatalog();
  const byId = Object.fromEntries(catalog.map((shortcut) => [shortcut.configKey, shortcut]));
  const orderedIds = [
    ...commandNavigationSettings.order,
    ...catalog.map((shortcut) => shortcut.configKey).filter((id) => !commandNavigationSettings.order.includes(id))
  ];

  return orderedIds
    .map((id) => byId[id])
    .filter(Boolean)
    .map(applyCommandNavigationOverride);
}

function applyCommandNavigationOverride(shortcut) {
  const override = isPlainObject(commandNavigationSettings.overrides[shortcut.configKey])
    ? commandNavigationSettings.overrides[shortcut.configKey]
    : {};

  return {
    ...shortcut,
    icon: typeof override.icon === "string" && override.icon.trim() ? override.icon.trim() : shortcut.icon,
    title: typeof override.title === "string" && override.title.trim() ? override.title.trim() : shortcut.title,
    description: typeof override.description === "string" && override.description.trim() ? override.description.trim() : shortcut.description
  };
}

function renderCommandNavigationShortcut(shortcut) {
  const toneClass = shortcut.tone ? ` ${escapeHTML(shortcut.tone)}` : "";
  const countText = typeof shortcut.count === "number" ? `${shortcut.count} ${shortcut.countLabel || "items"}` : shortcut.status || "";
  const actionAttribute = shortcut.customId
    ? `data-open-custom-module="${escapeHTML(shortcut.customId)}"`
    : `data-go-section="${escapeHTML(shortcut.sectionKey)}"`;

  return `
    <button class="command-tile command-shortcut-card${toneClass}" ${actionAttribute} type="button">
      <i>${escapeHTML(shortcut.icon || "□")}</i>
      <strong>${escapeHTML(shortcut.title)}</strong>
      <span>${escapeHTML(shortcut.description)}</span>
      <em>${escapeHTML(countText)}</em>
    </button>
  `;
}

function renderCommandNavigationCustomizer(shortcuts) {
  const shortcutIds = shortcuts.map((shortcut) => shortcut.configKey);

  return `
    <div class="command-navigation-customizer">
      <div class="command-navigation-customizer-head">
        <strong>Customize shortcuts</strong>
        <button class="secondary-btn" data-reset-command-navigation="true" type="button">Reset to defaults</button>
      </div>
      <div class="command-navigation-editor-list">
        ${shortcuts.map((shortcut) => {
          const isVisible = !commandNavigationSettings.hidden[shortcut.configKey];
          const currentIndex = commandNavigationSettings.order.indexOf(shortcut.configKey);
          const canMoveUp = currentIndex > 0;
          const canMoveDown = currentIndex >= 0 && currentIndex < commandNavigationSettings.order.length - 1;
          return `
            <article class="command-navigation-editor-row">
              <label>
                <input data-toggle-command-shortcut="${escapeHTML(shortcut.configKey)}" type="checkbox" ${isVisible ? "checked" : ""}>
                <span><i>${escapeHTML(shortcut.icon || "□")}</i><strong>${escapeHTML(shortcut.title)}</strong><small>${escapeHTML(shortcut.description)}</small></span>
              </label>
              <div>
                <button data-move-command-shortcut="${escapeHTML(shortcut.configKey)}" data-move-direction="up" ${canMoveUp ? "" : "disabled"} type="button">Up</button>
                <button data-move-command-shortcut="${escapeHTML(shortcut.configKey)}" data-move-direction="down" ${canMoveDown ? "" : "disabled"} type="button">Down</button>
                <button data-edit-command-shortcut="${escapeHTML(shortcut.configKey)}" type="button">Rename</button>
              </div>
            </article>
          `;
        }).join("")}
      </div>
      ${shortcutIds.length ? "" : `<div class="empty-state">No existing modules are available to add as shortcuts.</div>`}
    </div>
  `;
}

function toggleCommandNavigationPanel() {
  commandNavigationSettings.collapsed = !commandNavigationSettings.collapsed;
  saveCommandNavigationSettings();
  renderDashboardCommandNavigation();
}

function editCommandNavigationMeta() {
  const title = prompt("Command Navigation title", commandNavigationSettings.title || "Command Navigation");
  if (title === null) return;
  const description = prompt("Command Navigation description", commandNavigationSettings.description || "");
  if (description === null) return;

  commandNavigationSettings.title = title.trim() || "Command Navigation";
  commandNavigationSettings.description = description.trim() || "Dashboard shortcuts for the modules and actions that matter right now.";
  saveCommandNavigationSettings();
  renderDashboardCommandNavigation();
}

function toggleCommandNavigationShortcut(shortcutId, visible) {
  const catalogIds = getCommandNavigationShortcutCatalog().map((shortcut) => shortcut.configKey);
  if (!catalogIds.includes(shortcutId)) return;

  if (!commandNavigationSettings.order.includes(shortcutId)) {
    commandNavigationSettings.order.push(shortcutId);
  }
  commandNavigationSettings.hidden[shortcutId] = visible !== true;
  saveCommandNavigationSettings();
  renderDashboardCommandNavigation();
}

function moveCommandNavigationShortcut(shortcutId, direction) {
  if (!commandNavigationSettings.order.includes(shortcutId)) {
    commandNavigationSettings.order.push(shortcutId);
  }
  const currentIndex = commandNavigationSettings.order.indexOf(shortcutId);
  const nextIndex = direction === "up" ? currentIndex - 1 : currentIndex + 1;
  if (nextIndex < 0 || nextIndex >= commandNavigationSettings.order.length) return;

  const nextOrder = [...commandNavigationSettings.order];
  [nextOrder[currentIndex], nextOrder[nextIndex]] = [nextOrder[nextIndex], nextOrder[currentIndex]];
  commandNavigationSettings.order = nextOrder;
  saveCommandNavigationSettings();
  renderDashboardCommandNavigation();
}

function editCommandNavigationShortcut(shortcutId) {
  const shortcut = getCommandNavigationShortcuts().find((item) => item.configKey === shortcutId);
  if (!shortcut) return;

  const title = prompt("Shortcut label", shortcut.title || "");
  if (title === null) return;
  const description = prompt("Shortcut description", shortcut.description || "");
  if (description === null) return;
  const icon = prompt("Shortcut icon", shortcut.icon || "");
  if (icon === null) return;

  commandNavigationSettings.overrides[shortcutId] = {
    title: title.trim(),
    description: description.trim(),
    icon: icon.trim()
  };
  saveCommandNavigationSettings();
  renderDashboardCommandNavigation();
}

function resetCommandNavigationSettings() {
  commandNavigationSettings = getDefaultCommandNavigationSettings();
  commandNavigationCustomizeMode = false;
  saveCommandNavigationSettings();
  renderDashboardCommandNavigation();
}

function renderVisibleMissionCard() {
  const missionCard = document.querySelector(".mission-card");

  if (!missionCard) {
    return;
  }

  const mission = appData.currentMission || createDefaultMission();

  missionCard.innerHTML = `
    <div class="v2-card-title"><span>◎</span><strong>Current Mission</strong><button class="widget-inline-btn" id="editVisibleMissionBtn" type="button">Edit</button></div>
    <p class="mission-copy">${escapeHTML(mission.activeProject || "Set the active mission you want to resume.")}</p>
    <div class="metric-line"><span>Mission Status</span><strong>${appData.actions.filter((task) => task.done).length} done</strong></div>
    <div class="v2-progress"><i style="width:${getActionCompletionPercent()}%"></i></div>
    <div class="mission-meta"><span>Last Active Step</span><strong>${escapeHTML(mission.lastActiveStep || "No last step saved.")}</strong></div>
    <div class="mission-meta"><span>Next Recommended Action</span><strong>${escapeHTML(mission.nextRecommendedAction || "No next action saved.")}</strong></div>
    <div class="mission-meta"><span>Reminder</span><strong>${escapeHTML(mission.reminders || "No reminder saved.")}</strong></div>
  `;
}

function renderVisibleTodayGlanceCard() {
  const glanceCard = document.querySelector(".glance-card");

  if (!glanceCard) {
    return;
  }

  const todayScheduleCount = getTodayScheduleItems().length;
  const currentMonthNet = getMoneyMonthMetrics(getLocalMonthValue()).net;

  glanceCard.innerHTML = `
    <div class="v2-card-title"><span>▣</span><strong>Today at a Glance</strong></div>
    <div class="glance-row"><span>☑</span><strong>${appData.actions.filter((task) => !task.done).length}</strong><em>Open Tasks</em></div>
    <div class="glance-row"><span>▧</span><strong>${appData.projects.filter((project) => project.status === "Active").length}</strong><em>Active Projects</em></div>
    <div class="glance-row"><span>□</span><strong>${todayScheduleCount}</strong><em>Scheduled Today</em></div>
    <div class="glance-row"><span>$</span><strong>${escapeHTML(formatSignedMoney(currentMonthNet))}</strong><em>Monthly Net</em></div>
  `;
}

function renderCommandCenterStatusCard() {
  const card = document.querySelector("#commandCenterStatusCard");

  if (!card) {
    return;
  }

  const statusItems = getCommandCenterStatusItems();
  const bodyMarkup = dashboardStatusMeta.collapsed
    ? ""
    : `
      <p class="command-status-description">${escapeHTML(dashboardStatusMeta.description)}</p>
      <div class="command-status-grid">
        ${statusItems.map(renderCommandStatusItem).join("")}
      </div>
    `;

  card.classList.toggle("is-collapsed", dashboardStatusMeta.collapsed === true);
  card.innerHTML = `
    <div class="v2-card-title">
      <span>⌁</span>
      <strong>${escapeHTML(dashboardStatusMeta.title)}</strong>
      <div class="command-status-actions">
        <button class="widget-inline-btn" data-edit-dashboard-status="true" type="button">Edit</button>
        <button class="widget-inline-btn" data-toggle-dashboard-status="true" type="button">${dashboardStatusMeta.collapsed ? "Expand" : "Collapse"}</button>
      </div>
    </div>
    ${bodyMarkup}
  `;
}

function getCommandCenterStatusItems() {
  const today = getLocalDateValue();
  const todayScheduleItems = scheduleItems.filter((item) => item.date === today && !item.done);
  const overdueScheduleItems = scheduleItems.filter((item) => !item.done && item.date < today);
  const quickCaptureCount = getRecentQuickCaptureCount();
  const moneyMetrics = getMoneyMonthMetrics(getLocalMonthValue());
  const billsDueSoon = getBillsDueSoon();
  const latestLibraryActivity = getLatestLibraryActivityLabel();

  return [
    {
      icon: "□",
      label: "Today Schedule",
      value: String(todayScheduleItems.length),
      detail: todayScheduleItems.length ? todayScheduleItems.slice(0, 2).map(formatScheduleSummary).join(" · ") : "No schedule items due today.",
      section: "scheduler",
      tone: todayScheduleItems.length ? "cyan" : "muted"
    },
    {
      icon: "!",
      label: "Overdue Schedule",
      value: String(overdueScheduleItems.length),
      detail: overdueScheduleItems.length ? `${overdueScheduleItems.length} unfinished item${overdueScheduleItems.length === 1 ? "" : "s"} before today.` : "No overdue schedule items.",
      section: "scheduler",
      tone: overdueScheduleItems.length ? "red" : "green"
    },
    {
      icon: "☑",
      label: "Next Actions",
      value: String(appData.actions.filter((task) => !task.done).length),
      detail: "Open action queue.",
      section: "actions",
      tone: "cyan"
    },
    {
      icon: "▧",
      label: "Active Projects",
      value: String(appData.projects.filter((project) => project.status === "Active").length),
      detail: "Projects currently marked Active.",
      section: "projects",
      tone: "green"
    },
    {
      icon: "▤",
      label: "Recent Captures",
      value: String(quickCaptureCount),
      detail: quickCaptureCount ? "Captures saved in the last 7 days." : "No Quick Capture saves in the last 7 days.",
      section: "quickCapture",
      tone: quickCaptureCount ? "purple" : "muted"
    },
    {
      icon: "$",
      label: "Monthly Net",
      value: formatSignedMoney(moneyMetrics.net),
      detail: `${formatMoney(moneyMetrics.income)} in · ${formatMoney(moneyMetrics.expenses)} out.`,
      section: "moneyTracker",
      tone: moneyMetrics.net >= 0 ? "green" : "red"
    },
    {
      icon: "◷",
      label: "Bills Due Soon",
      value: String(billsDueSoon.length),
      detail: billsDueSoon.length ? billsDueSoon.slice(0, 2).map((bill) => bill.name).join(" · ") : "No bills due in the next 7 days.",
      section: "moneyTracker",
      tone: billsDueSoon.length ? "amber" : "green"
    },
    {
      icon: "▰",
      label: "Library Activity",
      value: latestLibraryActivity.value,
      detail: latestLibraryActivity.detail,
      section: latestLibraryActivity.section,
      tone: latestLibraryActivity.value === "None" ? "muted" : "cyan"
    }
  ];
}

function renderCommandStatusItem(item) {
  return `
    <button class="command-status-item ${escapeHTML(item.tone)}" data-go-section="${escapeHTML(item.section)}" type="button">
      <i>${escapeHTML(item.icon)}</i>
      <span>${escapeHTML(item.label)}</span>
      <strong>${escapeHTML(item.value)}</strong>
      <em>${escapeHTML(item.detail)}</em>
    </button>
  `;
}

function renderDashboardFinancialSnapshot() {
  const card = document.querySelector("#dashboardFinancialSnapshot");

  if (!card) {
    return;
  }

  const hasMoneyData = moneyEntries.length || moneyBills.length || moneyGoals.length || moneyBudgets.length;
  const bodyMarkup = dashboardFinancialMeta.collapsed
    ? ""
    : hasMoneyData
      ? renderDashboardFinancialSnapshotBody()
      : `
        <p class="financial-snapshot-description">${escapeHTML(dashboardFinancialMeta.description)}</p>
        <div class="empty-state">No financial data yet. Add income, expenses, bills, or goals in Money Tracker.</div>
        <button class="financial-open-btn" data-go-section="moneyTracker" type="button">Open Money Tracker</button>
      `;

  card.classList.toggle("is-collapsed", dashboardFinancialMeta.collapsed === true);
  card.innerHTML = `
    <div class="v2-card-title">
      <span>$</span>
      <strong>${escapeHTML(dashboardFinancialMeta.title)}</strong>
      <div class="command-status-actions">
        <button class="widget-inline-btn" data-edit-dashboard-financial="true" type="button">Edit</button>
        <button class="widget-inline-btn" data-toggle-dashboard-financial="true" type="button">${dashboardFinancialMeta.collapsed ? "Expand" : "Collapse"}</button>
      </div>
    </div>
    ${bodyMarkup}
  `;
}

function renderDashboardFinancialSnapshotBody() {
  const monthValue = getLocalMonthValue();
  const metrics = getMoneyMonthMetrics(monthValue);
  const billsDueSoon = getBillsDueSoon();
  const maxFlow = Math.max(metrics.income, metrics.expenses, 1);
  const incomeWidth = Math.max(4, Math.round((metrics.income / maxFlow) * 100));
  const expenseWidth = Math.max(4, Math.round((metrics.expenses / maxFlow) * 100));
  const netTone = metrics.net >= 0 ? "good" : "attention";
  const snapshotItems = [
    { label: "Income", value: formatMoney(metrics.income), tone: "good" },
    { label: "Expenses", value: formatMoney(metrics.expenses), tone: metrics.expenses ? "attention" : "muted" },
    { label: "Net", value: formatSignedMoney(metrics.net), tone: netTone },
    { label: "Bills Soon", value: String(billsDueSoon.length), tone: billsDueSoon.length ? "warning" : "good" },
    { label: "Project Spend", value: formatMoney(metrics.projectSpend), tone: metrics.projectSpend ? "project" : "muted" }
  ];

  return `
    <p class="financial-snapshot-description">${escapeHTML(dashboardFinancialMeta.description)}</p>
    <div class="financial-mini-grid">
      ${snapshotItems.map((item) => `
        <span class="${escapeHTML(item.tone)}">
          <em>${escapeHTML(item.label)}</em>
          <strong>${escapeHTML(item.value)}</strong>
        </span>
      `).join("")}
    </div>
    <div class="financial-flow-mini" aria-label="Income versus expenses for this month">
      <div><span>Income</span><i><b class="income" style="width:${incomeWidth}%"></b></i></div>
      <div><span>Expenses</span><i><b class="expense" style="width:${expenseWidth}%"></b></i></div>
    </div>
    <div class="financial-snapshot-foot">
      <span>${escapeHTML(formatMonthLabel(monthValue))}</span>
      <button data-go-section="moneyTracker" type="button">Open Money Tracker</button>
    </div>
  `;
}

function toggleDashboardFinancialSnapshot() {
  dashboardFinancialMeta.collapsed = !dashboardFinancialMeta.collapsed;
  saveDashboardFinancialMeta();
  renderDashboardFinancialSnapshot();
}

function editDashboardFinancialSnapshot() {
  const title = prompt("Financial section title", dashboardFinancialMeta.title || "Financial Snapshot");
  if (title === null) return;

  const description = prompt("Financial section description", dashboardFinancialMeta.description || "");
  if (description === null) return;

  dashboardFinancialMeta.title = title.trim() || "Financial Snapshot";
  dashboardFinancialMeta.description = description.trim() || "This month’s income, expenses, bills, and project spend from Money Tracker.";
  saveDashboardFinancialMeta();
  renderDashboardFinancialSnapshot();
}

function getRecentQuickCaptureCount() {
  const sevenDaysAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;

  return (appData.captureHistory || []).filter((capture) => {
    const createdAt = new Date(capture.createdAt || 0).getTime();
    return Number.isFinite(createdAt) && createdAt >= sevenDaysAgo;
  }).length;
}

function getLatestLibraryActivityLabel() {
  const candidates = [
    ...appData.library.map((entry) => ({ section: "library", title: getFirstLine(entry.text), createdAt: entry.createdAt })),
    ...appData.archiveLibrary.map((entry) => ({ section: "archiveLibrary", title: entry.title || getFirstLine(entry.text), createdAt: entry.createdAt }))
  ].filter((item) => item.createdAt);

  if (!candidates.length) {
    return { value: "None", detail: "No Library or Prompt Library activity yet.", section: "library" };
  }

  const latest = candidates.sort((first, second) => compareDates(second.createdAt, first.createdAt))[0];
  return {
    value: latest.section === "library" ? "Prompt" : "Library",
    detail: latest.title || "Latest saved item.",
    section: latest.section
  };
}

function toggleDashboardStatusCard() {
  dashboardStatusMeta.collapsed = !dashboardStatusMeta.collapsed;
  saveDashboardStatusMeta();
  renderCommandCenterStatusCard();
}

function editDashboardStatusCard() {
  const title = prompt("Status section title", dashboardStatusMeta.title || "Command Center Status");
  if (title === null) return;

  const description = prompt("Status section description", dashboardStatusMeta.description || "");
  if (description === null) return;

  dashboardStatusMeta.title = title.trim() || "Command Center Status";
  dashboardStatusMeta.description = description.trim() || "Live summary from Scheduler, Projects, Quick Capture, Money Tracker, and Library.";
  saveDashboardStatusMeta();
  renderCommandCenterStatusCard();
}

function editVisibleMission() {
  const mission = appData.currentMission || createDefaultMission();
  const activeProject = prompt("Current active project / mission", mission.activeProject || "");
  if (activeProject === null) return;

  const lastActiveStep = prompt("Last active step", mission.lastActiveStep || "");
  if (lastActiveStep === null) return;

  const nextRecommendedAction = prompt("Next recommended action", mission.nextRecommendedAction || "");
  if (nextRecommendedAction === null) return;

  const reminders = prompt("Reminder / context", mission.reminders || "");
  if (reminders === null) return;

  appData.currentMission = {
    activeProject: activeProject.trim(),
    lastActiveStep: lastActiveStep.trim(),
    nextRecommendedAction: nextRecommendedAction.trim(),
    reminders: reminders.trim()
  };

  saveData();
  renderAll();
  showToast("Current Mission saved.");
}

function renderEditableDashboardWidgets() {
  renderDashboardWidgetList("reminders", "#dashboardRemindersList");
  renderDashboardWidgetList("weekFocus", "#dashboardWeekFocusList");
}

function renderDashboardTaskWidgets() {
  renderDashboardNextActionsList();
  renderDashboardActiveQueue();
}

function renderDashboardActiveProjects() {
  const list = document.querySelector("#dashboardActiveProjectsList");

  if (!list) {
    return;
  }

  const projects = [...appData.projects]
    .filter((project) => project.status === "Active")
    .sort((firstProject, secondProject) => {
      return comparePriority(firstProject.priority, secondProject.priority)
        || compareDates(secondProject.createdAt, firstProject.createdAt);
    })
    .slice(0, 5);

  list.innerHTML = projects.length
    ? projects.map(renderDashboardActiveProjectItem).join("")
    : `<li class="widget-empty">No active projects yet. Mark a project Active to keep it visible here.</li>`;
}

function renderDashboardActiveProjectItem(project) {
  const nextAction = project.nextAction || project.description || project.notes || "No next action saved yet.";
  const progressCount = Array.isArray(project.progressLogs) ? project.progressLogs.length : 0;

  return `
    <li class="dashboard-brief-item">
      <span class="dashboard-brief-copy">
        <strong>${escapeHTML(project.name || "Untitled Project")}</strong>
        <small>
          <em class="dashboard-chip project">${escapeHTML(project.priority || "Active")}</em>
          ${progressCount ? `<em class="dashboard-chip muted">${progressCount} log${progressCount === 1 ? "" : "s"}</em>` : ""}
        </small>
        <p>${escapeHTML(nextAction)}</p>
      </span>
      <button class="widget-inline-btn" data-go-section="projects" type="button">Open</button>
    </li>
  `;
}

function renderDashboardRecentKnowledge() {
  const list = document.querySelector("#dashboardRecentKnowledgeList");

  if (!list) {
    return;
  }

  const items = getDashboardRecentKnowledgeItems().slice(0, 5);

  list.innerHTML = items.length
    ? items.map(renderDashboardKnowledgeItem).join("")
    : `<li class="widget-empty">No recent notes or learning logs yet. Save a note through Quick Capture or Daily Learning.</li>`;
}

function getDashboardRecentKnowledgeItems() {
  return [
    ...appData.dailyLogs.map((log) => createDashboardKnowledgeItem(
      formatDateForDisplay(log.date),
      log.learned || log.remember || log.nextSteps || log.focus,
      "Daily Learning",
      "dailyLog",
      log.createdAt || log.date
    )),
    ...appData.dailyNotes.map((note) => createDashboardKnowledgeItem(
      note.title || "Daily Note",
      note.body,
      "Daily Note",
      "dailyLog",
      note.createdAt
    )),
    ...appData.archiveLibrary.map((entry) => createDashboardKnowledgeItem(
      entry.title || getFirstLine(entry.text),
      entry.body || entry.text,
      "Library",
      "archiveLibrary",
      entry.createdAt
    )),
    ...appData.library.map((entry) => createDashboardKnowledgeItem(
      getFirstLine(entry.text),
      entry.text,
      "Prompt Library",
      "library",
      entry.createdAt
    )),
    ...getRecentCaptureHistory(4).map((capture) => createDashboardKnowledgeItem(
      capture.title,
      capture.bodyPreview || capture.details,
      "Quick Capture",
      "quickCapture",
      capture.createdAt
    ))
  ].filter((item) => item.title || item.preview).sort((firstItem, secondItem) => compareDates(secondItem.createdAt, firstItem.createdAt));
}

function createDashboardKnowledgeItem(title, preview, source, section, createdAt) {
  return {
    title: title || "Untitled",
    preview: makeSnippet(preview || "No details saved yet."),
    source,
    section,
    createdAt: createdAt || ""
  };
}

function renderDashboardKnowledgeItem(item) {
  return `
    <li class="dashboard-brief-item">
      <span class="dashboard-brief-copy">
        <strong>${escapeHTML(item.title)}</strong>
        <small><em class="dashboard-chip source">${escapeHTML(item.source)}</em></small>
        <p>${escapeHTML(item.preview)}</p>
      </span>
      <button class="widget-inline-btn" data-go-section="${escapeHTML(item.section)}" type="button">Open</button>
    </li>
  `;
}

function getDashboardOpenTasks() {
  return appData.actions
    .filter((task) => !task.done)
    .sort((firstTask, secondTask) => {
      return compareTaskDueDates(firstTask, secondTask)
        || comparePriority(firstTask.priority, secondTask.priority)
        || compareDates(secondTask.createdAt, firstTask.createdAt);
    });
}

function renderDashboardNextActionsList() {
  const list = document.querySelector("#dashboardNextActionsList");

  if (!list) {
    return;
  }

  renderDashboardQueuePanelHeader("nextActions");
  const panel = list.closest(".v2-panel");
  if (panel) panel.classList.toggle("is-collapsed", dashboardQueueMeta.nextActions.collapsed === true);

  if (dashboardQueueMeta.nextActions.collapsed) {
    list.innerHTML = "";
    return;
  }

  const tasks = getDashboardOpenTasks().slice(0, 5);

  list.innerHTML = tasks.length
    ? tasks.map(renderDashboardNextActionItem).join("")
    : `<li class="widget-empty">No next actions yet. Add one through Next Actions or Quick Capture.</li>`;
}

function renderDashboardActiveQueue() {
  const list = document.querySelector("#dashboardActiveQueueList");

  if (!list) {
    return;
  }

  renderDashboardQueuePanelHeader("activeQueue");
  const panel = list.closest(".v2-panel");
  if (panel) panel.classList.toggle("is-collapsed", dashboardQueueMeta.activeQueue.collapsed === true);

  if (dashboardQueueMeta.activeQueue.collapsed) {
    list.innerHTML = "";
    return;
  }

  const queueItems = getDashboardActiveQueueItems().slice(0, 8);

  list.innerHTML = queueItems.length
    ? queueItems.map(renderDashboardQueueItem).join("")
    : `<li class="widget-empty">Active Queue will fill as you add scheduled work, tasks, projects, captures, or Codex items.</li>`;
}

function renderDashboardQueuePanelHeader(sectionKey) {
  const listId = sectionKey === "nextActions" ? "#dashboardNextActionsList" : "#dashboardActiveQueueList";
  const list = document.querySelector(listId);
  const panel = list ? list.closest(".v2-panel") : null;
  const header = panel ? panel.querySelector(".v2-panel-head") : null;
  const meta = dashboardQueueMeta[sectionKey];

  if (!header || !meta) {
    return;
  }

  header.innerHTML = `
    <div>
      <h3>${escapeHTML(meta.title)}</h3>
      <p>${escapeHTML(meta.description)}</p>
    </div>
    <div class="dashboard-panel-tools">
      ${sectionKey === "activeQueue" ? `<button data-go-section="actions" type="button">Open Queue</button>` : ""}
      <button data-edit-dashboard-queue-section="${escapeHTML(sectionKey)}" type="button">Edit</button>
      <button data-toggle-dashboard-queue-section="${escapeHTML(sectionKey)}" type="button">${meta.collapsed ? "Expand" : "Collapse"}</button>
    </div>
  `;
}

function renderDashboardNextActionItem(task) {
  const dueStatus = getTaskDueStatus(task);
  const notes = String(task.notes || "").trim();
  const preview = truncateText(notes, 180);
  const isExpanded = expandedDashboardActionNotes[task.id] === true;
  const hasLongNotes = notes.length > preview.length;
  const notesText = isExpanded || !hasLongNotes ? notes : preview;
  const tagText = Array.isArray(task.tags) && task.tags.length ? task.tags.slice(0, 3).join(", ") : "";

  return `
    <li class="dashboard-action-item ${task.done ? "is-done" : ""}">
      <input type="checkbox" data-matrix-done-id="${escapeHTML(task.id)}" ${task.done ? "checked" : ""} aria-label="Mark ${escapeHTML(task.title)} done">
      <span class="dashboard-action-copy">
        <strong>${escapeHTML(task.title)}</strong>
        <small>
          <em class="dashboard-chip ${getTaskPriorityTone(task.priority)}">${escapeHTML(task.priority || "Medium")}</em>
          ${dueStatus ? `<em class="dashboard-chip ${escapeHTML(dueStatus.tone)}">${escapeHTML(dueStatus.label)}</em>` : ""}
          ${task.relatedProject ? `<em class="dashboard-chip project">${escapeHTML(task.relatedProject)}</em>` : ""}
          ${tagText ? `<em class="dashboard-chip muted">${escapeHTML(tagText)}</em>` : ""}
        </small>
        ${notesText ? `<p>${escapeHTML(notesText)}</p>` : ""}
        ${hasLongNotes ? `<button class="dashboard-read-more" data-toggle-action-note="${escapeHTML(task.id)}" type="button">${isExpanded ? "Show less" : "Keep reading"}</button>` : ""}
      </span>
      <button class="widget-inline-btn" data-edit-dashboard-task-id="${escapeHTML(task.id)}" type="button">Edit</button>
    </li>
  `;
}

function getDashboardActiveQueueItems() {
  const today = getLocalDateValue();
  const items = [];

  scheduleItems.filter((item) => !item.done && item.date === today).forEach((item) => {
    items.push(createDashboardQueueItem(item.title, "Scheduler", "Due Today", "today", "scheduler", item.relatedProject, item.startTime || item.date, 1));
  });

  scheduleItems.filter((item) => !item.done && item.date < today).forEach((item) => {
    items.push(createDashboardQueueItem(item.title, "Scheduler", "Overdue", "overdue", "scheduler", item.relatedProject, item.date, 0));
  });

  appData.actions.filter((task) => !task.done && task.priority === "High").forEach((task) => {
    items.push(createDashboardQueueItem(task.title, "Next Actions", "High Priority", "high", "actions", task.relatedProject, task.dueDate || task.createdAt, 2));
  });

  appData.projects.filter((project) => project.status === "Active").slice(0, 4).forEach((project) => {
    items.push(createDashboardQueueItem(project.name, "Project", project.priority || "Active", "project", "projects", project.name, project.nextAction, 4));
  });

  getRecentCaptureHistory(4).forEach((capture) => {
    items.push(createDashboardQueueItem(capture.title, "Quick Capture", capture.intent || "Capture", "capture", "quickCapture", "", capture.createdAt, 5));
  });

  getBillsDueSoon().forEach((bill) => {
    items.push(createDashboardQueueItem(bill.name, "Money", "Bill Due", "money", "moneyTracker", "", bill.dueDate, 2));
  });

  return items.sort((first, second) => {
    return first.rank - second.rank
      || String(first.detail || "").localeCompare(String(second.detail || ""));
  });
}

function createDashboardQueueItem(title, source, status, tone, section, relatedProject, detail, rank) {
  return {
    title: title || "Untitled",
    source,
    status,
    tone,
    section,
    relatedProject: relatedProject || "",
    detail: detail || "",
    rank
  };
}

function renderDashboardQueueItem(item) {
  return `
    <li class="dashboard-queue-item">
      <span class="dashboard-queue-copy">
        <strong>${escapeHTML(item.title)}</strong>
        <small>
          <em class="dashboard-chip source">${escapeHTML(item.source)}</em>
          <em class="dashboard-chip ${escapeHTML(item.tone)}">${escapeHTML(item.status)}</em>
          ${item.relatedProject ? `<em class="dashboard-chip project">${escapeHTML(item.relatedProject)}</em>` : ""}
        </small>
        ${item.detail ? `<p>${escapeHTML(String(item.detail))}</p>` : ""}
      </span>
      <button class="widget-inline-btn" data-go-section="${escapeHTML(item.section)}" type="button">Open</button>
    </li>
  `;
}

function getTaskDueStatus(task) {
  if (!task.dueDate) {
    return null;
  }

  const today = getLocalDateValue();

  if (task.dueDate < today) {
    return { label: "Overdue", tone: "overdue" };
  }

  if (task.dueDate === today) {
    return { label: "Due Today", tone: "today" };
  }

  return { label: formatDateForDisplay(task.dueDate), tone: "muted" };
}

function getTaskPriorityTone(priority) {
  if (priority === "High") {
    return "red";
  }

  if (priority === "Low") {
    return "blue";
  }

  return "amber";
}

function renderDashboardWidgetList(widgetKey, selector) {
  const list = document.querySelector(selector);

  if (!list) {
    return;
  }

  const items = dashboardWidgets[widgetKey] || [];

  if (widgetKey === "weekFocus") {
    const countTarget = document.querySelector("#dashboardWeekFocusCount");
    if (countTarget) {
      countTarget.textContent = `${items.length} item${items.length === 1 ? "" : "s"}`;
    }
  }

  if (widgetKey === "reminders") {
    list.innerHTML = items.length
      ? renderDashboardReminderPreview(items)
      : `<li class="widget-empty">No saved reminders yet. Use Add or Quick Capture to save one.</li>`;
    return;
  }

  list.innerHTML = items.length
    ? items.map((item) => `
      <li>
        <b class="dot ${escapeHTML(item.tone || "green")}"></b>
        <span>${escapeHTML(item.title)}${item.detail ? `<small>${escapeHTML(item.detail)}</small>` : ""}</span>
        <button class="widget-inline-btn" data-edit-widget-item="${escapeHTML(widgetKey)}" data-widget-item-id="${escapeHTML(item.id)}" type="button">Edit</button>
        <button class="widget-inline-btn danger" data-delete-widget-item="${escapeHTML(widgetKey)}" data-widget-item-id="${escapeHTML(item.id)}" type="button">×</button>
      </li>
    `).join("")
    : `<li class="widget-empty">No saved items yet. Use Add to customize this widget.</li>`;
}

function renderDashboardReminderPreview(items) {
  const sortedItems = getSortedDashboardReminders(items);
  const visibleItems = showAllDashboardReminders ? sortedItems : sortedItems.slice(0, 5);
  const hiddenCount = Math.max(0, sortedItems.length - visibleItems.length);

  return `
    ${visibleItems.map(renderDashboardReminderItem).join("")}
    ${sortedItems.length > 5 ? `
      <li class="dashboard-reminder-more">
        <span>${showAllDashboardReminders ? `${sortedItems.length} reminders shown` : `${hiddenCount} more reminder${hiddenCount === 1 ? "" : "s"} saved`}</span>
        <button class="widget-inline-btn" data-toggle-dashboard-reminders="true" type="button">${showAllDashboardReminders ? "Show Top 5" : `Show ${hiddenCount} More`}</button>
      </li>
    ` : ""}
  `;
}

function getSortedDashboardReminders(items) {
  return [...items].sort((firstItem, secondItem) => {
    const firstRank = getDashboardReminderSortRank(firstItem);
    const secondRank = getDashboardReminderSortRank(secondItem);
    return firstRank.group - secondRank.group
      || firstRank.time - secondRank.time
      || compareDates(firstItem.createdAt, secondItem.createdAt);
  });
}

function getDashboardReminderSortRank(item) {
  const reminderDate = getDashboardReminderDate(item);
  const today = new Date(getLocalDateValue()).getTime();

  if (reminderDate) {
    const reminderTime = reminderDate.getTime();
    return {
      group: reminderTime < today ? 0 : 1,
      time: reminderTime
    };
  }

  return {
    group: 2,
    time: new Date(item.createdAt || 0).getTime() || Number.MAX_SAFE_INTEGER
  };
}

function getDashboardReminderDate(item) {
  const text = `${item.title || ""} ${item.detail || ""}`.toLowerCase();
  const today = new Date(getLocalDateValue());
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);

  if (text.includes("today")) return today;
  if (text.includes("tomorrow")) return tomorrow;

  const isoMatch = text.match(/\b(\d{4}-\d{2}-\d{2})\b/);
  if (isoMatch) {
    const parsed = new Date(`${isoMatch[1]}T00:00:00`);
    return Number.isNaN(parsed.getTime()) ? null : parsed;
  }

  const slashMatch = text.match(/\b(\d{1,2})\/(\d{1,2})(?:\/(\d{2,4}))?\b/);
  if (slashMatch) {
    const currentYear = today.getFullYear();
    const month = Number(slashMatch[1]) - 1;
    const day = Number(slashMatch[2]);
    const rawYear = slashMatch[3] ? Number(slashMatch[3]) : currentYear;
    const year = rawYear < 100 ? 2000 + rawYear : rawYear;
    const parsed = new Date(year, month, day);
    return Number.isNaN(parsed.getTime()) ? null : parsed;
  }

  return null;
}

function renderDashboardReminderItem(item, index) {
  const reminderKey = getDashboardReminderKey(item, index);
  const fullText = getDashboardReminderFullText(item);
  const title = getDashboardReminderTitle(item, fullText);
  const isExpanded = expandedDashboardReminders[reminderKey] === true;
  const preview = truncateText(fullText, 220);
  const hasLongText = fullText.length > preview.length;
  const bodyText = isExpanded || !hasLongText ? fullText : preview;

  return `
    <li class="dashboard-reminder-item ${isExpanded ? "is-expanded" : ""}">
      <b class="dot ${escapeHTML(item.tone || "green")}"></b>
      <span class="dashboard-reminder-copy">
        <strong>${escapeHTML(title)}</strong>
        ${bodyText ? `<small>${escapeHTML(bodyText)}</small>` : ""}
        ${hasLongText ? `<button class="dashboard-read-more" data-toggle-reminder-read="${escapeHTML(reminderKey)}" type="button">${isExpanded ? "Show less" : "Keep reading"}</button>` : ""}
      </span>
      <button class="widget-inline-btn" data-edit-widget-item="reminders" data-widget-item-id="${escapeHTML(item.id)}" type="button">Edit</button>
      <button class="widget-inline-btn danger" data-delete-widget-item="reminders" data-widget-item-id="${escapeHTML(item.id)}" type="button">×</button>
    </li>
  `;
}

function getDashboardReminderKey(item, index) {
  return item.id || `reminder-${index}`;
}

function getDashboardReminderFullText(item) {
  const detail = String(item.detail || "").trim();
  const title = String(item.title || "").trim();

  if (detail) {
    return detail;
  }

  return title;
}

function getDashboardReminderTitle(item, fullText) {
  const title = String(item.title || "").trim();
  const firstLine = (title || fullText).split("\n")[0].trim();

  return truncateText(firstLine || "Reminder", 78);
}

function truncateText(text, maxLength) {
  const cleanText = String(text || "").replace(/\s+/g, " ").trim();

  if (cleanText.length <= maxLength) {
    return cleanText;
  }

  return `${cleanText.slice(0, maxLength).trim()}...`;
}

function toggleDashboardReminderRead(reminderKey) {
  expandedDashboardReminders[reminderKey] = expandedDashboardReminders[reminderKey] !== true;
  renderDashboardWidgetList("reminders", "#dashboardRemindersList");
}

function toggleDashboardActionNote(taskId) {
  expandedDashboardActionNotes[taskId] = expandedDashboardActionNotes[taskId] !== true;
  renderDashboardNextActionsList();
}

function toggleDashboardQueueSection(sectionKey) {
  if (!dashboardQueueMeta[sectionKey]) return;
  dashboardQueueMeta[sectionKey].collapsed = !dashboardQueueMeta[sectionKey].collapsed;
  saveDashboardQueueMeta();
  sectionKey === "nextActions" ? renderDashboardNextActionsList() : renderDashboardActiveQueue();
}

function editDashboardQueueSection(sectionKey) {
  const meta = dashboardQueueMeta[sectionKey];
  if (!meta) return;

  const title = prompt("Section title", meta.title);
  if (title === null) return;

  const description = prompt("Section description", meta.description);
  if (description === null) return;

  meta.title = title.trim() || meta.title;
  meta.description = description.trim() || meta.description;
  saveDashboardQueueMeta();
  sectionKey === "nextActions" ? renderDashboardNextActionsList() : renderDashboardActiveQueue();
}

function renderDashboardFlow() {
  const flowTarget = document.querySelector("#dashboardFlowSteps");

  if (!flowTarget) {
    return;
  }

  const items = dashboardWidgets.flow || [];

  flowTarget.innerHTML = items.length
    ? items.map((item, index) => `
      <div>
        <b>${index + 1}</b>
        <strong>${escapeHTML(item.title)}</strong>
        <span>${escapeHTML(item.detail || "No detail added.")}</span>
        <button class="widget-inline-btn" data-edit-widget-item="flow" data-widget-item-id="${escapeHTML(item.id)}" type="button">Edit</button>
        <button class="widget-inline-btn danger" data-delete-widget-item="flow" data-widget-item-id="${escapeHTML(item.id)}" type="button">×</button>
      </div>
    `).join("")
    : `<div class="widget-empty">No flow steps saved. Add a reusable handoff step.</div>`;
}

function addDashboardWidgetItem(widgetKey) {
  const title = prompt("Item title");

  if (!title || !title.trim()) {
    return;
  }

  const detail = prompt("Detail, time, or note", "") || "";
  const tone = prompt("Tone: green, blue, purple, amber", "green") || "green";

  if (!Array.isArray(dashboardWidgets[widgetKey])) {
    dashboardWidgets[widgetKey] = [];
  }

  dashboardWidgets[widgetKey].push(createDashboardWidgetItem(title.trim(), detail.trim(), tone.trim() || "green"));
  saveDashboardWidgets();
  renderAll();
}

function editDashboardWidgetItem(widgetKey, itemId) {
  const item = (dashboardWidgets[widgetKey] || []).find((widgetItem) => widgetItem.id === itemId);

  if (!item) {
    return;
  }

  const title = prompt("Item title", item.title);
  if (title === null) return;

  const detail = prompt("Detail, time, or note", item.detail || "");
  if (detail === null) return;

  const tone = prompt("Tone: green, blue, purple, amber", item.tone || "green");
  if (tone === null) return;

  item.title = title.trim() || item.title;
  item.detail = detail.trim();
  item.tone = tone.trim() || "green";
  saveDashboardWidgets();
  renderAll();
}

function deleteDashboardWidgetItem(widgetKey, itemId) {
  dashboardWidgets[widgetKey] = (dashboardWidgets[widgetKey] || []).filter((item) => item.id !== itemId);
  saveDashboardWidgets();
  renderAll();
}

function renderDashboardMatrix() {
  const matrixGrid = document.querySelector("#dashboardMatrixGrid");

  if (!matrixGrid) {
    return;
  }

  const quadrants = getEisenhowerQuadrants();

  matrixGrid.innerHTML = quadrants.map((quadrant) => {
    const taskMarkup = quadrant.tasks.length > 0
      ? quadrant.tasks.slice(0, 5).map(renderMatrixTask).join("")
      : `<div class="matrix-empty">${escapeHTML(quadrant.empty)}</div>`;
    const overflowCount = Math.max(0, quadrant.tasks.length - 5);

    return `
      <article class="matrix-card ${quadrant.tone}">
        <div class="matrix-card-head">
          <h4>${escapeHTML(quadrant.title)}</h4>
          <button data-go-section="actions" type="button">Open</button>
        </div>
        <div class="matrix-task-list">
          ${taskMarkup}
        </div>
        <small>${quadrant.tasks.length} task${quadrant.tasks.length === 1 ? "" : "s"}${overflowCount ? ` · ${overflowCount} more` : ""}</small>
      </article>
    `;
  }).join("");
}

function getEisenhowerQuadrants() {
  const openTasks = appData.actions.filter((task) => !task.done);
  const quadrants = [
    {
      key: "urgentImportant",
      title: "Urgent + Important",
      tone: "red",
      empty: "No high-priority task is due now. Keep this lane clear."
    },
    {
      key: "important",
      title: "Important",
      tone: "green",
      empty: "No important task is waiting. Add high-priority work in Next Actions."
    },
    {
      key: "urgent",
      title: "Urgent",
      tone: "amber",
      empty: "No medium or low priority task is due soon."
    },
    {
      key: "lowPriority",
      title: "Low Priority",
      tone: "gray",
      empty: "No low-priority or later-tagged tasks are parked."
    }
  ];

  return quadrants.map((quadrant) => ({
    ...quadrant,
    tasks: openTasks
      .filter((task) => getTaskQuadrant(task) === quadrant.key)
      .sort(sortMatrixTasks)
  }));
}

function getTaskQuadrant(task) {
  const tags = getNormalizedTags(task);
  const isHighPriority = task.priority === "High";
  const isLowPriority = task.priority === "Low";
  const isUrgentTagged = tags.includes("urgent");
  const isImportantTagged = tags.includes("important");
  const isLaterTagged = tags.includes("later");
  const isDueNow = isTaskDueTodayOrOverdue(task);
  const isDueSoon = isTaskDueSoonOrOverdue(task);

  if ((isHighPriority || isImportantTagged) && (isDueNow || isUrgentTagged)) {
    return "urgentImportant";
  }

  if (isHighPriority || isImportantTagged) {
    return "important";
  }

  if (isDueSoon || isUrgentTagged) {
    return "urgent";
  }

  if (isLowPriority || isLaterTagged) {
    return "lowPriority";
  }

  return "lowPriority";
}

function renderMatrixTask(task) {
  const dueText = task.dueDate ? formatDateForDisplay(task.dueDate) : "No due date";
  const relatedProject = task.relatedProject ? ` · ${task.relatedProject}` : "";

  return `
    <label class="matrix-task">
      <input type="checkbox" data-matrix-done-id="${escapeHTML(task.id)}">
      <span>
        <strong>${escapeHTML(task.title)}</strong>
        <em>${escapeHTML(task.priority || "Medium")} priority · ${escapeHTML(dueText)}${escapeHTML(relatedProject)}</em>
      </span>
    </label>
  `;
}

function sortMatrixTasks(firstTask, secondTask) {
  return compareTaskDueDates(firstTask, secondTask)
    || comparePriority(firstTask.priority, secondTask.priority)
    || compareDates(secondTask.createdAt, firstTask.createdAt);
}

function compareTaskDueDates(firstTask, secondTask) {
  if (!firstTask.dueDate && !secondTask.dueDate) {
    return 0;
  }

  if (!firstTask.dueDate) {
    return 1;
  }

  if (!secondTask.dueDate) {
    return -1;
  }

  return firstTask.dueDate.localeCompare(secondTask.dueDate);
}

function getNormalizedTags(item) {
  return Array.isArray(item.tags) ? item.tags.map((tag) => String(tag).toLowerCase()) : [];
}

function isTaskDueTodayOrOverdue(task) {
  return Boolean(task.dueDate && task.dueDate <= getTodayDateValue());
}

function isTaskDueSoonOrOverdue(task) {
  if (!task.dueDate) {
    return false;
  }

  return task.dueDate <= getDateValueDaysFromNow(3);
}

function getDateValueDaysFromNow(daysFromNow) {
  const date = new Date();
  date.setDate(date.getDate() + daysFromNow);
  return date.toISOString().slice(0, 10);
}

function renderConsistencyTracking() {
  const consistencyGrid = document.querySelector("#dashboardConsistencyGrid");

  if (!consistencyGrid) {
    return;
  }

  const categories = getConsistencyCategories();

  consistencyGrid.innerHTML = categories.map(renderConsistencyCard).join("");
}

function getConsistencyCategories() {
  return [
    {
      icon: "◇",
      title: "Learning",
      sectionKey: "dailyLog",
      dates: [
        ...appData.dailyLogs.map((log) => normalizeActivityDate(log.date || log.createdAt)),
        ...appData.dailyNotes.map((note) => normalizeActivityDate(note.createdAt))
      ]
    },
    {
      icon: "⌘",
      title: "Command Center Build",
      sectionKey: "projects",
      dates: [
        ...appData.projects.map((project) => normalizeActivityDate(project.createdAt)),
        ...appData.projects.flatMap((project) => {
          return Array.isArray(project.progressLogs)
            ? project.progressLogs.map((log) => normalizeActivityDate(log.date || log.createdAt))
            : [];
        })
      ]
    },
    {
      icon: "⚗",
      title: "Codex Experiments",
      sectionKey: "experiments",
      dates: appData.experiments.map((experiment) => normalizeActivityDate(experiment.date || experiment.createdAt))
    },
    {
      icon: "⌕",
      title: "Research",
      sectionKey: "links",
      dates: appData.links.map((resource) => normalizeActivityDate(resource.createdAt))
    },
    {
      icon: "▰",
      title: "Journaling",
      sectionKey: "journal",
      dates: appData.journal.map((entry) => normalizeActivityDate(entry.createdAt))
    }
  ].map((category) => {
    const activeDates = new Set(category.dates.filter(Boolean));

    return {
      ...category,
      activeDates: activeDates,
      streak: calculateCurrentStreak(activeDates),
      monthPercent: calculateCurrentMonthActivityPercent(activeDates)
    };
  });
}

function renderConsistencyCard(category) {
  const days = getRecentDateValues(35);
  const hasActivity = category.activeDates.size > 0;
  const heatmapMarkup = days.map((dateValue) => {
    const isActive = category.activeDates.has(dateValue);
    return `<span class="${isActive ? "on" : ""}" title="${escapeHTML(formatDateForDisplay(dateValue))}${isActive ? " · active" : ""}"></span>`;
  }).join("");

  return `
    <article class="heat-card ${hasActivity ? "" : "is-empty"}">
      <i>${escapeHTML(category.icon)}</i>
      <strong>${escapeHTML(category.title)}</strong>
      <span>${category.streak > 0 ? `Current streak: ${category.streak} day${category.streak === 1 ? "" : "s"}` : "No current streak"}</span>
      <div class="heatmap">${heatmapMarkup}</div>
      <small>${category.monthPercent}% active this month</small>
      ${hasActivity ? "" : `<p class="heat-empty">No activity logged yet.</p>`}
      <button class="heat-link" data-go-section="${escapeHTML(category.sectionKey)}" type="button">Open ${escapeHTML(getSectionLabel(category.sectionKey))}</button>
    </article>
  `;
}

function getRecentDateValues(dayCount) {
  const dates = [];
  const today = new Date();

  for (let index = dayCount - 1; index >= 0; index -= 1) {
    const date = new Date(today);
    date.setDate(today.getDate() - index);
    dates.push(date.toISOString().slice(0, 10));
  }

  return dates;
}

function calculateCurrentStreak(activeDates) {
  let streak = 0;
  const cursor = new Date();

  while (activeDates.has(cursor.toISOString().slice(0, 10))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }

  return streak;
}

function calculateCurrentMonthActivityPercent(activeDates) {
  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth();
  const elapsedDays = today.getDate();
  let activeDays = 0;

  for (let day = 1; day <= elapsedDays; day += 1) {
    const dateValue = new Date(year, month, day).toISOString().slice(0, 10);

    if (activeDates.has(dateValue)) {
      activeDays += 1;
    }
  }

  return elapsedDays ? Math.round((activeDays / elapsedDays) * 100) : 0;
}

function normalizeActivityDate(value) {
  if (!value) {
    return "";
  }

  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return value;
  }

  const parsedDate = new Date(value);

  if (Number.isNaN(parsedDate.getTime())) {
    return "";
  }

  return parsedDate.toISOString().slice(0, 10);
}

function renderBackupReminder() {
  if (!appPreferences.showBackupReminder) {
    backupReminder.classList.add("hidden");
    backupReminder.innerHTML = "";
    return;
  }

  const reminderText = getBackupReminderText();

  if (!reminderText) {
    backupReminder.classList.add("hidden");
    backupReminder.innerHTML = "";
    return;
  }

  backupReminder.classList.remove("hidden");
  backupReminder.innerHTML = `
    <p>${escapeHTML(reminderText)}</p>
    <button class="secondary-btn" data-go-section="settings" type="button">Go to Backup</button>
  `;
}

function setFocusView(viewKey) {
  currentFocusView = viewKey || "today";
  renderFocusMode();
}

function renderFocusMode() {
  focusTabs.forEach((tab) => {
    const isActive = tab.dataset.focusView === currentFocusView;
    tab.classList.toggle("active", isActive);
    tab.setAttribute("aria-selected", isActive ? "true" : "false");
  });

  focusPanels.forEach((panel) => {
    panel.classList.toggle("active", panel.dataset.focusPanel === currentFocusView);
  });
}

function renderFocusWorkspacePanels() {
  renderBuildFocusPanel();
  renderCreateFocusPanel();
  renderLibraryFocusPanel();
  renderLaterFocusPanel();
}

function renderBuildFocusPanel() {
  const panel = document.querySelector("#buildFocusPanel");

  if (!panel) {
    return;
  }

  const codexTasks = appData.actions
    .filter((task) => !task.done && itemMatchesWords(task, ["codex", "task"]))
    .slice(0, 3);
  const openTasks = codexTasks.length > 0 ? codexTasks : appData.actions.filter((task) => !task.done).slice(0, 3);
  const promptItems = appData.library
    .filter((entry) => itemMatchesWords(entry, ["prompt"]))
    .slice(0, 3);
  const githubItems = getDashboardItemsByWords(["github", "research"], ["links", "notes", "library", "ideas"]).slice(0, 3);
  const automationItems = getDashboardItemsByWords(["automation"], ["ideas", "money", "library", "notes"]).slice(0, 3);
  const websiteItems = getDashboardItemsByWords(["website", "portfolio"], ["projects", "library", "notes", "links"]).slice(0, 3);

  panel.innerHTML = [
    renderWorkspaceCard("Build Tasks", "Open build-related next actions.", openTasks.map(taskToBriefingItem), "actions"),
    renderWorkspaceCard("Prompt Library", "Saved prompts, prompt notes, and reusable workflow handoffs.", promptItems.map(libraryEntryToBriefingItem), "library"),
    renderWorkspaceCard("Prompt Library to Next Action Flow", "Use a saved prompt or note, then turn it into a Next Action when it is ready to build.", [
      createBriefingItem("Flow", "Pick prompt -> define task -> save next action", "Open AI Library for the prompt, then use Next Actions to track the build step.", "library", "")
    ], "library"),
    renderWorkspaceCard("GitHub Research Tracker", "GitHub links, notes, or research items already saved.", githubItems, "links"),
    renderWorkspaceCard("Automation Ideas", "Automation ideas and services that could become build work.", automationItems, "ideas"),
    renderWorkspaceCard("Website Project Notes", "Website, portfolio, or project notes already saved.", websiteItems, "projects")
  ].join("");
}

function renderCreateFocusPanel() {
  const panel = document.querySelector("#createFocusPanel");

  if (!panel) {
    return;
  }

  const contentIdeas = appData.content
    .filter((item) => item.status !== "Later")
    .slice(0, 3)
    .map((item) => createBriefingItem("Content Studio", item.title, item.hook || item.outline || item.contentType, "content", item.createdAt));
  const websiteIdeas = appData.websitePipeline
    .filter((item) => item.status !== "Later")
    .slice(0, 3)
    .map((item) => createBriefingItem("Website Pipeline", item.title, item.mainIdea || item.draftNotes || item.contentFormat, "websitePipeline", item.createdAt));
  const creativeItems = getDashboardItemsByWords(["creative", "workflow", "content"], ["ideas", "library", "notes"]).slice(0, 3);
  const lessonContent = getBriefingRecentLessons()
    .filter((item) => item.preview && item.preview !== "No details yet.")
    .slice(0, 3);

  panel.innerHTML = [
    renderWorkspaceCard("Creative Workflow Tracker", "Creative workflow notes and content-related systems.", creativeItems, "ideas"),
    renderWorkspaceCard("Content Ideas", "Video, guide, post, and social ideas that are not parked for later.", contentIdeas, "content"),
    renderWorkspaceCard("Website / Guide / Video Ideas", "Pipeline items that could become public pages, guides, or videos.", websiteIdeas, "websitePipeline"),
    renderWorkspaceCard("Lessons That Could Become Content", "Recent lessons worth turning into public notes or content.", lessonContent, "dailyLog", true)
  ].join("");
}

function renderLibraryFocusPanel() {
  const panel = document.querySelector("#libraryFocusPanel");

  if (!panel) {
    return;
  }

  const savedLessons = [
    ...appData.notes.map((entry) => createBriefingItem("Notes / Lessons", getFirstLine(entry.text), entry.text, "notes", entry.createdAt)),
    ...appData.library.map(libraryEntryToBriefingItem)
  ].slice(0, 3);
  const researchNotes = getDashboardItemsByWords(["research", "github", "reference"], ["links", "library", "notes"]).slice(0, 3);
  const resources = appData.links
    .slice(0, 3)
    .map((item) => createBriefingItem("Useful Resources", item.title, item.description || item.url || item.category, "links", item.createdAt));

  panel.innerHTML = [
    renderWorkspaceCard("Research Notes", "Stored research notes and references.", researchNotes, "notes"),
    renderWorkspaceCard("Saved Lessons", "Notes and AI Library entries saved for reuse.", savedLessons, "library"),
    renderWorkspaceCard("Quick Capture", "Capture one thought and route it into the right storage area.", [
      createBriefingItem("Capture", "Command Capture", "Use + Quick Capture in the top bar to send notes, tasks, prompts, links, reminders, or content to one or many modules.", "archiveLibrary", "")
    ], "archiveLibrary"),
    renderWorkspaceCard("Multi-section Capture", "Paste or write once, then save to Projects, Library, Prompts, Actions, Content, Codex, Pipeline, Links, Journal, or Reminders.", [
      createBriefingItem("Capture", "Structured Routing", "Choose an intent to preselect destinations, then adjust the routing checkboxes before saving.", "archiveLibrary", "")
    ], "archiveLibrary"),
    renderWorkspaceCard("Useful References / Resources", "Links, tools, guides, and resources you saved.", resources, "links", true)
  ].join("");
}

function renderLaterFocusPanel() {
  const panel = document.querySelector("#laterFocusPanel");

  if (!panel) {
    return;
  }

  const pausedProjects = appData.projects
    .filter((project) => ["Waiting", "Later"].includes(project.status))
    .slice(0, 3)
    .map((project) => createBriefingItem("Projects", project.name, project.nextAction || project.description || project.notes, "projects", project.createdAt));
  const laterIdeas = [
    ...appData.content.filter((item) => item.status === "Later").map((item) => createBriefingItem("Content Studio", item.title, item.hook || item.outline, "content", item.createdAt)),
    ...appData.money.filter((item) => ["Paused", "Later"].includes(item.status)).map((item) => createBriefingItem("Money Lab", item.title, item.firstStep || item.notes, "money", item.createdAt)),
    ...appData.websitePipeline.filter((item) => item.status === "Later").map((item) => createBriefingItem("Website Pipeline", item.title, item.mainIdea || item.draftNotes, "websitePipeline", item.createdAt)),
    ...appData.ideas.filter((entry) => itemMatchesWords(entry, ["later", "archive"])).map((entry) => createBriefingItem("Idea Inbox", getFirstLine(entry.text), entry.text, "ideas", entry.createdAt))
  ].sort(sortNewestBriefingItem).slice(0, 5);
  const comebackItems = getBriefingPausedItems().slice(0, 3);

  panel.innerHTML = [
    renderWorkspaceCard("Come Back Later Items", "Parked items you do not need on the Today dashboard.", comebackItems, "projects"),
    renderWorkspaceCard("Paused Projects", "Projects marked Waiting or Later.", pausedProjects, "projects"),
    renderWorkspaceCard("Ideas Marked Later", "Content, money, pipeline, and idea items parked for later.", laterIdeas, "ideas", true)
  ].join("");
}

function renderWorkspaceCard(title, description, items, sectionKey, fullWidth = false) {
  return `
    <details class="workspace-card ${fullWidth ? "full-width" : ""}" open>
      <summary>${escapeHTML(title)}</summary>
      <p class="eyebrow">${escapeHTML(description)}</p>
      ${renderWorkspaceItemList(items)}
      <div class="entry-actions">
        <button class="secondary-btn" data-go-section="${escapeHTML(sectionKey)}" type="button">Open ${escapeHTML(getSectionLabel(sectionKey))}</button>
      </div>
    </details>
  `;
}

function renderWorkspaceItemList(items) {
  if (items.length === 0) {
    return `<div class="empty-state">No saved items here yet. Open the source module below to add the first item.</div>`;
  }

  return `
    <ul class="workspace-card-list">
      ${items.map((item) => `
        <li>
          <span class="overview-meta">${escapeHTML(item.section)}</span>
          <strong>${escapeHTML(item.title)}</strong>
          <span>${escapeHTML(item.preview)}</span>
        </li>
      `).join("")}
    </ul>
  `;
}

function getDashboardItemsByWords(words, sectionKeys) {
  const items = [];

  sectionKeys.forEach((sectionKey) => {
    getDashboardSectionItems(sectionKey).forEach((item) => {
      if (itemMatchesWords(item.raw, words)) {
        items.push(item.briefingItem);
      }
    });
  });

  return items.sort(sortNewestBriefingItem);
}

function getDashboardSectionItems(sectionKey) {
  if (sectionKey === "projects") {
    return appData.projects.map((project) => ({
      raw: project,
      briefingItem: createBriefingItem("Projects", project.name, project.nextAction || project.description || project.notes, "projects", project.createdAt)
    }));
  }

  if (sectionKey === "links") {
    return appData.links.map((resource) => ({
      raw: resource,
      briefingItem: createBriefingItem("Useful Resources", resource.title, resource.description || resource.url || resource.category, "links", resource.createdAt)
    }));
  }

  if (sectionKey === "money") {
    return appData.money.map((moneyIdea) => ({
      raw: moneyIdea,
      briefingItem: createBriefingItem("Money Lab", moneyIdea.title, moneyIdea.firstStep || moneyIdea.notes || moneyIdea.type, "money", moneyIdea.createdAt)
    }));
  }

  if (sectionKey === "library") {
    return appData.library.map((entry) => ({
      raw: entry,
      briefingItem: libraryEntryToBriefingItem(entry)
    }));
  }

  return (appData[sectionKey] || []).map((entry) => ({
    raw: entry,
    briefingItem: createBriefingItem(getSectionLabel(sectionKey), getFirstLine(entry.text), entry.text, sectionKey, entry.createdAt)
  }));
}

function itemMatchesWords(item, words) {
  const searchText = Object.values(item)
    .flatMap((value) => Array.isArray(value) ? value : [value])
    .filter((value) => typeof value === "string")
    .join(" ")
    .toLowerCase();

  return words.some((word) => searchText.includes(word));
}

function taskToBriefingItem(task) {
  return createBriefingItem("Next Actions", task.title, task.notes || task.relatedProject || task.priority, "actions", task.createdAt);
}

function libraryEntryToBriefingItem(entry) {
  return createBriefingItem("AI Library", getFirstLine(entry.text), entry.text, "library", entry.createdAt);
}

function getSectionLabel(sectionKey) {
  const labels = {
    dashboard: "Dashboard",
    dailyLog: "Daily Notes",
    moneyTracker: "Money Tracker",
    settings: "Settings"
  };

  return labels[sectionKey] || (sections[sectionKey] ? sections[sectionKey].title : "Section");
}

function getBackupReminderText() {
  if (!backupMeta.lastBackupAt) {
    return "No backup exported yet.";
  }

  const lastBackupTime = new Date(backupMeta.lastBackupAt).getTime();
  const sevenDays = 7 * 24 * 60 * 60 * 1000;

  if (Date.now() - lastBackupTime > sevenDays) {
    return "Backup recommended.";
  }

  if (countAllSavedItems() - backupMeta.entriesChangedSinceBackup >= 10) {
    return "Backup recommended after recent changes.";
  }

  return "";
}

function renderCurrentMission() {
  const panel = document.querySelector("#currentMissionPanel");
  const mission = appData.currentMission;

  panel.innerHTML = `
    <div>
      <p class="eyebrow">Resume here</p>
      <h3>Current Mission</h3>
    </div>
    <div class="project-detail-grid">
      <label class="full-width">
        Current Active Project
        <input id="missionActiveProject" type="text" value="${escapeHTML(mission.activeProject)}" placeholder="What project is active right now?">
      </label>
      <label class="full-width">
        Last Active Step
        <textarea id="missionLastStep" rows="2" placeholder="What were you doing last?">${escapeHTML(mission.lastActiveStep)}</textarea>
      </label>
      <label class="full-width">
        Next Recommended Action
        <textarea id="missionNextAction" rows="2" placeholder="What should you do next?">${escapeHTML(mission.nextRecommendedAction)}</textarea>
      </label>
      <label class="full-width">
        Reminders / Things Not to Forget
        <textarea id="missionReminders" rows="3" placeholder="Important context, blockers, decisions, or warnings...">${escapeHTML(mission.reminders)}</textarea>
      </label>
    </div>
    <div class="entry-actions">
      <button class="primary-btn" id="saveMissionBtn" type="button">Save Current Mission</button>
      <button class="secondary-btn" id="addMissionSnapshotBtn" type="button">Add to Mission Log</button>
    </div>
    ${renderCompactMissionLog()}
  `;
}

function renderCompactMissionLog() {
  const latestLog = [...appData.missionLogs].sort((firstLog, secondLog) => {
    return (secondLog.date || "").localeCompare(firstLog.date || "");
  })[0];

  return `
    <div class="overview-item">
      <strong>Latest Mission Log</strong>
      <p>${latestLog ? escapeHTML(`${formatDateForDisplay(latestLog.date)} · ${latestLog.project || "Mission"} · ${latestLog.nextStep || latestLog.leftOff || "No next step saved."}`) : "No mission logs yet."}</p>
    </div>
  `;
}

function renderMissionLogPanel() {
  const logs = [...appData.missionLogs].sort((firstLog, secondLog) => {
    return (secondLog.date || "").localeCompare(firstLog.date || "");
  }).slice(0, 5);

  return `
    <div class="progress-log-panel">
      <div>
        <p class="eyebrow">Mission Log</p>
      </div>
      <form class="progress-log-form" data-mission-log-form="true">
        <label>
          Date
          <input name="date" type="date" value="${getTodayDateValue()}">
        </label>
        <label>
          Project
          <input name="project" type="text" placeholder="Project name">
        </label>
        <label class="full-width">
          What I Was Doing
          <textarea name="doing" rows="2"></textarea>
        </label>
        <label class="full-width">
          Where I Left Off
          <textarea name="leftOff" rows="2"></textarea>
        </label>
        <label class="full-width">
          Next Step
          <textarea name="nextStep" rows="2"></textarea>
        </label>
        <label class="full-width">
          Reminder
          <textarea name="reminder" rows="2"></textarea>
        </label>
        <button class="primary-btn full-width" type="submit">Add Mission Log</button>
      </form>
      <div class="progress-log-list">
        ${logs.length > 0 ? logs.map(renderMissionLogItem).join("") : `<div class="empty-state">No mission logs yet. Add one when you stop working so you know where to resume.</div>`}
      </div>
    </div>
  `;
}

function renderMissionLogItem(log) {
  if (editingMissionLogId === log.id) {
    return `
      <article class="progress-log-item" data-mission-log-card="${log.id}">
        <div class="progress-log-form">
          <label>
            Date
            <input name="editMissionDate" type="date" value="${escapeHTML(log.date)}">
          </label>
          <label>
            Project
            <input name="editMissionProject" type="text" value="${escapeHTML(log.project)}">
          </label>
          <label class="full-width">
            What I Was Doing
            <textarea name="editMissionDoing" rows="2">${escapeHTML(log.doing)}</textarea>
          </label>
          <label class="full-width">
            Where I Left Off
            <textarea name="editMissionLeftOff" rows="2">${escapeHTML(log.leftOff)}</textarea>
          </label>
          <label class="full-width">
            Next Step
            <textarea name="editMissionNextStep" rows="2">${escapeHTML(log.nextStep)}</textarea>
          </label>
          <label class="full-width">
            Reminder
            <textarea name="editMissionReminder" rows="2">${escapeHTML(log.reminder)}</textarea>
          </label>
        </div>
        <div class="entry-actions">
          <button class="save-edit-btn" data-save-mission-log-id="${log.id}">Save Log</button>
          <button class="cancel-edit-btn" data-cancel-mission-log-edit="true">Cancel</button>
        </div>
      </article>
    `;
  }

  return `
    <article class="progress-log-item">
      <strong>${escapeHTML(log.project || "Mission Log")}</strong>
      <div class="entry-meta">${escapeHTML(formatDateForDisplay(log.date))}</div>
      <p>${escapeHTML(log.leftOff || log.doing || "No details added.")}</p>
      <div class="entry-actions">
        <button class="edit-btn" data-edit-mission-log-id="${log.id}">Edit</button>
        <button class="delete-btn" data-delete-mission-log-id="${log.id}">Delete</button>
      </div>
    </article>
  `;
}

function getResumeReminders() {
  const today = getTodayDateValue();

  return appData.actions
    .filter((task) => !task.done && (task.priority === "High" || (task.dueDate && task.dueDate <= today)))
    .slice(0, 4);
}

function renderTagFilter() {
  const currentValue = tagFilter.value;
  const allTags = new Set(suggestedTags);

  Object.keys(sections).forEach((sectionKey) => {
    appData[sectionKey].forEach((entry) => {
      if (Array.isArray(entry.tags)) {
        entry.tags.forEach((tag) => allTags.add(tag));
      }
    });
  });

  tagFilter.innerHTML = `
    <option value="">All tags</option>
    ${Array.from(allTags).sort().map((tag) => {
      return `<option value="${escapeHTML(tag)}">${escapeHTML(tag)}</option>`;
    }).join("")}
  `;

  tagFilter.value = Array.from(allTags).includes(currentValue) ? currentValue : "";
}

function renderDailyNotes() {
  if (!dailyNotesList) {
    return;
  }

  if (appData.dailyNotes.length === 0) {
    dailyNotesList.innerHTML = `<div class="empty-state">Add a daily note to capture what you learned today.</div>`;
    return;
  }

  dailyNotesList.innerHTML = appData.dailyNotes.map((note) => {
    return `
      <article class="daily-note-card" data-note-id="${note.id}">
        <label>
          Title
          <input class="daily-note-title" type="text" value="${escapeHTML(note.title)}" placeholder="Example: Better prompt structure">
        </label>
        <label>
          Note
          <textarea class="daily-note-body" rows="4" placeholder="Write the lesson, insight, or thought...">${escapeHTML(note.body)}</textarea>
        </label>
        <div class="entry-meta">Created ${note.createdAt}</div>
        <div class="daily-note-actions">
          <button class="delete-btn" data-delete-note-id="${note.id}" type="button">Delete</button>
        </div>
      </article>
    `;
  }).join("");
}

function getBrainNode(nodeId) {
  return BRAIN_NODES.find((node) => node.id === nodeId);
}

function getBrainCategoryClass(category) {
  return String(category || "operations").toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

function getVisibleBrainNodes() {
  const searchTerm = brainSearch ? brainSearch.value.trim().toLowerCase() : "";

  return BRAIN_NODES.filter((node) => {
    const matchesCategory = brainCategoryFilter === "All"
      || node.category === brainCategoryFilter
      || BRAIN_CLUSTERS.some((cluster) => cluster.filter === brainCategoryFilter && cluster.nodes.includes(node.id));
    const searchableText = [
      node.title,
      node.category,
      node.description,
      node.status
    ].join(" ").toLowerCase();
    const matchesSearch = !searchTerm || searchableText.includes(searchTerm);

    return matchesCategory && matchesSearch;
  });
}

function renderBrainPage() {
  if (!brainMap || !brainDetailPanel || !brainFilters) {
    return;
  }

  const visibleNodes = getVisibleBrainNodes();

  if (!visibleNodes.some((node) => node.id === selectedBrainNodeId)) {
    selectedBrainNodeId = visibleNodes[0] ? visibleNodes[0].id : "currentMission";
  }

  const selectedNode = getBrainNode(selectedBrainNodeId) || BRAIN_NODES[0];

  renderBrainFilters();
  renderBrainStats(selectedNode);
  renderBrainSystemBoard(visibleNodes, selectedNode);
  renderBrainDetail(selectedNode);
  renderBrainWorkflows();
  renderBrainRelatedConnections();

  if (visibleNodes.length === 0) {
    brainMap.innerHTML = `<div class="brain-empty">No systems match this search.</div>`;
    brainDetailPanel.innerHTML = `
      <p class="eyebrow">No Match</p>
      <h3>Nothing found</h3>
      <p>Clear the search or switch filters to bring the system map back.</p>
    `;
    return;
  }
}

function renderBrainFilters() {
  const filtersMarkup = BRAIN_FILTERS.map((filter) => `
    <button class="${filter.value === brainCategoryFilter ? "active" : ""}" data-brain-filter="${escapeHTML(filter.value)}" type="button">
      ${escapeHTML(filter.label)}
    </button>
  `).join("");

  brainFilters.innerHTML = filtersMarkup;
}

function renderBrainStats(selectedNode) {
  const totalTarget = document.querySelector("#brainTotalNodes");
  const liveTarget = document.querySelector("#brainLiveNodes");
  const linksTarget = document.querySelector("#brainSelectedLinks");
  const recentTarget = brainRecentActivityCount || document.querySelector("#brainRecentActivityCount");

  if (totalTarget) totalTarget.textContent = BRAIN_NODES.length;
  if (liveTarget) liveTarget.textContent = BRAIN_NODES.filter((node) => node.route).length;
  if (linksTarget) linksTarget.textContent = BRAIN_NODES.filter((node) => Array.isArray(node.related) && node.related.length > 0).length;
  if (recentTarget) recentTarget.textContent = countRecentBrainActivity();
}

function renderBrainSystemBoard(visibleNodes, selectedNode) {
  const visibleIds = new Set(visibleNodes.map((node) => node.id));
  const searchTerm = brainSearch ? brainSearch.value.trim().toLowerCase() : "";

  brainMap.innerHTML = BRAIN_CLUSTERS.map((cluster) => {
    const clusterNodes = cluster.nodes
      .map(getBrainNode)
      .filter(Boolean)
      .filter((node) => visibleIds.has(node.id));

    if (!clusterNodes.length) {
      return searchTerm || brainCategoryFilter !== "All" ? "" : renderBrainClusterEmpty(cluster);
    }

    return `
      <section class="brain-cluster-card v2-panel collapsible-section" data-collapse-id="brain:cluster:${escapeHTML(cluster.id)}">
        <div class="collapse-header">
          <div>
            <p class="eyebrow">${escapeHTML(cluster.title)}</p>
            <h3>${escapeHTML(cluster.description)}</h3>
          </div>
          <button class="collapse-toggle" data-collapse-toggle="brain:cluster:${escapeHTML(cluster.id)}" type="button">Collapse</button>
        </div>
        <div class="brain-module-grid">
          ${clusterNodes.map((node) => renderBrainModuleCard(node, selectedNode)).join("")}
        </div>
      </section>
    `;
  }).join("") || `<div class="brain-empty">No systems match this search. Reset the view to show protected default modules.</div>`;
}

function renderBrainClusterEmpty(cluster) {
  return `
    <section class="brain-cluster-card v2-panel collapsible-section" data-collapse-id="brain:cluster:${escapeHTML(cluster.id)}">
      <div class="collapse-header">
        <div>
          <p class="eyebrow">${escapeHTML(cluster.title)}</p>
          <h3>${escapeHTML(cluster.description)}</h3>
        </div>
        <button class="collapse-toggle" data-collapse-toggle="brain:cluster:${escapeHTML(cluster.id)}" type="button">Collapse</button>
      </div>
      <div class="brain-cluster-empty">No modules in this group are available yet.</div>
    </section>
  `;
}

function renderBrainModuleCard(node, selectedNode) {
  const isSelected = node.id === selectedNode.id;
  const status = node.status || (node.route ? "Live" : "Coming Later");
  const count = getBrainModuleCount(node);
  const routeExists = node.route && document.getElementById(node.route);
  const categoryClass = `brain-module-${getBrainCategoryClass(node.category)}`;

  return `
    <article class="brain-module-card ${isSelected ? "active" : ""} ${categoryClass}" data-brain-card="${escapeHTML(node.id)}">
      <button class="brain-module-main" data-brain-node="${escapeHTML(node.id)}" type="button">
        <i>${escapeHTML(node.icon)}</i>
        <span>
          <strong>${escapeHTML(node.title)}</strong>
          <small>${escapeHTML(node.description)}</small>
        </span>
      </button>
      <div class="brain-module-meta">
        <em>${escapeHTML(status)}</em>
        <b>${escapeHTML(String(count))}</b>
      </div>
      <div class="brain-module-actions">
        ${routeExists ? `<button data-brain-open="${escapeHTML(node.route)}" type="button">Open</button>` : `<span>Coming later</span>`}
      </div>
    </article>
  `;
}

function renderBrainDetail(node) {
  const relatedNodes = (node.related || []).map(getBrainNode).filter(Boolean);
  const actions = node.actions || getDefaultBrainActions(node);
  const routeLabel = node.route ? pageTitles[node.route] || (sections[node.route] ? sections[node.route].title : node.title) : "";
  const routeExists = node.route && document.getElementById(node.route);

  brainDetailPanel.innerHTML = `
    <div class="collapse-header">
      <div>
        <p class="eyebrow">Selected System</p>
        <h3>${escapeHTML(node.title)}</h3>
      </div>
      <button class="collapse-toggle" data-collapse-toggle="brain:detail" type="button">Collapse</button>
    </div>
    <div class="brain-detail-topline">
      <span>${escapeHTML(node.category)}</span>
      <em>${escapeHTML(node.status || (node.route ? "Live" : "Planned"))}</em>
    </div>
    <h3><i>${escapeHTML(node.icon)}</i>${escapeHTML(node.title)}</h3>
    <div class="brain-detail-tabs" aria-hidden="true">
      <span class="active">Overview</span>
      <span>Connections ${relatedNodes.length}</span>
      <span>Activity</span>
    </div>
    <p>${escapeHTML(node.description)}</p>
    ${node.route ? "" : `<p class="brain-planned-note">This section is planned or not connected yet.</p>`}

    <div class="brain-detail-section">
      <h4>Related Sections</h4>
      <div class="brain-related-list">
        ${relatedNodes.map((relatedNode) => `
          <button data-brain-node="${escapeHTML(relatedNode.id)}" type="button">
            <i>${escapeHTML(relatedNode.icon)}</i>${escapeHTML(relatedNode.title)}
          </button>
        `).join("")}
      </div>
    </div>

    <div class="brain-detail-section">
      <h4>Suggested Actions</h4>
      <ul>
        ${actions.map((action) => `<li>${escapeHTML(action)}</li>`).join("")}
      </ul>
    </div>

    <div class="brain-detail-actions">
      ${routeExists ? `<button class="primary-btn" data-brain-open="${escapeHTML(node.route)}" type="button">Open ${escapeHTML(routeLabel)}</button>` : ""}
    </div>
  `;
}

function renderBrainWorkflows() {
  if (!brainWorkflowPaths) {
    return;
  }

  brainWorkflowPaths.innerHTML = BRAIN_WORKFLOWS.map((workflow) => {
    const steps = workflow.nodes
      .map(getBrainNode)
      .filter(Boolean);

    return `
      <article class="brain-workflow-card">
        <div>
          <strong>${escapeHTML(workflow.title)}</strong>
          <span>${escapeHTML(workflow.description)}</span>
        </div>
        <div class="brain-path-steps">
          ${steps.map((node) => `
            <button class="${node.route ? "" : "is-planned"}" data-brain-node="${escapeHTML(node.id)}" type="button">
              <i>${escapeHTML(node.icon)}</i>${escapeHTML(node.title)}
            </button>
          `).join("<em>→</em>")}
        </div>
      </article>
    `;
  }).join("");
}

function renderBrainRelatedConnections() {
  if (!brainRelatedConnections) {
    return;
  }

  const connections = getBrainRelatedConnections();

  brainRelatedConnections.innerHTML = connections.length
    ? connections.slice(0, 18).map((connection) => `
      <article class="brain-connection-card">
        <span>${escapeHTML(connection.source)}</span>
        <strong>${escapeHTML(connection.title)}</strong>
        <p>${escapeHTML(connection.detail)}</p>
        <button data-brain-open="${escapeHTML(connection.sectionKey)}" type="button">Open ${escapeHTML(getSectionLabel(connection.sectionKey))}</button>
      </article>
    `).join("")
    : `
      <div class="brain-empty-state">
        <strong>Connections will appear as you add tasks, projects, captures, and notes.</strong>
        <p>Add relatedProject or matching tags to connect items across the app. Use Quick Capture to send one idea into multiple sections.</p>
      </div>
    `;
}

function getBrainRelatedConnections() {
  const connections = [];

  (appData.actions || []).forEach((task) => {
    if (task.relatedProject) {
      connections.push(createBrainConnection("Task → Project", task.title, `Linked to project: ${task.relatedProject}`, "actions", task.createdAt));
    }
  });

  (appData.content || []).forEach((idea) => {
    if (idea.relatedProject) {
      connections.push(createBrainConnection("Content → Project", idea.title, `Content idea supports: ${idea.relatedProject}`, "content", idea.createdAt));
    }
  });

  (appData.experiments || []).forEach((experiment) => {
    if (experiment.relatedProject) {
      connections.push(createBrainConnection("Codex → Project", experiment.name, `Experiment linked to: ${experiment.relatedProject}`, "experiments", experiment.createdAt || experiment.date));
    }
  });

  (appData.money || []).forEach((moneyIdea) => {
    if (moneyIdea.relatedProject) {
      connections.push(createBrainConnection("Money Lab → Project", moneyIdea.title, `Money idea references: ${moneyIdea.relatedProject}`, "money", moneyIdea.createdAt));
    }
  });

  (appData.captureHistory || []).forEach((capture) => {
    if (Array.isArray(capture.destinations) && capture.destinations.length > 1) {
      connections.push(createBrainConnection("Quick Capture → Multi-save", capture.title, `Saved to: ${capture.destinations.map(getCaptureDestinationLabel).join(", ")}`, "quickCapture", capture.createdAt));
    }
  });

  getBrainTagConnections().forEach((connection) => connections.push(connection));

  return connections.sort((first, second) => compareDates(second.createdAt, first.createdAt));
}

function createBrainConnection(source, title, detail, sectionKey, createdAt = "") {
  return {
    source,
    title: title || "Untitled connection",
    detail,
    sectionKey,
    createdAt
  };
}

function getBrainTagConnections() {
  const taggedItems = [
    ...collectTaggedBrainItems("Projects", "projects", appData.projects, "name"),
    ...collectTaggedBrainItems("Tasks", "actions", appData.actions, "title"),
    ...collectTaggedBrainItems("Content", "content", appData.content, "title"),
    ...collectTaggedBrainItems("Codex", "experiments", appData.experiments, "name"),
    ...collectTaggedBrainItems("Library", "archiveLibrary", appData.archiveLibrary, "text"),
    ...collectTaggedBrainItems("Prompts", "library", appData.library, "text")
  ];
  const byTag = {};

  taggedItems.forEach((item) => {
    item.tags.forEach((tag) => {
      const key = tag.toLowerCase();
      if (!byTag[key]) byTag[key] = [];
      byTag[key].push(item);
    });
  });

  return Object.keys(byTag)
    .filter((tag) => byTag[tag].length > 1)
    .slice(0, 6)
    .map((tag) => {
      const items = byTag[tag];
      const sectionList = [...new Set(items.map((item) => item.source))].join(" + ");
      return createBrainConnection("Shared Tag", `#${tag}`, `${items.length} items connect across ${sectionList}.`, items[0].sectionKey, items[0].createdAt);
    });
}

function collectTaggedBrainItems(source, sectionKey, items, titleKey) {
  return (Array.isArray(items) ? items : [])
    .filter((item) => Array.isArray(item.tags) && item.tags.length)
    .map((item) => ({
      source,
      sectionKey,
      title: item[titleKey] || item.title || item.text || "Untitled",
      tags: item.tags,
      createdAt: item.createdAt || item.date || ""
    }));
}

function getBrainModuleCount(node) {
  const countsByRoute = {
    dashboard: appData.actions.filter((task) => !task.done).length,
    brain: BRAIN_NODES.length,
    appHub: getAppLauncherModules().length,
    quickCapture: appData.captureHistory.length,
    dailyLog: appData.dailyLogs.length + appData.dailyNotes.length,
    projects: appData.projects.length,
    ideas: appData.ideas.length,
    notes: appData.notes.length,
    links: appData.links.length,
    journal: appData.journal.length,
    content: appData.content.length,
    money: appData.money.length,
    experiments: appData.experiments.length,
    websitePipeline: appData.websitePipeline.length,
    actions: appData.actions.filter((task) => !task.done).length,
    library: appData.library.length,
    archiveLibrary: appData.archiveLibrary.length,
    settings: countAllSavedItems()
  };

  return node.route && Object.prototype.hasOwnProperty.call(countsByRoute, node.route) ? countsByRoute[node.route] : "—";
}

function countRecentBrainActivity() {
  const recentDates = [
    ...getDateValuesForItems(appData.projects),
    ...getDateValuesForItems(appData.actions),
    ...getDateValuesForItems(appData.content),
    ...getDateValuesForItems(appData.money),
    ...getDateValuesForItems(appData.experiments, "date"),
    ...getDateValuesForItems(appData.websitePipeline),
    ...getDateValuesForItems(appData.links),
    ...getDateValuesForItems(appData.dailyLogs, "date"),
    ...getDateValuesForItems(appData.dailyNotes),
    ...getDateValuesForItems(appData.captureHistory)
  ];
  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

  return recentDates.filter((dateText) => {
    const date = new Date(dateText);
    return !Number.isNaN(date.getTime()) && date >= sevenDaysAgo;
  }).length;
}

function getDateValuesForItems(items, preferredKey = "createdAt") {
  return (Array.isArray(items) ? items : [])
    .map((item) => item[preferredKey] || item.createdAt || "")
    .filter(Boolean);
}

function getDefaultBrainActions(node) {
  if (!node.route) {
    return [
      "Use this map to understand where this planned section belongs.",
      "Route related work through the connected live sections for now."
    ];
  }

  return [
    `Open ${node.title} and review current items.`,
    "Check its closest related sections before adding new work.",
    "Keep anything new connected to the mission, project, or lesson it belongs to."
  ];
}

function renderAll() {
  renderTagFilter();
  renderDashboard();
  renderAppLauncher();
  renderGlobalSearchResults();

  if (currentSection === "dailyLog") {
    renderDailyLogs();
  } else if (currentSection === "projects") {
    renderProjects();
  } else if (currentSection === "actions") {
    renderTasks();
  } else if (currentSection === "moneyTracker") {
    renderMoneyTracker();
  } else if (currentSection === "scheduler") {
    renderScheduler();
  } else if (currentSection === "links") {
    renderResources();
  } else if (currentSection === "ideas") {
    renderAutomationIdeas();
  } else if (currentSection === "library") {
    renderPromptLibraryPage();
  } else if (currentSection === "archiveLibrary") {
    renderArchiveLibraryPage();
  } else if (sections[currentSection]) {
    renderEntries(currentSection);
  }

  renderWorkspaceIntelligence();
  renderCustomModulePages();
  renderRecentCaptures();
  renderQuickCapturePage();
  applyCollapseState();
}

function renderAppLauncher() {
  const launcherGrid = document.querySelector("#appLauncherGrid");

  if (!launcherGrid) {
    return;
  }

  try {
    const modules = getAppLauncherModules()
      .filter(isFinalLauncherModule)
      .sort(sortFinalLauncherModules);
    if (appLauncherSearch && appLauncherSearch.value !== appLauncherFilters.search) {
      appLauncherSearch.value = appLauncherFilters.search;
    }
    renderAppLauncherStats(modules);
    renderAppLauncherCategoryOptions(modules);

    const visibleModules = getFilteredLauncherModules(modules);
    const defaultModules = visibleModules.filter((module) => !module.customId);

    launcherGrid.innerHTML = `
      ${renderLauncherModuleGroup("Core Apps", "Primary workflows for capture, projects, learning, library, schedule, money, and settings.", defaultModules)}
      ${visibleModules.length ? "" : renderNoLauncherResults()}
    `;
  } catch (error) {
    launcherGrid.innerHTML = renderAppLauncherErrorState();
  }

  applyCollapseState();
}

function renderAppLauncherStats(modules) {
  if (launcherTotalModules) {
    launcherTotalModules.textContent = modules.length;
  }

  if (launcherActiveModules) {
    launcherActiveModules.textContent = modules.filter((module) => {
      return ["active", "live", "command", "build", "capture", "queue", "studio", "research"].some((word) => {
        return String(module.status || "").toLowerCase().includes(word);
      });
    }).length;
  }

  if (launcherCustomModules) {
    launcherCustomModules.textContent = modules.filter((module) => module.customId).length;
  }
}

function isFinalLauncherModule(module) {
  return FINAL_LAUNCHER_MODULE_ORDER.includes(module.configKey);
}

function sortFinalLauncherModules(firstModule, secondModule) {
  return FINAL_LAUNCHER_MODULE_ORDER.indexOf(firstModule.configKey) - FINAL_LAUNCHER_MODULE_ORDER.indexOf(secondModule.configKey);
}

function renderAppLauncherCategoryOptions(modules) {
  if (!appLauncherCategory) {
    return;
  }

  const currentValue = appLauncherFilters.category;
  const categories = [...new Set(modules.map(getLauncherModuleCategory).filter(Boolean))].sort();

  appLauncherCategory.innerHTML = `
    <option value="">All categories</option>
    ${categories.map((category) => `<option value="${escapeHTML(category)}">${escapeHTML(category)}</option>`).join("")}
  `;
  appLauncherCategory.value = categories.includes(currentValue) ? currentValue : "";
  appLauncherFilters.category = appLauncherCategory.value;
}

function getFilteredLauncherModules(modules) {
  const searchTerm = appLauncherFilters.search.trim().toLowerCase();
  const category = appLauncherFilters.category;

  return modules.filter((module) => {
    if (module.hidden) {
      return false;
    }

    const moduleCategory = getLauncherModuleCategory(module);
    const matchesCategory = !category || moduleCategory === category;
    const searchableText = [
      module.title,
      module.description,
      module.status,
      module.countLabel,
      moduleCategory,
      module.lastActivity
    ].join(" ").toLowerCase();
    const matchesSearch = !searchTerm || searchableText.includes(searchTerm);

    return matchesCategory && matchesSearch;
  });
}

function renderLauncherModuleGroup(title, description, modules) {
  if (!modules.length) {
    return "";
  }

  return `
    <section class="launcher-module-group">
      <div class="launcher-group-head">
        <div>
          <p class="eyebrow">${escapeHTML(title)}</p>
          <h3>${escapeHTML(description)}</h3>
        </div>
        <span>${modules.length} module${modules.length === 1 ? "" : "s"}</span>
      </div>
      <div class="launcher-card-grid">
        ${modules.map(renderAppLauncherCard).join("")}
      </div>
    </section>
  `;
}

function renderNoLauncherResults() {
  return `<div class="empty-state app-launcher-fallback">No modules match the current launcher filters. Reset filters to show the protected default modules.</div>`;
}

function renderAppLauncherErrorState() {
  return `<div class="empty-state app-launcher-fallback">App Launcher could not render custom data. Default modules are protected; refresh or clear module customization if this persists.</div>`;
}

function renderAppLauncherCard(module) {
  if (module.hidden) {
    return "";
  }

  const actionAttribute = module.action === "pasteNote"
    ? `data-app-launcher-paste-note="true"`
    : module.customId
      ? `data-open-custom-module="${escapeHTML(module.customId)}"`
      : `data-go-section="${escapeHTML(module.sectionKey)}"`;
  const cardClass = [
    "app-launcher-card",
    module.primary ? "primary" : ""
  ].filter(Boolean).join(" ");
  const lastActivity = module.lastActivity ? `Last: ${module.lastActivity}` : "No recent activity";
  const category = getLauncherModuleCategory(module);

  return `
    <article class="${cardClass}" data-module-card="${escapeHTML(module.configKey)}">
      <div class="app-card-topline">
        <i>${escapeHTML(module.icon)}</i>
        <span class="app-status-chip ${module.tone || ""}">${escapeHTML(module.status)}</span>
      </div>
      <div class="app-card-category">${escapeHTML(category)}</div>
      <strong>${escapeHTML(module.title)}</strong>
      <span>${escapeHTML(module.description)}</span>
      <div class="app-card-meta">
        <b>${escapeHTML(String(module.count))}</b>
        <small>${escapeHTML(module.countLabel)}</small>
      </div>
      <div class="app-card-foot">
        <small>${escapeHTML(lastActivity)}</small>
        <span class="app-card-actions">
          <button class="app-card-open" ${actionAttribute} type="button">${module.action === "pasteNote" ? "Open capture" : "Open app"} -></button>
          <button class="app-card-edit" data-edit-module="${escapeHTML(module.configKey)}" type="button">Edit</button>
        </span>
      </div>
    </article>
  `;
}

function getLauncherModuleCategory(module) {
  if (module.category && String(module.category).trim()) {
    return module.category.trim();
  }

  const categoriesByKey = {
    dashboard: "Command",
    pasteNotes: "Capture",
    promptLibrary: "Knowledge",
    archiveLibrary: "Knowledge",
    dailyLearning: "Learning",
    projects: "Build",
    nextActions: "Execution",
    automationIdeas: "Systems",
    githubResearch: "Research",
    moneyTracker: "Finance",
    scheduler: "Schedule",
    settingsBackup: "System"
  };

  return categoriesByKey[module.configKey] || (module.customId ? "Custom" : "Module");
}

function getAppLauncherModules() {
  const baseModules = DEFAULT_LAUNCHER_MODULES.map(createDefaultLauncherModule);

  return [
    ...baseModules.map((module) => applyModuleConfig(module, true)),
    ...customModules.filter(isPlainObject).map(createCustomLauncherModule).map(applyModuleConfig)
  ];
}

function createDefaultLauncherModule(defaultModule) {
  const runtime = getDefaultLauncherRuntime(defaultModule);

  return {
    ...defaultModule,
    required: true,
    count: runtime.count,
    status: runtime.status || defaultModule.status,
    lastActivity: runtime.lastActivity
  };
}

function createCustomLauncherModule(customModule) {
  return {
    configKey: `custom:${customModule.id}`,
    customId: customModule.id,
    icon: customModule.icon || "□",
    title: customModule.title || "Custom Module",
    description: customModule.description || "Custom workspace module.",
    count: Array.isArray(customModule.items) ? customModule.items.length : 0,
    countLabel: "saved cards",
    status: customModule.status || "Custom",
    tone: customModule.tone || "purple",
    primary: false,
    lastActivity: formatLatestActivityLabel([
      customModule.createdAt,
      ...(Array.isArray(customModule.items) ? customModule.items.map((item) => item.createdAt) : [])
    ])
  };
}

function applyModuleConfig(module, required = false) {
  const directConfig = isPlainObject(moduleConfig[module.configKey]) ? moduleConfig[module.configKey] : {};
  const legacyConfig = module.legacyConfigKey && isPlainObject(moduleConfig[module.legacyConfigKey]) ? moduleConfig[module.legacyConfigKey] : {};
  const config = {
    ...legacyConfig,
    ...directConfig
  };
  const safeConfig = {
    title: typeof config.title === "string" && config.title.trim() ? config.title : module.title,
    icon: typeof config.icon === "string" && config.icon.trim() ? config.icon : module.icon,
    description: typeof config.description === "string" && config.description.trim() ? config.description : module.description,
    status: typeof config.status === "string" && config.status.trim() ? config.status : module.status,
    category: typeof config.category === "string" ? config.category : module.category,
    tone: typeof config.tone === "string" && config.tone.trim() ? config.tone : module.tone
  };

  return {
    ...module,
    ...safeConfig,
    configKey: module.configKey,
    legacyConfigKey: module.legacyConfigKey,
    sectionKey: module.sectionKey,
    action: module.action,
    customId: module.customId,
    required: required || module.required === true,
    hidden: required || module.required === true ? false : config.visible === false
  };
}

function getDefaultLauncherRuntime(module) {
  const runtimeByKey = {
    dashboard: {
      count: appData.actions.filter((task) => !task.done).length,
      lastActivity: getLatestActivityLabelForSection("dashboard")
    },
    appHub: {
      count: DEFAULT_LAUNCHER_MODULES.length + customModules.filter(isPlainObject).length,
      lastActivity: getLatestActivityLabelForSection("dashboard")
    },
    promptLibrary: {
      count: appData.library.length,
      lastActivity: getLatestActivityLabelForSection("library")
    },
    archiveLibrary: {
      count: appData.archiveLibrary.length,
      lastActivity: getLatestActivityLabelForSection("archiveLibrary")
    },
    dailyLearning: {
      count: appData.dailyLogs.length + appData.dailyNotes.length,
      lastActivity: getLatestActivityLabelForSection("dailyLog")
    },
    githubResearch: {
      count: appData.links.length,
      lastActivity: getLatestActivityLabelForSection("links")
    },
    automationIdeas: {
      count: appData.ideas.length,
      lastActivity: getLatestActivityLabelForSection("ideas")
    },
    pasteNotes: {
      count: appData.captureHistory.length,
      lastActivity: getLatestActivityLabelForCaptureHistory()
    },
    projects: {
      count: appData.projects.length,
      lastActivity: getLatestActivityLabelForSection("projects")
    },
    moneyTracker: {
      count: moneyEntries.length + moneyGoals.length + moneyBudgets.length + moneyBills.length,
      lastActivity: formatLatestActivityLabel([
        ...moneyEntries.map((entry) => entry.updatedAt || entry.createdAt || entry.date),
        ...moneyGoals.map((goal) => goal.updatedAt || goal.createdAt || goal.deadline),
        ...moneyBudgets.map((budget) => budget.updatedAt || budget.createdAt),
        ...moneyBills.map((bill) => bill.updatedAt || bill.createdAt || bill.dueDate)
      ])
    },
    scheduler: {
      count: scheduleItems.filter((item) => !item.done).length,
      lastActivity: formatLatestActivityLabel(scheduleItems.map((item) => item.updatedAt || item.createdAt || item.date))
    },
    nextActions: {
      count: appData.actions.filter((task) => !task.done).length,
      lastActivity: getLatestActivityLabelForSection("actions")
    },
    settingsBackup: {
      count: countAllSavedItems(),
      status: backupMeta.lastBackupAt ? "Backed up" : "Backup due",
      lastActivity: backupMeta.lastBackupAt ? formatLatestActivityLabel([backupMeta.lastBackupAt]) : ""
    }
  };

  return runtimeByKey[module.configKey] || { count: 0, lastActivity: "" };
}

function isPlainObject(value) {
  return value && typeof value === "object" && !Array.isArray(value);
}

function getLatestActivityLabelForSection(sectionKey) {
  const valuesBySection = {
    dashboard: [new Date().toLocaleString()],
    projects: [
      ...appData.projects.map((project) => project.createdAt),
      ...appData.projects.flatMap((project) => Array.isArray(project.progressLogs) ? project.progressLogs.map((log) => log.createdAt || log.date) : [])
    ],
    dailyLog: [
      ...appData.dailyLogs.map((log) => log.date || log.createdAt),
      ...appData.dailyNotes.map((note) => note.createdAt)
    ],
    library: appData.library.map((entry) => entry.createdAt),
    archiveLibrary: appData.archiveLibrary.map((entry) => entry.createdAt),
    ideas: appData.ideas.map((entry) => entry.createdAt),
    notes: appData.notes.map((entry) => entry.createdAt),
    links: appData.links.map((entry) => entry.createdAt),
    journal: appData.journal.map((entry) => entry.createdAt),
    content: appData.content.map((entry) => entry.createdAt),
    money: appData.money.map((entry) => entry.createdAt),
    experiments: appData.experiments.map((entry) => entry.date || entry.createdAt),
    websitePipeline: appData.websitePipeline.map((entry) => entry.createdAt),
    actions: appData.actions.map((entry) => entry.createdAt),
    scheduler: scheduleItems.map((entry) => entry.updatedAt || entry.createdAt || entry.date),
    settings: [backupMeta.lastBackupAt].filter(Boolean)
  };

  return formatLatestActivityLabel(valuesBySection[sectionKey] || []);
}

function getLatestActivityLabel(sectionKeys) {
  const values = sectionKeys.flatMap((sectionKey) => {
    if (sectionKey === "dailyNotes") {
      return appData.dailyNotes.map((note) => note.createdAt);
    }

    return (appData[sectionKey] || []).map((entry) => entry.createdAt || entry.date);
  });

  return formatLatestActivityLabel(values);
}

function getLatestActivityLabelForCaptureHistory() {
  return formatLatestActivityLabel((appData.captureHistory || []).map((capture) => capture.createdAt));
}

function formatLatestActivityLabel(values) {
  const latestValue = values
    .filter(Boolean)
    .map((value) => ({ value: value, time: new Date(normalizeActivityDate(value) || value).getTime() }))
    .filter((item) => !Number.isNaN(item.time))
    .sort((firstItem, secondItem) => secondItem.time - firstItem.time)[0];

  if (!latestValue) {
    return "";
  }

  const dateValue = normalizeActivityDate(latestValue.value);
  return dateValue ? formatDateForDisplay(dateValue) : String(latestValue.value);
}

function getActiveSearchResultsPanel() {
  return topSearchResults || globalSearchResults;
}

function getGlobalSearchTerm() {
  const visibleSearchTerm = searchInput ? searchInput.value.trim() : "";
  const legacySearchTerm = globalSearchInput ? globalSearchInput.value.trim() : "";
  return visibleSearchTerm || legacySearchTerm;
}

function hideGlobalSearchResults() {
  [topSearchResults, globalSearchResults].filter(Boolean).forEach((panel) => {
    panel.classList.add("hidden");
    panel.innerHTML = "";
  });
}

function renderGlobalSearchResults(forceMessage = false) {
  const resultsPanel = getActiveSearchResultsPanel();
  if (!resultsPanel) return;

  const rawSearchTerm = getGlobalSearchTerm();
  const searchTerm = rawSearchTerm.toLowerCase();

  if (!searchTerm) {
    if (forceMessage) {
      resultsPanel.classList.remove("hidden");
      resultsPanel.innerHTML = `<div class="empty-state">Type something to search across the Command Center.</div>`;
    } else {
      hideGlobalSearchResults();
    }
    return;
  }

  const results = buildGlobalSearchIndex().filter((item) => {
    return item.searchText.toLowerCase().includes(searchTerm);
  });

  resultsPanel.classList.remove("hidden");

  if (results.length === 0) {
    resultsPanel.innerHTML = `<div class="empty-state">No matching results found.</div>`;
    return;
  }

  resultsPanel.innerHTML = `
    <div class="top-search-summary">
      <strong>${results.length} result${results.length === 1 ? "" : "s"} found</strong>
      <span>Showing the best ${Math.min(results.length, 30)} matches.</span>
    </div>
    <div class="global-results">
      ${results.slice(0, 30).map(renderGlobalSearchResult).join("")}
    </div>
  `;
}

function renderGlobalSearchResult(result) {
  const tagDisplay = result.tags.length > 0
    ? `<div class="tag-list">${result.tags.slice(0, 6).map((tag) => `<span class="tag-pill">${escapeHTML(tag)}</span>`).join("")}</div>`
    : "";
  const dateDisplay = result.date ? `<span>${escapeHTML(formatSearchDate(result.date))}</span>` : "";
  const relatedProjectDisplay = result.relatedProject ? `<span>Project: ${escapeHTML(result.relatedProject)}</span>` : "";
  const projectAttribute = result.projectId ? ` data-search-project-id="${escapeHTML(result.projectId)}"` : "";
  const entryRefAttribute = result.entryRef ? ` data-search-entry-ref="${escapeHTML(result.entryRef)}"` : "";

  return `
    <article class="global-result-card">
      <div class="global-result-header">
        <div>
          <h4>${escapeHTML(result.title)}</h4>
          <div class="global-result-meta">
            <span class="global-result-section">${escapeHTML(result.sectionLabel)}</span>
            ${dateDisplay}
            ${relatedProjectDisplay}
          </div>
        </div>
        <button class="secondary-btn" data-search-open-section="${escapeHTML(result.sectionKey)}"${projectAttribute}${entryRefAttribute} type="button">Open</button>
      </div>
      <p class="global-result-preview">${escapeHTML(result.preview || "No preview available.")}</p>
      ${tagDisplay}
    </article>
  `;
}

function formatSearchDate(value) {
  const rawValue = String(value || "").trim();
  if (!rawValue) return "";
  const localDateValue = rawValue.slice(0, 10);
  return /^\d{4}-\d{2}-\d{2}$/.test(localDateValue) ? formatDateForDisplay(localDateValue) : rawValue;
}

// Build one searchable list from the app's different data shapes.
function buildGlobalSearchIndex() {
  const index = [];

  appData.projects.forEach((project) => {
    index.push(createSearchItem("projects", "Projects", project.name, [
      project.description,
      project.nextAction,
      project.notes,
      project.status,
      project.priority,
      project.relatedProject
    ], project.tags, { date: project.updatedAt || project.createdAt, relatedProject: project.relatedProject || project.name, projectId: project.id }));
  });

  addBasicEntriesToSearch(index, "ideas", "Idea Inbox");
  addBasicEntriesToSearch(index, "library", "Prompt Library");
  addBasicEntriesToSearch(index, "archiveLibrary", "Library");
  addBasicEntriesToSearch(index, "notes", "Notes / Lessons");
  addBasicEntriesToSearch(index, "journal", "Progress Journal");

  appData.links.forEach((resource) => {
    index.push(createSearchItem("links", "Useful Links / Resources", resource.title, [
      resource.url,
      resource.category,
      resource.description,
      resource.relatedProject
    ], resource.tags, { date: resource.updatedAt || resource.createdAt, relatedProject: resource.relatedProject }));
  });

  appData.dailyNotes.forEach((note) => {
    index.push(createSearchItem("dashboard", "Dashboard Daily Thought", note.title, [note.body], [], { date: note.updatedAt || note.createdAt }));
  });

  appData.dailyLogs.forEach((log) => {
    index.push(createSearchItem("dailyLog", "Daily Notes / Learning Log", formatDateForDisplay(log.date), [
      log.focus,
      log.learned,
      log.built,
      log.confused,
      log.remember,
      log.nextSteps
    ], [], { date: log.date || log.updatedAt || log.createdAt }));
  });

  appData.actions.forEach((task) => {
    index.push(createSearchItem("actions", "Next Actions", task.title, [
      task.relatedProject,
      task.priority,
      task.dueDate,
      task.notes,
      task.done ? "done" : "not done"
    ], task.tags, { date: task.dueDate || task.updatedAt || task.createdAt, relatedProject: task.relatedProject }));
  });

  appData.content.forEach((contentIdea) => {
    index.push(createSearchItem("content", "Content Studio", contentIdea.title, [
      contentIdea.contentType,
      contentIdea.platform,
      contentIdea.status,
      contentIdea.hook,
      contentIdea.outline,
      contentIdea.relatedProject
    ], contentIdea.tags, { date: contentIdea.updatedAt || contentIdea.createdAt, relatedProject: contentIdea.relatedProject }));
  });

  appData.money.forEach((moneyIdea) => {
    index.push(createSearchItem("money", "Money Lab", moneyIdea.title, [
      moneyIdea.type,
      moneyIdea.status,
      moneyIdea.difficulty,
      moneyIdea.potential,
      moneyIdea.firstStep,
      moneyIdea.notes,
      moneyIdea.relatedProject,
      moneyIdea.relatedContentIdea
    ], moneyIdea.tags, { date: moneyIdea.updatedAt || moneyIdea.createdAt, relatedProject: moneyIdea.relatedProject }));
  });

  appData.experiments.forEach((experiment) => {
    index.push(createSearchItem("experiments", "Codex Experiments", experiment.name, [
      experiment.date,
      experiment.toolUsed,
      experiment.promptUsed,
      experiment.goal,
      experiment.result,
      experiment.worked,
      experiment.failed,
      experiment.lesson,
      experiment.nextStep,
      experiment.relatedProject
    ], experiment.tags, { date: experiment.date || experiment.updatedAt || experiment.createdAt, relatedProject: experiment.relatedProject }));
  });

  appData.websitePipeline.forEach((item) => {
    index.push(createSearchItem("websitePipeline", "Website Pipeline", item.title, [
      item.sourceType,
      item.contentFormat,
      item.status,
      item.mainIdea,
      item.draftNotes,
      item.relatedProject,
      item.relatedAiLibraryNote,
      item.relatedContentIdea
    ], item.tags, { date: item.updatedAt || item.createdAt, relatedProject: item.relatedProject }));
  });

  scheduleItems.forEach((item) => {
    index.push(createSearchItem("scheduler", "Scheduler / Calendar", item.title, [
      item.date,
      item.startTime,
      item.endTime,
      item.type,
      item.relatedProject,
      item.priority,
      item.notes,
      item.done ? "done" : "open"
    ], [], { date: item.date || item.updatedAt || item.createdAt, relatedProject: item.relatedProject }));
  });

  moneyEntries.forEach((entry) => {
    index.push(createSearchItem("moneyTracker", "Money Tracker", entry.title, [
      entry.type,
      entry.amount,
      entry.date,
      entry.category,
      entry.relatedProject,
      entry.paymentMethod,
      entry.recurring,
      entry.notes
    ], [], { date: entry.date || entry.updatedAt || entry.createdAt, relatedProject: entry.relatedProject }));
  });

  moneyBills.forEach((bill) => {
    index.push(createSearchItem("moneyTracker", "Money Tracker Bills", bill.name, [
      bill.amount,
      bill.dueDate,
      bill.category,
      bill.frequency,
      bill.paymentMethod,
      bill.status,
      bill.notes
    ], [], { date: bill.dueDate || bill.updatedAt || bill.createdAt }));
  });

  moneyGoals.forEach((goal) => {
    index.push(createSearchItem("moneyTracker", "Money Tracker Goals", goal.name, [
      goal.targetAmount,
      goal.currentAmount,
      goal.category,
      goal.deadline,
      goal.notes
    ], [], { date: goal.deadline || goal.updatedAt || goal.createdAt }));
  });

  moneyBudgets.forEach((budget) => {
    index.push(createSearchItem("moneyTracker", "Money Tracker Budgets", budget.category, [
      budget.monthlyBudget,
      budget.updatedAt,
      budget.createdAt
    ], [], { date: budget.updatedAt || budget.createdAt }));
  });

  weeklyGoals.forEach((goal) => {
    index.push(createSearchItem("journal", "Weekly Goals", goal.title, [
      goal.deadline,
      goal.priority,
      goal.relatedProject,
      goal.status,
      goal.notes
    ], [], { date: goal.deadline || goal.updatedAt || goal.createdAt, relatedProject: goal.relatedProject }));
  });

  (appData.captureHistory || []).forEach((capture) => {
    index.push(createSearchItem("quickCapture", "Quick Capture History", capture.title, [
      capture.details,
      capture.intent,
      capture.relatedProject,
      (capture.destinations || []).map(getCaptureDestinationLabel).join(" "),
      capture.createdAt
    ], capture.tags, { date: capture.createdAt, relatedProject: capture.relatedProject }));
  });

  addProjectWorkspaceItemsToSearch(index);

  return index;
}

function addBasicEntriesToSearch(index, sectionKey, sectionLabel) {
  appData[sectionKey].forEach((entry, entryIndex) => {
    const extraFields = sectionKey === "ideas"
      ? [entry.title, entry.description, entry.trigger, entry.action, entry.tool, entry.status, entry.value, entry.difficulty, entry.notes, entry.relatedProject]
      : [];
    const archiveNote = sectionKey === "archiveLibrary" ? normalizeArchiveLibraryEntry(entry, entryIndex) : null;
    const title = archiveNote ? archiveNote.title : entry.title || getFirstLine(entry.text || entry.body || entry.content || entry.note || entry.description || entry.summary || "");
    const fields = archiveNote ? [archiveNote.fullText, archiveNote.body] : [entry.text, entry.body, entry.content, entry.note, entry.description, entry.summary, entry.details, entry.notes, ...extraFields];
    index.push(createSearchItem(sectionKey, sectionLabel, title, fields, archiveNote ? archiveNote.tags : entry.tags, {
      date: entry.updatedAt || entry.createdAt || entry.date,
      relatedProject: entry.relatedProject,
      entryRef: archiveNote ? archiveNote.ref : ""
    }));
  });
}

function addProjectWorkspaceItemsToSearch(index) {
  const workspaceSections = [
    { key: "resources", label: "Project Resources", titleFields: ["title", "name", "tool", "url"], fields: ["type", "url", "notes", "description", "purpose", "howItHelps"] },
    { key: "stepsTaken", label: "Project Steps Taken", titleFields: ["title", "action"], fields: ["date", "result", "outcome", "notes", "relatedCodexPrompt"] },
    { key: "nextSteps", label: "Project Next Steps", titleFields: ["title"], fields: ["priority", "dueDate", "status", "notes"] },
    { key: "notes", label: "Project Notes", titleFields: ["title"], fields: ["body", "text", "note", "content", "createdAt", "updatedAt"] },
    { key: "brainstorming", label: "Project Brainstorming", titleFields: ["title"], fields: ["type", "priority", "status", "body", "note", "notes"] },
    { key: "rules", label: "Project Rules", titleFields: ["title", "rule"], fields: ["type", "category", "body", "text", "notes"] },
    { key: "codexPrompts", label: "Project Codex Prompts", titleFields: ["title", "promptTitle"], fields: ["purpose", "status", "body", "prompt", "notes"] },
    { key: "workflowItems", label: "Project Workflow", titleFields: ["title"], fields: ["stage", "status", "note", "notes"] },
    { key: "buildLogs", label: "Project Build Logs", titleFields: ["title", "whatChanged"], fields: ["date", "result", "notes", "relatedCodexPrompt"] },
    { key: "bugs", label: "Project Bugs / Fixes", titleFields: ["title", "bugTitle"], fields: ["status", "severity", "fixNotes", "notes", "date"] }
  ];

  Object.entries(projectWorkspaces || {}).forEach(([projectId, workspace]) => {
    if (!isPlainObject(workspace)) return;
    const project = appData.projects.find((item) => item.id === projectId);
    const projectName = project ? project.name : "Project";
    const brief = isPlainObject(workspace.brief) ? workspace.brief : {};
    const briefFields = [
      brief.goal,
      brief.whyItMatters,
      brief.successLooksLike,
      brief.currentStatus,
      brief.mainPriority,
      projectName
    ];
    if (briefFields.some(Boolean)) {
      index.push(createSearchItem("projects", "Project Brief", `${projectName} Brief`, briefFields, project ? project.tags : [], {
        projectId,
        relatedProject: projectName,
        date: workspace.updatedAt || project?.updatedAt || project?.createdAt
      }));
    }

    workspaceSections.forEach((section) => {
      const items = Array.isArray(workspace[section.key]) ? workspace[section.key] : [];
      items.forEach((item) => {
        const title = getSearchItemValue(item, section.titleFields) || getSearchItemValue(item, section.fields) || `${projectName} item`;
        const fields = [projectName, ...section.fields.map((field) => getSearchItemValue(item, [field]))];
        index.push(createSearchItem("projects", section.label, title, fields, project ? project.tags : [], {
          projectId,
          relatedProject: projectName,
          date: getSearchItemValue(item, ["date", "dueDate", "updatedAt", "createdAt"])
        }));
      });
    });
  });
}

function getSearchItemValue(item, keys) {
  if (typeof item === "string") return item;
  if (!isPlainObject(item)) return "";
  return keys.map((key) => item[key]).filter(Boolean).join(" ");
}

function createSearchItem(sectionKey, sectionLabel, title, fields, tags = [], meta = {}) {
  const cleanTags = Array.isArray(tags) ? tags : [];
  const cleanFields = Array.isArray(fields) ? fields.map((field) => String(field || "")) : [];
  const allText = [
    sectionLabel,
    title,
    meta.relatedProject,
    meta.date,
    ...cleanFields,
    ...cleanTags
  ].filter(Boolean).join(" ");

  return {
    sectionKey: sectionKey,
    sectionLabel: sectionLabel,
    title: String(title || "Untitled"),
    preview: makeSnippet(String(cleanFields.filter(Boolean).join(" ") || title || "")),
    tags: cleanTags,
    date: meta.date || "",
    relatedProject: meta.relatedProject || "",
    projectId: meta.projectId || "",
    entryRef: meta.entryRef || "",
    searchText: allText
  };
}

function getFirstLine(text) {
  if (!text) {
    return "Untitled";
  }

  return text.split("\n")[0].trim() || "Untitled";
}

function makeSnippet(text) {
  const compactText = text.replace(/\s+/g, " ").trim();

  if (compactText.length <= 170) {
    return compactText;
  }

  return compactText.slice(0, 170) + "...";
}

function extractFirstUrl(text) {
  const match = text.match(/https?:\/\/\S+|www\.\S+/i);

  return match ? match[0] : "";
}

function normalizeUrl(url) {
  const trimmedUrl = (url || "").trim();

  if (!trimmedUrl) {
    return "";
  }

  if (trimmedUrl.startsWith("http://") || trimmedUrl.startsWith("https://")) {
    return trimmedUrl;
  }

  return `https://${trimmedUrl}`;
}

function sortBasicItems(firstItem, secondItem, sortMode) {
  if (sortMode === "oldest") {
    return compareDates(firstItem.createdAt, secondItem.createdAt);
  }

  if (sortMode === "pinned") {
    return comparePinned(firstItem, secondItem) || compareDates(secondItem.createdAt, firstItem.createdAt);
  }

  if (sortMode === "title") {
    const firstTitle = firstItem.title || firstItem.name || getFirstLine(firstItem.text || firstItem.body || firstItem.content || firstItem.note || firstItem.description || firstItem.summary || "");
    const secondTitle = secondItem.title || secondItem.name || getFirstLine(secondItem.text || secondItem.body || secondItem.content || secondItem.note || secondItem.description || secondItem.summary || "");
    return firstTitle.localeCompare(secondTitle);
  }

  return compareDates(secondItem.createdAt, firstItem.createdAt);
}

function sortStructuredItems(firstItem, secondItem, sortMode, titleKey) {
  if (sortMode === "oldest") {
    return compareDates(firstItem.createdAt, secondItem.createdAt);
  }

  if (sortMode === "pinned") {
    return comparePinned(firstItem, secondItem) || compareDates(secondItem.createdAt, firstItem.createdAt);
  }

  if (sortMode === "priority") {
    return comparePriority(firstItem.priority, secondItem.priority) || compareDates(secondItem.createdAt, firstItem.createdAt);
  }

  if (sortMode === "status") {
    return String(firstItem.status || "").localeCompare(String(secondItem.status || ""));
  }

  if (sortMode === "title") {
    return String(firstItem[titleKey] || "").localeCompare(String(secondItem[titleKey] || ""));
  }

  return compareDates(secondItem.createdAt, firstItem.createdAt);
}

function comparePinned(firstItem, secondItem) {
  if (firstItem.pinned === secondItem.pinned) {
    return 0;
  }

  return firstItem.pinned ? -1 : 1;
}

function comparePriority(firstPriority, secondPriority) {
  const priorityRank = {
    High: 1,
    Medium: 2,
    Low: 3
  };

  return (priorityRank[firstPriority] || 99) - (priorityRank[secondPriority] || 99);
}

function compareDates(firstDate, secondDate) {
  return new Date(firstDate || 0) - new Date(secondDate || 0);
}

// Convert comma-separated tag text into a clean array of unique tags.
function parseTags(tagText) {
  return tagText
    .split(",")
    .map((tag) => tag.trim())
    .filter((tag) => tag.length > 0)
    .filter((tag, index, allTags) => {
      return allTags.findIndex((item) => item.toLowerCase() === tag.toLowerCase()) === index;
    });
}

function getTodayDateValue() {
  return new Date().toISOString().slice(0, 10);
}

function getLocalDateValue(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function getLocalMonthValue(date = new Date()) {
  return getLocalDateValue(date).slice(0, 7);
}

function normalizeDateValue(dateValue) {
  return typeof dateValue === "string" && /^\d{4}-\d{2}-\d{2}$/.test(dateValue) ? dateValue : "";
}

function formatDateForDisplay(dateValue) {
  if (!dateValue) {
    return "No date";
  }

  const date = new Date(dateValue + "T00:00:00");

  return date.toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric"
  });
}

// Prevent typed user content from being treated as HTML.
function escapeHTML(value) {
  return String(value || "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

navItems.forEach((item) => {
  item.addEventListener("click", () => {
    showSection(item.dataset.section);
  });
});

focusTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    setFocusView(tab.dataset.focusView);
  });
});

if (viewDemoDashboardLink) {
  viewDemoDashboardLink.addEventListener("click", (event) => {
    event.preventDefault();
    showSection("dashboard");
    setFocusView("today");
    document.querySelector("#dashboard").scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

document.addEventListener("submit", (event) => {
  const form = event.target;
  const sectionKey = form.dataset.form;

  if (form.dataset.progressForm) {
    event.preventDefault();
    addProgressLog(form.dataset.progressForm, form);
    return;
  }

  if (form.dataset.missionLogForm) {
    event.preventDefault();
    addMissionLog(form);
    return;
  }

  if (form.dataset.projectForm) {
    event.preventDefault();
    addProject(form);
    return;
  }

  if (form.dataset.projectBriefForm) {
    event.preventDefault();
    saveProjectBrief(form.dataset.projectBriefForm, form);
    return;
  }

  if (form.dataset.projectWorkspaceForm) {
    event.preventDefault();
    addProjectWorkspaceItem(form.dataset.projectId, form.dataset.projectWorkspaceForm, form);
    return;
  }

  if (form.dataset.projectActionForm) {
    event.preventDefault();
    addProjectActionFromWorkspace(form.dataset.projectActionForm, form);
    return;
  }

  if (form.dataset.taskForm) {
    event.preventDefault();
    addTask(form);
    return;
  }

  if (form.dataset.dailyLogForm) {
    event.preventDefault();
    addDailyLog(form);
    return;
  }

  if (form.dataset.weeklyGoalForm) {
    event.preventDefault();
    saveWeeklyGoalFromForm(form);
    return;
  }

  if (form.dataset.scheduleForm) {
    event.preventDefault();
    addScheduleItem(form);
    return;
  }

  if (form.dataset.moneyTrackerEntryForm) {
    event.preventDefault();
    saveMoneyTrackerEntryFromForm(form);
    return;
  }

  if (form.dataset.moneyGoalForm) {
    event.preventDefault();
    saveMoneyGoalFromForm(form);
    return;
  }

  if (form.dataset.moneyBudgetForm) {
    event.preventDefault();
    saveMoneyBudgetFromForm(form);
    return;
  }

  if (form.dataset.moneyBillForm) {
    event.preventDefault();
    saveMoneyBillFromForm(form);
    return;
  }

  if (form.dataset.contentForm) {
    event.preventDefault();
    addContentIdea(form);
    return;
  }

  if (form.dataset.moneyForm) {
    event.preventDefault();
    addMoneyIdea(form);
    return;
  }

  if (form.dataset.experimentForm) {
    event.preventDefault();
    addExperiment(form);
    return;
  }

  if (form.dataset.pipelineForm) {
    event.preventDefault();
    addPipelineItem(form);
    return;
  }

  if (form.dataset.resourceForm) {
    event.preventDefault();
    addResource(form);
    return;
  }

  if (form.dataset.automationForm) {
    event.preventDefault();
    addAutomationIdea(form);
    return;
  }

  if (form.dataset.libraryForm) {
    event.preventDefault();
    addArchiveLibraryEntry(form);
    return;
  }

  if (form.dataset.quickCapturePageForm) {
    event.preventDefault();
    saveQuickCapture(form);
    return;
  }

  if (form.dataset.promptLibraryForm) {
    event.preventDefault();
    addPromptLibraryEntry(form);
    return;
  }

  if (form.dataset.customModuleForm) {
    event.preventDefault();
    createCustomModule(form);
    return;
  }

  if (form.dataset.editCustomModule) {
    event.preventDefault();
    saveEditedCustomModule(form.dataset.editCustomModule, form);
    return;
  }

  if (form.dataset.customModuleItemForm) {
    event.preventDefault();
    addCustomModuleItem(form.dataset.customModuleItemForm, form);
    return;
  }

  if (!sectionKey) {
    return;
  }

  event.preventDefault();

  const textarea = form.querySelector("textarea");
  const text = textarea.value.trim();

  if (text) {
    addEntry(sectionKey, text);
    textarea.value = "";
    form.querySelector(".tag-input").value = "";
  }
});

document.addEventListener("click", (event) => {
  const deleteButton = event.target.closest("[data-delete-id]");
  const doneButton = event.target.closest("[data-done-id]");
  const matrixDoneCheckbox = event.target.closest("[data-matrix-done-id]");
  const deleteNoteButton = event.target.closest("[data-delete-note-id]");
  const editButton = event.target.closest("[data-edit-id]");
  const saveEditButton = event.target.closest("[data-save-edit-id]");
  const cancelEditButton = event.target.closest("[data-cancel-edit]");
  const pinButton = event.target.closest("[data-pin-id]");
  const editProjectButton = event.target.closest("[data-edit-project-id]");
  const saveProjectButton = event.target.closest("[data-save-project-id]");
  const cancelProjectButton = event.target.closest("[data-cancel-project-edit]");
  const toggleProjectSectionButton = event.target.closest("[data-toggle-project-section]");
  const editProjectSectionButton = event.target.closest("[data-edit-project-section]");
  const openProjectWorkspaceButton = event.target.closest("[data-open-project-workspace]");
  const backProjectHubButton = event.target.closest("[data-back-project-hub]");
  const deleteProjectWorkspaceItemButton = event.target.closest("[data-delete-project-workspace-item]");
  const editProjectWorkspaceItemButton = event.target.closest("[data-edit-project-workspace-item]");
  const toggleProjectWorkspaceItemButton = event.target.closest("[data-toggle-project-workspace-item]");
  const toggleProjectWorkspaceSectionButton = event.target.closest("[data-toggle-project-workspace-section]");
  const editProjectWorkspaceSectionButton = event.target.closest("[data-edit-project-workspace-section]");
  const toggleProjectLocalTaskButton = event.target.closest("[data-toggle-project-local-task]");
  const editTaskButton = event.target.closest("[data-edit-task-id]");
  const editDashboardTaskButton = event.target.closest("[data-edit-dashboard-task-id]");
  const toggleDashboardRemindersButton = event.target.closest("[data-toggle-dashboard-reminders]");
  const scrollProjectIntakeButton = event.target.closest("[data-scroll-project-intake]");
  const toggleProjectActivityButton = event.target.closest("[data-toggle-project-activity]");
  const saveTaskButton = event.target.closest("[data-save-task-id]");
  const cancelTaskButton = event.target.closest("[data-cancel-task-edit]");
  const toggleNextActionNoteButton = event.target.closest("[data-toggle-next-action-note]");
  const toggleNextActionSectionButton = event.target.closest("[data-toggle-next-action-section]");
  const editNextActionSectionButton = event.target.closest("[data-edit-next-action-section]");
  const scrollActionsAddButton = event.target.closest("[data-scroll-actions-add]");
  const editDailyLogButton = event.target.closest("[data-edit-daily-log-id]");
  const saveDailyLogButton = event.target.closest("[data-save-daily-log-id]");
  const cancelDailyLogButton = event.target.closest("[data-cancel-daily-log-edit]");
  const deleteDailyLogButton = event.target.closest("[data-delete-daily-log-id]");
  const deleteDailyLearningButton = event.target.closest("[data-delete-daily-learning-kind]");
  const toggleDailyLearningLogButton = event.target.closest("[data-toggle-daily-learning-log]");
  const openDailyLearningLogButton = event.target.closest("[data-open-daily-learning-log]");
  const scrollDailyLearningButton = event.target.closest("[data-scroll-daily-learning]");
  const editDailyLearningSectionButton = event.target.closest("[data-edit-daily-learning-section]");
  const learningFilterButton = event.target.closest("[data-learning-filter]");
  const toggleJournalEntryButton = event.target.closest("[data-toggle-journal-entry]");
  const toggleJournalSectionButton = event.target.closest("[data-toggle-journal-section]");
  const editJournalSectionButton = event.target.closest("[data-edit-journal-section]");
  const editWeeklyGoalButton = event.target.closest("[data-edit-weekly-goal]");
  const deleteWeeklyGoalButton = event.target.closest("[data-delete-weekly-goal]");
  const toggleWeeklyGoalStatusButton = event.target.closest("[data-toggle-weekly-goal-status]");
  const cancelWeeklyGoalEditButton = event.target.closest("[data-cancel-weekly-goal-edit]");
  const editContentButton = event.target.closest("[data-edit-content-id]");
  const saveContentButton = event.target.closest("[data-save-content-id]");
  const cancelContentButton = event.target.closest("[data-cancel-content-edit]");
  const editContentStudioSectionButton = event.target.closest("[data-edit-content-studio-section]");
  const editMoneyButton = event.target.closest("[data-edit-money-id]");
  const saveMoneyButton = event.target.closest("[data-save-money-id]");
  const cancelMoneyButton = event.target.closest("[data-cancel-money-edit]");
  const editExperimentButton = event.target.closest("[data-edit-experiment-id]");
  const saveExperimentButton = event.target.closest("[data-save-experiment-id]");
  const cancelExperimentButton = event.target.closest("[data-cancel-experiment-edit]");
  const editPipelineButton = event.target.closest("[data-edit-pipeline-id]");
  const savePipelineButton = event.target.closest("[data-save-pipeline-id]");
  const cancelPipelineButton = event.target.closest("[data-cancel-pipeline-edit]");
  const editScheduleButton = event.target.closest("[data-edit-schedule-id]");
  const saveScheduleButton = event.target.closest("[data-save-schedule-id]");
  const cancelScheduleButton = event.target.closest("[data-cancel-schedule-edit]");
  const deleteScheduleButton = event.target.closest("[data-delete-schedule-id]");
  const toggleScheduleButton = event.target.closest("[data-toggle-schedule-id]");
  const schedulerDateButton = event.target.closest("[data-scheduler-date]");
  const schedulerMonthButton = event.target.closest("[data-scheduler-month]");
  const schedulerFilterButton = event.target.closest("[data-scheduler-filter]");
  const moneyEntryModeButton = event.target.closest("[data-money-entry-mode]");
  const editMoneyTrackerEntryButton = event.target.closest("[data-edit-money-entry-id]");
  const deleteMoneyTrackerEntryButton = event.target.closest("[data-delete-money-entry-id]");
  const cancelMoneyTrackerEntryButton = event.target.closest("[data-cancel-money-entry-edit]");
  const editMoneyGoalButton = event.target.closest("[data-edit-money-goal-id]");
  const deleteMoneyGoalButton = event.target.closest("[data-delete-money-goal-id]");
  const cancelMoneyGoalButton = event.target.closest("[data-cancel-money-goal-edit]");
  const editMoneyBudgetButton = event.target.closest("[data-edit-money-budget-id]");
  const deleteMoneyBudgetButton = event.target.closest("[data-delete-money-budget-id]");
  const cancelMoneyBudgetButton = event.target.closest("[data-cancel-money-budget-edit]");
  const editMoneyBillButton = event.target.closest("[data-edit-money-bill-id]");
  const deleteMoneyBillButton = event.target.closest("[data-delete-money-bill-id]");
  const cancelMoneyBillButton = event.target.closest("[data-cancel-money-bill-edit]");
  const markMoneyBillPaidButton = event.target.closest("[data-mark-money-bill-paid]");
  const toggleMoneySectionButton = event.target.closest("[data-toggle-money-section]");
  const editMoneySectionButton = event.target.closest("[data-edit-money-section]");
  const searchOpenButton = event.target.closest("[data-search-open-section]");
  const goSectionButton = event.target.closest("[data-go-section]");
  const exportBackupButton = event.target.closest("#exportBackupBtn");
  const clearAllDataButton = event.target.closest("#clearAllDataBtn");
  const savePreferencesButton = event.target.closest("#savePreferencesBtn");
  const showNoteTemplateGuideButton = event.target.closest("#showNoteTemplateGuideBtn");
  const editResourceButton = event.target.closest("[data-edit-resource-id]");
  const saveResourceButton = event.target.closest("[data-save-resource-id]");
  const cancelResourceButton = event.target.closest("[data-cancel-resource-edit]");
  const importAiLibraryButton = event.target.closest("#importAiLibraryBtn");
  const globalPasteNoteButton = event.target.closest("#globalPasteNoteBtn");
  const sidebarPasteNoteButton = event.target.closest("[data-sidebar-paste-note]");
  const appLauncherPasteNoteButton = event.target.closest("[data-app-launcher-paste-note]");
  const openCustomModuleButton = event.target.closest("[data-open-custom-module]");
  const editModuleButton = event.target.closest("[data-edit-module]");
  const deleteCustomItemButton = event.target.closest("[data-delete-custom-item-id]");
  const collapseButton = event.target.closest("[data-collapse-toggle]");
  const addWidgetButton = event.target.closest("[data-add-widget-item]");
  const editWidgetButton = event.target.closest("[data-edit-widget-item]");
  const deleteWidgetButton = event.target.closest("[data-delete-widget-item]");
  const toggleReminderReadButton = event.target.closest("[data-toggle-reminder-read]");
  const toggleActionNoteButton = event.target.closest("[data-toggle-action-note]");
  const editDashboardStatusButton = event.target.closest("[data-edit-dashboard-status]");
  const toggleDashboardStatusButton = event.target.closest("[data-toggle-dashboard-status]");
  const editDashboardFinancialButton = event.target.closest("[data-edit-dashboard-financial]");
  const toggleDashboardFinancialButton = event.target.closest("[data-toggle-dashboard-financial]");
  const editDashboardQueueButton = event.target.closest("[data-edit-dashboard-queue-section]");
  const toggleDashboardQueueButton = event.target.closest("[data-toggle-dashboard-queue-section]");
  const toggleCommandNavigationButton = event.target.closest("[data-toggle-command-navigation]");
  const editCommandNavigationMetaButton = event.target.closest("[data-edit-command-navigation-meta]");
  const toggleCommandNavigationCustomizeButton = event.target.closest("[data-toggle-command-navigation-customize]");
  const resetCommandNavigationButton = event.target.closest("[data-reset-command-navigation]");
  const moveCommandShortcutButton = event.target.closest("[data-move-command-shortcut]");
  const editCommandShortcutButton = event.target.closest("[data-edit-command-shortcut]");
  const editVisibleMissionButton = event.target.closest("#editVisibleMissionBtn");
  const dashboardStructuredNoteButton = event.target.closest("#openStructuredNoteFromDashboard");
  const libraryCategoryButton = event.target.closest("[data-library-category-filter]");
  const openLibraryButton = event.target.closest("[data-open-library-ref]");
  const copyLibraryButton = event.target.closest("[data-copy-library-id]");
  const promptCategoryButton = event.target.closest("[data-prompt-category-filter]");
  const copyPromptButton = event.target.closest("[data-copy-prompt-id]");
  const createActionFromPromptButton = event.target.closest("[data-create-action-from-prompt-id]");
  const editPromptPanelButton = event.target.closest("[data-edit-prompt-panel]");
  const addPromptPanelButton = event.target.closest("[data-add-prompt-panel]");
  const editCapturePanelButton = event.target.closest("[data-edit-capture-panel]");
  const quickRouteButton = event.target.closest("[data-quick-route]");
  const previewPageCaptureButton = event.target.closest("[data-preview-page-capture]");
  const openQuickCapturePageModalButton = event.target.closest("#openQuickCapturePageModal");
  const brainNodeButton = event.target.closest("[data-brain-node]");
  const brainFilterButton = event.target.closest("[data-brain-filter]");
  const brainOpenButton = event.target.closest("[data-brain-open]");
  const brainFocusButton = event.target.closest("[data-brain-focus]");
  const resourceFilterButton = event.target.closest("[data-resource-filter]");
  const editResearchSectionButton = event.target.closest("[data-edit-research-section]");
  const scrollResearchAddButton = event.target.closest("[data-scroll-research-add]");
  const automationFilterButton = event.target.closest("[data-automation-filter]");
  const editAutomationSectionButton = event.target.closest("[data-edit-automation-section]");
  const scrollAutomationAddButton = event.target.closest("[data-scroll-automation-add]");
  const saveAutomationButton = event.target.closest("[data-save-automation-id]");
  const moneyLabFilterButton = event.target.closest("[data-money-lab-filter]");
  const editMoneyLabSectionButton = event.target.closest("[data-edit-money-lab-section]");
  const scrollMoneyLabAddButton = event.target.closest("[data-scroll-money-lab-add]");

  if (brainNodeButton) {
    selectedBrainNodeId = brainNodeButton.dataset.brainNode;
    if (brainNodeButton.classList.contains("is-filtered")) {
      brainCategoryFilter = "All";
      if (brainSearch) brainSearch.value = "";
    }
    renderBrainPage();
  }

  if (brainFilterButton) {
    brainCategoryFilter = brainFilterButton.dataset.brainFilter;
    renderBrainPage();
  }

  if (brainOpenButton) {
    showSection(brainOpenButton.dataset.brainOpen);
  }

  if (brainFocusButton) {
    selectedBrainNodeId = brainFocusButton.dataset.brainFocus;
    brainFocusMode = !brainFocusMode;
    renderBrainPage();
  }

  if (resourceFilterButton) {
    resourceFilter = resourceFilterButton.dataset.resourceFilter || "all";
    renderResources();
  }

  if (editResearchSectionButton) {
    editResearchSection(editResearchSectionButton.dataset.editResearchSection);
  }

  if (scrollResearchAddButton) {
    collapseState["research:add"] = false;
    saveCollapseState();
    applyCollapseState();
    document.querySelector("[data-collapse-id='research:add']")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  if (automationFilterButton) {
    automationFilter = automationFilterButton.dataset.automationFilter || "all";
    renderAutomationIdeas();
  }

  if (editAutomationSectionButton) {
    editAutomationSection(editAutomationSectionButton.dataset.editAutomationSection);
  }

  if (scrollAutomationAddButton) {
    collapseState["automation:add"] = false;
    saveCollapseState();
    applyCollapseState();
    document.querySelector("[data-collapse-id='automation:add']")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  if (saveAutomationButton) {
    const card = saveAutomationButton.closest("[data-automation-card]");
    saveEditedAutomationIdea(saveAutomationButton.dataset.saveAutomationId, card);
  }

  if (moneyLabFilterButton) {
    moneyLabFilter = moneyLabFilterButton.dataset.moneyLabFilter || "all";
    renderMoneyLab();
  }

  if (editMoneyLabSectionButton) {
    editMoneyLabSection(editMoneyLabSectionButton.dataset.editMoneyLabSection);
  }

  if (editContentStudioSectionButton) {
    editContentStudioSection(editContentStudioSectionButton.dataset.editContentStudioSection);
  }

  if (scrollMoneyLabAddButton) {
    collapseState["moneyLab:add"] = false;
    saveCollapseState();
    applyCollapseState();
    document.querySelector("[data-collapse-id='moneyLab:add']")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  if (collapseButton) {
    toggleCollapse(collapseButton.dataset.collapseToggle);
  }

  if (openCustomModuleButton) {
    openCustomModule(openCustomModuleButton.dataset.openCustomModule);
  }

  if (editModuleButton) {
    openModuleEditor(editModuleButton.dataset.editModule);
  }

  if (deleteCustomItemButton) {
    deleteCustomModuleItem(deleteCustomItemButton.dataset.deleteCustomModuleId, deleteCustomItemButton.dataset.deleteCustomItemId);
  }

  if (addWidgetButton) {
    addDashboardWidgetItem(addWidgetButton.dataset.addWidgetItem);
  }

  if (editWidgetButton) {
    editDashboardWidgetItem(editWidgetButton.dataset.editWidgetItem, editWidgetButton.dataset.widgetItemId);
  }

  if (deleteWidgetButton) {
    deleteDashboardWidgetItem(deleteWidgetButton.dataset.deleteWidgetItem, deleteWidgetButton.dataset.widgetItemId);
  }

  if (toggleReminderReadButton) {
    toggleDashboardReminderRead(toggleReminderReadButton.dataset.toggleReminderRead);
  }

  if (toggleDashboardRemindersButton) {
    showAllDashboardReminders = !showAllDashboardReminders;
    renderDashboardWidgetList("reminders", "#dashboardRemindersList");
  }

  if (toggleActionNoteButton) {
    toggleDashboardActionNote(toggleActionNoteButton.dataset.toggleActionNote);
  }

  if (editDashboardStatusButton) {
    editDashboardStatusCard();
  }

  if (toggleDashboardStatusButton) {
    toggleDashboardStatusCard();
  }

  if (editDashboardFinancialButton) {
    editDashboardFinancialSnapshot();
  }

  if (toggleDashboardFinancialButton) {
    toggleDashboardFinancialSnapshot();
  }

  if (editDashboardQueueButton) {
    editDashboardQueueSection(editDashboardQueueButton.dataset.editDashboardQueueSection);
  }

  if (toggleDashboardQueueButton) {
    toggleDashboardQueueSection(toggleDashboardQueueButton.dataset.toggleDashboardQueueSection);
  }

  if (toggleCommandNavigationButton) {
    toggleCommandNavigationPanel();
  }

  if (editCommandNavigationMetaButton) {
    editCommandNavigationMeta();
  }

  if (toggleCommandNavigationCustomizeButton) {
    commandNavigationCustomizeMode = !commandNavigationCustomizeMode;
    renderDashboardCommandNavigation();
  }

  if (resetCommandNavigationButton) {
    resetCommandNavigationSettings();
  }

  if (moveCommandShortcutButton) {
    moveCommandNavigationShortcut(moveCommandShortcutButton.dataset.moveCommandShortcut, moveCommandShortcutButton.dataset.moveDirection);
  }

  if (editCommandShortcutButton) {
    editCommandNavigationShortcut(editCommandShortcutButton.dataset.editCommandShortcut);
  }

  if (editVisibleMissionButton) {
    editVisibleMission();
  }

  if (libraryCategoryButton) {
    libraryCategoryFilter = libraryCategoryButton.dataset.libraryCategoryFilter || "";
    renderArchiveLibraryPage();
  }

  if (openLibraryButton) {
    openArchiveLibraryEntry(openLibraryButton.dataset.openLibraryRef);
  }

  if (copyLibraryButton) {
    copyLibraryEntry(copyLibraryButton.dataset.copyLibraryId);
  }

  if (promptCategoryButton) {
    promptCategoryFilter = promptCategoryButton.dataset.promptCategoryFilter || "";
    renderPromptLibraryPage();
  }

  if (copyPromptButton) {
    copyPromptEntry(copyPromptButton.dataset.copyPromptId);
  }

  if (createActionFromPromptButton) {
    createActionFromPrompt(createActionFromPromptButton.dataset.createActionFromPromptId);
  }

  if (editPromptPanelButton) {
    editPromptPanel(editPromptPanelButton.dataset.editPromptPanel);
  }

  if (addPromptPanelButton) {
    addCustomPromptPanel();
  }

  if (editCapturePanelButton) {
    editQuickCapturePanel(editCapturePanelButton.dataset.editCapturePanel);
  }

  if (quickRouteButton) {
    applyQuickCaptureRoute(quickRouteButton.dataset.quickRoute);
  }

  if (previewPageCaptureButton) {
    const form = previewPageCaptureButton.closest("form");
    previewQuickCaptureRoutesForForm(form, form.querySelector("[data-capture-preview]"));
  }

  if (openQuickCapturePageModalButton) {
    openQuickCapture();
  }
  const pasteStructuredNoteButton = event.target.closest("#pasteStructuredNoteBtn");
  const toggleProgressButton = event.target.closest("[data-toggle-progress-project-id]");
  const editProgressButton = event.target.closest("[data-edit-progress-log-id]");
  const saveProgressButton = event.target.closest("[data-save-progress-log-id]");
  const cancelProgressButton = event.target.closest("[data-cancel-progress-edit]");
  const deleteProgressButton = event.target.closest("[data-delete-progress-log-id]");
  const toggleCardButton = event.target.closest("[data-toggle-card-id]");
  const saveMissionButton = event.target.closest("#saveMissionBtn");
  const addMissionSnapshotButton = event.target.closest("#addMissionSnapshotBtn");
  const editMissionLogButton = event.target.closest("[data-edit-mission-log-id]");
  const saveMissionLogButton = event.target.closest("[data-save-mission-log-id]");
  const cancelMissionLogButton = event.target.closest("[data-cancel-mission-log-edit]");
  const deleteMissionLogButton = event.target.closest("[data-delete-mission-log-id]");

  if (toggleCardButton) {
    toggleCardDetails(toggleCardButton.dataset.toggleCardSection, toggleCardButton.dataset.toggleCardId);
  }

  if (saveMissionButton) {
    saveCurrentMission();
  }

  if (addMissionSnapshotButton) {
    addCurrentMissionToLog();
  }

  if (editMissionLogButton) {
    startEditingMissionLog(editMissionLogButton.dataset.editMissionLogId);
  }

  if (saveMissionLogButton) {
    const card = saveMissionLogButton.closest("[data-mission-log-card]");
    saveEditedMissionLog(saveMissionLogButton.dataset.saveMissionLogId, card);
  }

  if (cancelMissionLogButton) {
    cancelEditingMissionLog();
  }

  if (deleteMissionLogButton) {
    deleteMissionLog(deleteMissionLogButton.dataset.deleteMissionLogId);
  }

  if (searchOpenButton) {
    const targetSection = searchOpenButton.dataset.searchOpenSection;
    const targetProjectId = searchOpenButton.dataset.searchProjectId;
    const targetEntryRef = searchOpenButton.dataset.searchEntryRef;
    if (targetSection === "projects" && targetProjectId) {
      selectedProjectWorkspaceId = targetProjectId;
    }
    showSection(targetSection);
    if (targetSection === "archiveLibrary" && targetEntryRef) {
      openArchiveLibraryEntry(targetEntryRef);
    }
    hideGlobalSearchResults();
  }

  if (goSectionButton) {
    showSection(goSectionButton.dataset.goSection);
    if (quickCaptureModal && quickCaptureModal.contains(goSectionButton)) {
      closeQuickCapture();
    }
  }

  const dynamicSaveFocusButton = event.target.closest("#saveFocusBtn");
  const dynamicAddDailyNoteButton = event.target.closest("#addDailyNoteBtn");
  const dynamicOpenQuickCaptureButton = event.target.closest("#openQuickCaptureBtn");

  if (dynamicSaveFocusButton && focusInput) {
    appData.focus = focusInput.value.trim();
    saveData();
    renderAll();
  }

  if (dynamicAddDailyNoteButton) {
    appData.dailyNotes.unshift(createDailyNote());
    saveData();
    renderDailyNotes();
    renderDailyCommandBriefing();
  }

  if (dynamicOpenQuickCaptureButton) {
    openQuickCapture();
  }

  if (exportBackupButton) {
    exportBackup();
  }

  if (clearAllDataButton) {
    clearAllData();
  }

  if (savePreferencesButton) {
    saveAppPreferences();
  }

  if (showNoteTemplateGuideButton) {
    openNoteTemplateWelcome();
  }

  if (importAiLibraryButton) {
    document.querySelector("#aiLibraryFileInput").click();
  }

  if (pasteStructuredNoteButton) {
    openQuickCapture();
  }

  if (globalPasteNoteButton || sidebarPasteNoteButton || appLauncherPasteNoteButton || dashboardStructuredNoteButton) {
    openQuickCapture();
  }

  if (toggleProgressButton) {
    toggleProgressLogs(toggleProgressButton.dataset.toggleProgressProjectId);
  }

  if (editProgressButton) {
    startEditingProgressLog(editProgressButton.dataset.editProgressLogId);
  }

  if (saveProgressButton) {
    const card = saveProgressButton.closest("[data-progress-log-card]");
    saveEditedProgressLog(saveProgressButton.dataset.saveProgressProjectId, saveProgressButton.dataset.saveProgressLogId, card);
  }

  if (cancelProgressButton) {
    cancelEditingProgressLog();
  }

  if (deleteProgressButton) {
    deleteProgressLog(deleteProgressButton.dataset.deleteProgressProjectId, deleteProgressButton.dataset.deleteProgressLogId);
  }

  if (pinButton) {
    togglePinned(pinButton.dataset.pinSection, pinButton.dataset.pinId);
  }

  if (editProjectButton) {
    startEditingProject(editProjectButton.dataset.editProjectId);
  }

  if (saveProjectButton) {
    const card = saveProjectButton.closest("[data-project-card]");
    saveEditedProject(saveProjectButton.dataset.saveProjectId, card);
  }

  if (cancelProjectButton) {
    cancelEditingProject();
  }

  if (toggleProjectSectionButton) {
    toggleProjectSection(toggleProjectSectionButton.dataset.toggleProjectSection);
  }

  if (editProjectSectionButton) {
    editProjectSection(editProjectSectionButton.dataset.editProjectSection);
  }

  if (openProjectWorkspaceButton) {
    selectedProjectWorkspaceId = openProjectWorkspaceButton.dataset.openProjectWorkspace;
    renderProjects();
  }

  if (scrollProjectIntakeButton) {
    selectedProjectWorkspaceId = null;
    renderProjects();
    document.querySelector("#projectsIntakeSection")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  if (toggleProjectActivityButton) {
    showAllProjectActivity = !showAllProjectActivity;
    renderProjects();
    document.querySelector(".project-activity-panel")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  if (backProjectHubButton) {
    selectedProjectWorkspaceId = null;
    renderProjects();
  }

  if (deleteProjectWorkspaceItemButton) {
    deleteProjectWorkspaceItem(
      deleteProjectWorkspaceItemButton.dataset.projectId,
      deleteProjectWorkspaceItemButton.dataset.workspaceType,
      deleteProjectWorkspaceItemButton.dataset.deleteProjectWorkspaceItem
    );
  }

  if (editProjectWorkspaceItemButton) {
    editProjectWorkspaceItem(
      editProjectWorkspaceItemButton.dataset.projectId,
      editProjectWorkspaceItemButton.dataset.workspaceType,
      editProjectWorkspaceItemButton.dataset.editProjectWorkspaceItem
    );
  }

  if (toggleProjectWorkspaceItemButton) {
    expandedProjectWorkspaceItems[toggleProjectWorkspaceItemButton.dataset.toggleProjectWorkspaceItem] = expandedProjectWorkspaceItems[toggleProjectWorkspaceItemButton.dataset.toggleProjectWorkspaceItem] !== true;
    renderProjects();
  }

  if (toggleProjectWorkspaceSectionButton) {
    toggleProjectWorkspaceSection(toggleProjectWorkspaceSectionButton.dataset.projectId, toggleProjectWorkspaceSectionButton.dataset.toggleProjectWorkspaceSection);
  }

  if (editProjectWorkspaceSectionButton) {
    editProjectWorkspaceSection(editProjectWorkspaceSectionButton.dataset.projectId, editProjectWorkspaceSectionButton.dataset.editProjectWorkspaceSection);
  }

  if (toggleProjectLocalTaskButton) {
    toggleProjectLocalTask(toggleProjectLocalTaskButton.dataset.projectId, toggleProjectLocalTaskButton.dataset.toggleProjectLocalTask);
  }

  if (editTaskButton) {
    startEditingTask(editTaskButton.dataset.editTaskId);
  }

  if (editDashboardTaskButton) {
    openTaskEditor(editDashboardTaskButton.dataset.editDashboardTaskId);
  }

  if (saveTaskButton) {
    const card = saveTaskButton.closest("[data-task-card]");
    saveEditedTask(saveTaskButton.dataset.saveTaskId, card);
  }

  if (cancelTaskButton) {
    cancelEditingTask();
  }

  if (toggleNextActionNoteButton) {
    toggleNextActionNote(toggleNextActionNoteButton.dataset.toggleNextActionNote);
  }

  if (toggleNextActionSectionButton) {
    toggleNextActionSection(toggleNextActionSectionButton.dataset.toggleNextActionSection);
  }

  if (editNextActionSectionButton) {
    editNextActionSection(editNextActionSectionButton.dataset.editNextActionSection);
  }

  if (scrollActionsAddButton) {
    document.querySelector("#actionsAddSection")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  if (editDailyLogButton) {
    startEditingDailyLog(editDailyLogButton.dataset.editDailyLogId);
  }

  if (saveDailyLogButton) {
    const card = saveDailyLogButton.closest("[data-daily-log-card]");
    saveEditedDailyLog(saveDailyLogButton.dataset.saveDailyLogId, card);
  }

  if (cancelDailyLogButton) {
    cancelEditingDailyLog();
  }

  if (deleteDailyLogButton) {
    deleteDailyLog(deleteDailyLogButton.dataset.deleteDailyLogId);
  }

  if (deleteDailyLearningButton) {
    deleteDailyLearningEntry(
      deleteDailyLearningButton.dataset.deleteDailyLearningKind,
      deleteDailyLearningButton.dataset.deleteDailyLearningRawId,
      deleteDailyLearningButton.dataset.deleteDailyLearningEntryId
    );
  }

  if (toggleDailyLearningLogButton) {
    const logId = toggleDailyLearningLogButton.dataset.toggleDailyLearningLog;
    expandedDailyLearningLogs[logId] = expandedDailyLearningLogs[logId] !== true;
    renderDailyLogs();
  }

  if (openDailyLearningLogButton) {
    openDailyLearningLog(openDailyLearningLogButton.dataset.openDailyLearningLog);
  }

  if (scrollDailyLearningButton) {
    const scrollTarget = scrollDailyLearningButton.dataset.scrollDailyLearning;
    const sectionId = scrollTarget === "add"
        ? "[data-collapse-id='dailyLearning:addLog']"
        : "#dailyLearningLogsSection";
    if (scrollTarget === "add") {
      collapseState["dailyLearning:addLog"] = false;
      saveCollapseState();
      applyCollapseState();
    }
    document.querySelector(sectionId)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  if (editDailyLearningSectionButton) {
    editDailyLearningSection(editDailyLearningSectionButton.dataset.editDailyLearningSection);
  }

  if (learningFilterButton) {
    dailyLearningFilter = learningFilterButton.dataset.learningFilter || "all";
    dailyLearningSourceFilter = "all";
    dailyLearningTopicFilter = "";
    renderDailyLogs();
  }

  if (toggleJournalEntryButton) {
    toggleJournalEntryRead(toggleJournalEntryButton.dataset.toggleJournalEntry);
  }

  if (toggleJournalSectionButton) {
    toggleJournalSection(toggleJournalSectionButton.dataset.toggleJournalSection);
  }

  if (editJournalSectionButton) {
    editJournalSection(editJournalSectionButton.dataset.editJournalSection);
  }

  if (editWeeklyGoalButton) {
    editingWeeklyGoalId = editWeeklyGoalButton.dataset.editWeeklyGoal;
    renderProgressJournal();
  }

  if (deleteWeeklyGoalButton) {
    deleteWeeklyGoal(deleteWeeklyGoalButton.dataset.deleteWeeklyGoal);
  }

  if (toggleWeeklyGoalStatusButton) {
    toggleWeeklyGoalStatus(toggleWeeklyGoalStatusButton.dataset.toggleWeeklyGoalStatus);
  }

  if (cancelWeeklyGoalEditButton) {
    editingWeeklyGoalId = null;
    renderProgressJournal();
  }

  if (editContentButton) {
    startEditingContentIdea(editContentButton.dataset.editContentId);
  }

  if (saveContentButton) {
    const card = saveContentButton.closest("[data-content-card]");
    saveEditedContentIdea(saveContentButton.dataset.saveContentId, card);
  }

  if (cancelContentButton) {
    cancelEditingContentIdea();
  }

  if (editMoneyButton) {
    startEditingMoneyIdea(editMoneyButton.dataset.editMoneyId);
  }

  if (saveMoneyButton) {
    const card = saveMoneyButton.closest("[data-money-card]");
    saveEditedMoneyIdea(saveMoneyButton.dataset.saveMoneyId, card);
  }

  if (cancelMoneyButton) {
    cancelEditingMoneyIdea();
  }

  if (editExperimentButton) {
    startEditingExperiment(editExperimentButton.dataset.editExperimentId);
  }

  if (saveExperimentButton) {
    const card = saveExperimentButton.closest("[data-experiment-card]");
    saveEditedExperiment(saveExperimentButton.dataset.saveExperimentId, card);
  }

  if (cancelExperimentButton) {
    cancelEditingExperiment();
  }

  if (editPipelineButton) {
    startEditingPipelineItem(editPipelineButton.dataset.editPipelineId);
  }

  if (savePipelineButton) {
    const card = savePipelineButton.closest("[data-pipeline-card]");
    saveEditedPipelineItem(savePipelineButton.dataset.savePipelineId, card);
  }

  if (cancelPipelineButton) {
    cancelEditingPipelineItem();
  }

  if (editScheduleButton) {
    startEditingScheduleItem(editScheduleButton.dataset.editScheduleId);
  }

  if (saveScheduleButton) {
    const card = saveScheduleButton.closest("[data-schedule-card]");
    saveEditedScheduleItem(saveScheduleButton.dataset.saveScheduleId, card);
  }

  if (cancelScheduleButton) {
    cancelEditingScheduleItem();
  }

  if (deleteScheduleButton) {
    deleteScheduleItem(deleteScheduleButton.dataset.deleteScheduleId);
  }

  if (toggleScheduleButton) {
    toggleScheduleDone(toggleScheduleButton.dataset.toggleScheduleId);
  }

  if (schedulerDateButton) {
    schedulerSelectedDate = schedulerDateButton.dataset.schedulerDate;
    schedulerCalendarMonth = schedulerSelectedDate.slice(0, 7);
    schedulerFilter = "Selected Day";
    renderScheduler();
  }

  if (schedulerMonthButton) {
    moveSchedulerMonth(schedulerMonthButton.dataset.schedulerMonth);
  }

  if (schedulerFilterButton) {
    schedulerFilter = schedulerFilterButton.dataset.schedulerFilter;
    renderScheduler();
  }

  if (moneyEntryModeButton) {
    moneyTrackerEntryMode = moneyEntryModeButton.dataset.moneyEntryMode === "income" ? "income" : "expense";
    editingMoneyTrackerEntryId = null;
    if (!isPlainObject(moneySettings.collapsedSections)) moneySettings.collapsedSections = {};
    moneySettings.collapsedSections.entryCommand = false;
    saveMoneySettings();
    renderMoneyTracker();
  }

  if (editMoneyTrackerEntryButton) {
    startEditingMoneyTrackerEntry(editMoneyTrackerEntryButton.dataset.editMoneyEntryId);
  }

  if (deleteMoneyTrackerEntryButton) {
    deleteMoneyTrackerEntry(deleteMoneyTrackerEntryButton.dataset.deleteMoneyEntryId);
  }

  if (cancelMoneyTrackerEntryButton) {
    editingMoneyTrackerEntryId = null;
    renderMoneyTracker();
  }

  if (editMoneyGoalButton) {
    editingMoneyGoalId = editMoneyGoalButton.dataset.editMoneyGoalId;
    renderMoneyTracker();
  }

  if (deleteMoneyGoalButton) {
    deleteMoneyGoal(deleteMoneyGoalButton.dataset.deleteMoneyGoalId);
  }

  if (cancelMoneyGoalButton) {
    editingMoneyGoalId = null;
    renderMoneyTracker();
  }

  if (editMoneyBudgetButton) {
    editingMoneyBudgetId = editMoneyBudgetButton.dataset.editMoneyBudgetId;
    renderMoneyTracker();
  }

  if (deleteMoneyBudgetButton) {
    deleteMoneyBudget(deleteMoneyBudgetButton.dataset.deleteMoneyBudgetId);
  }

  if (cancelMoneyBudgetButton) {
    editingMoneyBudgetId = null;
    renderMoneyTracker();
  }

  if (editMoneyBillButton) {
    editingMoneyBillId = editMoneyBillButton.dataset.editMoneyBillId;
    renderMoneyTracker();
  }

  if (deleteMoneyBillButton) {
    deleteMoneyBill(deleteMoneyBillButton.dataset.deleteMoneyBillId);
  }

  if (cancelMoneyBillButton) {
    editingMoneyBillId = null;
    renderMoneyTracker();
  }

  if (markMoneyBillPaidButton) {
    markMoneyBillPaid(markMoneyBillPaidButton.dataset.markMoneyBillPaid);
  }

  if (toggleMoneySectionButton) {
    toggleMoneySection(toggleMoneySectionButton.dataset.toggleMoneySection);
  }

  if (editMoneySectionButton) {
    editMoneySection(editMoneySectionButton.dataset.editMoneySection);
  }

  if (editResourceButton) {
    startEditingResource(editResourceButton.dataset.editResourceId);
  }

  if (saveResourceButton) {
    const card = saveResourceButton.closest("[data-resource-card]");
    saveEditedResource(saveResourceButton.dataset.saveResourceId, card);
  }

  if (cancelResourceButton) {
    cancelEditingResource();
  }

  if (editButton) {
    if (libraryDetailModal && libraryDetailModal.contains(editButton)) {
      closeLibraryDetail();
    }
    startEditingEntry(editButton.dataset.editSection, editButton.dataset.editId);
  }

  if (saveEditButton) {
    const card = saveEditButton.closest(".entry-card");
    const editInput = card.querySelector(".edit-entry-input");
    const tagInput = card.querySelector(".edit-tag-input");

    saveEditedEntry(saveEditButton.dataset.saveEditSection, saveEditButton.dataset.saveEditId, editInput.value, tagInput.value);
  }

  if (cancelEditButton) {
    cancelEditingEntry();
  }

  if (deleteButton) {
    if (libraryDetailModal && libraryDetailModal.contains(deleteButton)) {
      closeLibraryDetail();
    }
    deleteEntry(deleteButton.dataset.deleteSection, deleteButton.dataset.deleteId);
  }

  if (doneButton) {
    toggleDone(doneButton.dataset.doneId);
  }

  if (matrixDoneCheckbox) {
    toggleDone(matrixDoneCheckbox.dataset.matrixDoneId);
  }

  if (deleteNoteButton) {
    appData.dailyNotes = appData.dailyNotes.filter((note) => note.id !== deleteNoteButton.dataset.deleteNoteId);
    saveData();
    renderDailyNotes();
    renderDailyCommandBriefing();
  }
});

document.addEventListener("input", (event) => {
  const noteCard = event.target.closest("[data-note-id]");

  if (!noteCard) {
    return;
  }

  const note = appData.dailyNotes.find((item) => item.id === noteCard.dataset.noteId);

  if (!note) {
    return;
  }

  if (event.target.classList.contains("daily-note-title")) {
    note.title = event.target.value;
  }

  if (event.target.classList.contains("daily-note-body")) {
    note.body = event.target.value;
  }

  saveData();
  renderDailyCommandBriefing();
});

document.addEventListener("change", (event) => {
  const commandShortcutToggle = event.target.closest("[data-toggle-command-shortcut]");
  if (commandShortcutToggle) {
    toggleCommandNavigationShortcut(commandShortcutToggle.dataset.toggleCommandShortcut, commandShortcutToggle.checked);
    return;
  }

  if (event.target.matches("[data-learning-source-filter]")) {
    dailyLearningSourceFilter = event.target.value || "all";
    renderDailyLogs();
    return;
  }

  if (event.target.matches("[data-learning-topic-filter]")) {
    dailyLearningTopicFilter = event.target.value || "";
    renderDailyLogs();
    return;
  }

  if (event.target.matches("[data-learning-sort]")) {
    dailyLearningSort = ["newest", "oldest", "title"].includes(event.target.value) ? event.target.value : "newest";
    renderDailyLogs();
    return;
  }

  if (event.target.id === "moneyTrackerMonth") {
    selectedMoneyMonth = event.target.value || getLocalMonthValue();
    saveMoneySettings();
    renderMoneyTracker();
    renderDashboard();
    return;
  }

  if (event.target.id === "importBackupInput") {
    importBackup(event.target.files[0]);
    event.target.value = "";
  }

  if (event.target.dataset.convertSection) {
    convertEntry(event.target.dataset.convertSection, event.target.dataset.convertId, event.target.value);
    event.target.value = "";
  }

  if (event.target.id === "aiLibraryFileInput") {
    importAiLibraryFiles(event.target.files);
    event.target.value = "";
  }
});

document.addEventListener("input", (event) => {
  if (event.target.matches("[data-learning-search]")) {
    dailyLearningSearch = event.target.value || "";
    renderDailyLearningVisibleList();
  }
});

searchInput.addEventListener("input", () => {
  renderAll();
  if (topSearchResults && !topSearchResults.classList.contains("hidden")) {
    renderGlobalSearchResults();
  }
});
searchInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    renderGlobalSearchResults(true);
  }
});
tagFilter.addEventListener("change", renderAll);
if (globalSearchInput) globalSearchInput.addEventListener("input", renderGlobalSearchResults);
if (brainSearch) brainSearch.addEventListener("input", renderBrainPage);
if (brainFocusToggle) {
  brainFocusToggle.addEventListener("click", () => {
    brainFocusMode = !brainFocusMode;
    renderBrainPage();
  });
}
if (brainFitView) {
  brainFitView.addEventListener("click", () => {
    brainCategoryFilter = "All";
    if (brainSearch) brainSearch.value = "";
    brainFocusMode = false;
    selectedBrainNodeId = "currentMission";
    renderBrainPage();
  });
}

[sortSelect, statusFilter, priorityFilter, typeFilter].forEach((control) => {
  control.addEventListener("change", () => {
    const controls = getSectionControls(currentSection);
    controls[control.dataset.controlName] = control.value;
    saveControlState();
    renderAll();
  });
});

if (saveFocusBtn) {
  saveFocusBtn.addEventListener("click", () => {
    appData.focus = focusInput.value.trim();
    saveData();
  });
}

if (addDailyNoteBtn) {
  addDailyNoteBtn.addEventListener("click", () => {
    appData.dailyNotes.unshift(createDailyNote());
    saveData();
    renderDailyNotes();
    renderDailyCommandBriefing();
  });
}

if (openQuickCaptureBtn) openQuickCaptureBtn.addEventListener("click", openQuickCapture);
if (closeQuickCaptureBtn) closeQuickCaptureBtn.addEventListener("click", closeQuickCapture);
if (cancelQuickCaptureBtn) cancelQuickCaptureBtn.addEventListener("click", closeQuickCapture);
if (previewQuickCaptureBtn) previewQuickCaptureBtn.addEventListener("click", previewQuickCaptureRoutes);
if (quickCaptureIntent) quickCaptureIntent.addEventListener("change", applyQuickCaptureIntentDefaults);
document.addEventListener("change", (event) => {
  const captureIntent = event.target.closest('#quickCapturePageForm [name="captureIntent"]');
  if (captureIntent) {
    applyQuickCaptureIntentDefaultsForForm(captureIntent.closest("form"));
  }
});
if (appLauncherSearch) {
  appLauncherSearch.addEventListener("input", () => {
    appLauncherFilters.search = appLauncherSearch.value;
    renderAppLauncher();
  });
}
if (appLauncherCategory) {
  appLauncherCategory.addEventListener("change", () => {
    appLauncherFilters.category = appLauncherCategory.value;
    renderAppLauncher();
  });
}
if (appLauncherResetFilters) {
  appLauncherResetFilters.addEventListener("click", () => {
    appLauncherFilters = { search: "", category: "" };
    renderAppLauncher();
  });
}

if (quickCaptureModal) {
  quickCaptureModal.addEventListener("click", (event) => {
    if (event.target === quickCaptureModal) {
      closeQuickCapture();
    }
  });
}

if (structuredNoteModal) {
  structuredNoteModal.addEventListener("click", (event) => {
    if (event.target === structuredNoteModal) {
      closeStructuredNoteModal();
    }
  });
}

if (noteTemplateWelcomeModal) {
  noteTemplateWelcomeModal.addEventListener("click", (event) => {
    if (event.target === noteTemplateWelcomeModal) {
      closeNoteTemplateWelcome();
    }
  });
}

if (libraryDetailModal) {
  libraryDetailModal.addEventListener("click", (event) => {
    if (event.target === libraryDetailModal) {
      closeLibraryDetail();
    }
  });
}

if (quickCaptureForm) {
  quickCaptureForm.addEventListener("submit", (event) => {
    event.preventDefault();
    saveQuickCapture(quickCaptureForm);
  });
}

if (structuredNoteForm) {
  structuredNoteForm.addEventListener("submit", (event) => {
    event.preventDefault();
    saveStructuredNote();
  });
}

if (previewStructuredNoteBtn) previewStructuredNoteBtn.addEventListener("click", previewStructuredNote);
if (closeStructuredNoteBtn) closeStructuredNoteBtn.addEventListener("click", closeStructuredNoteModal);
if (cancelStructuredNoteBtn) cancelStructuredNoteBtn.addEventListener("click", closeStructuredNoteModal);
if (closeLibraryDetailBtn) closeLibraryDetailBtn.addEventListener("click", closeLibraryDetail);
if (closeNoteTemplateWelcomeBtn) closeNoteTemplateWelcomeBtn.addEventListener("click", closeNoteTemplateWelcome);
if (gotNoteTemplateWelcomeBtn) gotNoteTemplateWelcomeBtn.addEventListener("click", closeNoteTemplateWelcome);
if (hideNoteTemplateWelcomeBtn) hideNoteTemplateWelcomeBtn.addEventListener("click", hideNoteTemplateWelcomePermanently);
if (viewNoteTemplateExamplesBtn) viewNoteTemplateExamplesBtn.addEventListener("click", toggleNoteTemplateExamples);

document.addEventListener("keydown", (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    openQuickCapture();
  }

  if (event.key === "Escape" && quickCaptureModal && !quickCaptureModal.classList.contains("hidden")) {
    closeQuickCapture();
  }

  if (event.key === "Escape" && structuredNoteModal && !structuredNoteModal.classList.contains("hidden")) {
    closeStructuredNoteModal();
  }

  if (event.key === "Escape" && libraryDetailModal && !libraryDetailModal.classList.contains("hidden")) {
    closeLibraryDetail();
  }

  if (event.key === "Escape" && noteTemplateWelcomeModal && !noteTemplateWelcomeModal.classList.contains("hidden")) {
    closeNoteTemplateWelcome();
  }
});

buildSectionPanels();
  buildQuickCapturePage();
  buildDailyLogPanel();
  buildSchedulerPanel();
  buildMoneyTrackerPanel();
buildSettingsPanel();
decorateWorkspacePanels();
renderCustomModulePages();
ensureDataShape();
renderSectionControls();
showSection(appPreferences.landingSection || "dashboard");
initializeNoteTemplateWelcome();
