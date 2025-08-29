import { Issue } from '../types';
import dayjs from 'dayjs';

/**
 * score = severity * 10 + (daysSinceCreated * -1) + userDefinedRank
 * Highest score first; if equal, newer (greater createdAt) first.
 */
export function priorityScore(issue: Issue): number {
  const sevWeight = issue.severity === 'high' ? 3 : issue.severity === 'medium' ? 2 : 1;
  const daysSinceCreated = dayjs().diff(dayjs(issue.createdAt), 'day');
  const rank = issue.userDefinedRank ?? 0;
  return sevWeight * 10 + (daysSinceCreated * -1) + rank;
}

export function sortIssues(issues: Issue[]): Issue[] {
  // stable sort: map with index
  return issues
    .map((it, idx) => ({ it, idx }))
    .sort((a, b) => {
      const sa = priorityScore(a.it);
      const sb = priorityScore(b.it);
      if (sb !== sa) return sb - sa; // desc
      // tie-breaker: newer (createdAt) first
      const da = +new Date(a.it.createdAt);
      const db = +new Date(b.it.createdAt);
      if (db !== da) return db - da;
      // preserve original order
      return a.idx - b.idx;
    })
    .map(x => x.it);
}
