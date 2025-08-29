import React, { useEffect, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useIssues } from '../hooks/useIssues';
import { currentUser } from '../constants/currentUser';
import { addRecent } from '../utils/localStorage';

export const IssueDetailPage: React.FC = () => {
  const { id } = useParams();
  const nav = useNavigate();
  const { filtered: issues, moveIssue } = useIssues();

  const issue = useMemo(() => issues.find(i => i.id === id), [issues, id]);

  useEffect(() => {
    if (id) addRecent(id);
  }, [id]);

  if (!id) return <div style={{ padding: '1rem' }}>Invalid issue id</div>;
  if (!issue) return <div style={{ padding: '1rem' }}>Loading issue…</div>;

  const canEdit = currentUser.role === 'admin';

  return (
    <div style={{ padding: '1rem' }}>
      <button onClick={(e) => {e.preventDefault(); nav(-1)}}>← Back</button>
      <h2>{issue.title}</h2>
      <p>{issue.description}</p>
      <div style={{ fontSize: 14, opacity: 0.8, marginBottom: 8 }}>
        Status: {issue.status} • Severity: {issue.severity} • Assignee: {issue.assignee ?? '—'}
      </div>
      <div>Tags: {issue.tags.join(', ')}</div>
      {canEdit ? (
        <div style={{ marginTop: 12 }}>
          <button onClick={(e) => {e.preventDefault(); moveIssue(issue.id, 'Done')}}>Mark as Resolved</button>
        </div>
      ) : (
        <div style={{ marginTop: 12, fontSize: 12, opacity: 0.7 }}>Read-only for contributors</div>
      )}
    </div>
  );
};
