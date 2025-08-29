export type IssueStatus = 'Backlog' | 'In Progress' | 'Done';
export type IssuePriority = 'low' | 'medium' | 'high';

export interface Issue {
  id: string;
  title: string;
  description: string;
  status: IssueStatus;
  assignee?: string;
  severity: IssuePriority; // maps to priority weight
  tags: string[];
  createdAt: string; // ISO
  updatedAt: string; // ISO
  userDefinedRank?: number; // additional ranking offset
}

export interface IssueUpdate {
  status?: IssueStatus;
  severity?: IssuePriority;
  userDefinedRank?: number;
  title?: string;
  description?: string;
  assignee?: string;
  tags?: string[];
}

export interface IssuesResponse {
  issues: Issue[];
}

export type Role = 'admin' | 'contributor';
