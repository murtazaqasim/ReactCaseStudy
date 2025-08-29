import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { mockFetchIssues, mockUpdateIssue } from '../utils/api';
import { Issue, IssueStatus, IssueUpdate } from '../types';
import { sortIssues } from '../utils/sort';
import dayjs from 'dayjs';

type SearchFilter = {
  query: string;
  assignee: string;
  severity: '' | 'low' | 'medium' | 'high';
};

export function useIssues() {
  const [issues, setIssues] = useState<Issue[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastSync, setLastSync] = useState<string>('');
  const [filter, setFilter] = useState<SearchFilter>({ query: '', assignee: '', severity: '' });

  // initial & poll every 10s
  useEffect(() => {
    let mounted = true;
    const load = async () => {
      setLoading(true);
      try {
        const data: any = await mockFetchIssues();
        if (mounted) {
          setIssues(data.issues ?? data);
          setLastSync(dayjs().toISOString());
        }
      } catch {
        setError('Failed to fetch issues');
      } finally {
        if (mounted) setLoading(false);
      }
    };
    load();
    return () => { mounted = false; };
  }, []);

  const filtered = useMemo(() => {
    const q = filter.query.trim().toLowerCase();
    const assignee = filter.assignee.trim().toLowerCase();
    const sev = filter.severity;
    return sortIssues(issues.filter(it => {
      const matchesQuery = !q || it.title.toLowerCase().includes(q) || it.tags.some(t => t.toLowerCase().includes(q));
      const matchesAssignee = !assignee || (it.assignee ?? '').toLowerCase().includes(assignee);
      const matchesSev = !sev || it.severity === sev;
      return matchesQuery && matchesAssignee && matchesSev;
    }));
  }, [issues, filter]);

  // optimistic update with undo
  type Pending = { id: string; prev: Issue; timer: number; };
  const pendingRef = useRef<Record<string, Pending>>({});

  const updateIssue = useCallback(async (id: string, updates: IssueUpdate) => {
    const prev = issues.find(i => i.id === id);
    if (!prev) return;
    const optimistic: Issue = { ...prev, ...updates, updatedAt: dayjs().toISOString() };
    setIssues(list => list.map(i => i.id === id ? optimistic : i));

    // create a timeout to actually persist (simulate)
    const timer = window.setTimeout(async () => {
      try {
        await mockUpdateIssue(id, updates);
      } catch {
        // revert if server failed
        setIssues(list => list.map(i => i.id === id ? prev : i));
      } finally {
        // clear pending
        const map = pendingRef.current;
        delete map[id];
      }
    }, 500);

    pendingRef.current[id] = { id, prev, timer };
  }, [issues]);

  const undoUpdate = useCallback((id: string) => {
    const item = pendingRef.current[id];
    if (!item) return;
    window.clearTimeout(item.timer);
    setIssues(list => list.map(i => i.id === id ? item.prev : i));
    delete pendingRef.current[id];
  }, []);

  const moveIssue = useCallback((id: string, status: IssueStatus) => {
    updateIssue(id, { status });
  }, [updateIssue]);

  return {
    issues,
    loading,
    error,
    lastSync,
    setFilter,
    filter,
    filtered,
    moveIssue,
    updateIssue,
    undoUpdate,
  };
}
