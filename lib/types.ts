export type Chapter = {
  code: string;
  title: string;
  range: string;
  keywords: string[];
  summary: string;
  rules: string[];
  notes: string;
};

export type IssueReport = {
  id: string;
  name: string;
  contact: string;
  chapter: string;
  message: string;
  created_at: string;
};

export type IssueReportInsert = {
  name: string;
  contact: string;
  chapter: string;
  message: string;
};