import React from 'react';
import { Issue } from '../types';
import { Link } from 'react-router-dom';

type Props = {
  issue: Issue;
  canEdit: boolean;
  onMove?: (status: Issue['status']) => void;
};

export const IssueCard: React.FC<Props> = ({ issue, canEdit, onMove }) => {
  return (
    <div style={{ border: '1px solid #ddd', borderRadius: 8, padding: 8, marginBottom: 8 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <strong>{issue.title}</strong>
        <span>{issue.severity}</span>
      </div>
      <div style={{ fontSize: 12, opacity: 0.8, margin: '4px 0 8px' }}>
        tags: {issue.tags.join(', ')} • assignee: {issue.assignee ?? '—'}
      </div>
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
        <Link to={`/issue/${issue.id}`}>Open</Link>
        {canEdit && onMove && (
          <>
            {issue.status !== 'Backlog' && <button onClick={(e) => {e.preventDefault(); onMove('Backlog')}}>⟵ Backlog</button>}
            {issue.status !== 'In Progress' && <button onClick={(e) => {e.preventDefault(); onMove('In Progress')}}>▶ In Progress</button>}
            {issue.status !== 'Done' && <button onClick={(e) => {e.preventDefault(); onMove('Done')}}>✓ Done</button>}
          </>
        )}
      </div>
    </div>
  );
};
