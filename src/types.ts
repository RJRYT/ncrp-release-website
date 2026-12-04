export interface Site {
  name: string;
  short: string;
  url: string;
  githubProfile: string;
  tagline: string;
  description: string;
}

export interface Project {
  id: string;
  number: string;
  name: string;
  short: string;
  description: string;
  category: string;
  language: string;
  stack: string[];
  status: string;
  version: string;
  icon: "terminal" | "panels" | "smartphone";
  repo: string | null;
  features: string[];
  docs: [string, string][];
}

export interface HistoryItem {
  year: string;
  title: string;
  detail: string;
  type: "ORIGIN" | "DEVELOPMENT" | "ECOSYSTEM" | "MILESTONE" | "LEGACY";
}

export interface NavItem {
  label: string;
  href: string;
}

export interface RouteMeta {
  title: string;
  description: string;
}
