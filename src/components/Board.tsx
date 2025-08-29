import React from 'react';
import { Issue } from '../types';
import { IssueCard } from './IssueCard';

type Column = 'Backlog' | 'In Progress' | 'Done';

type Props = {
  issues: Issue[];
  canEdit: boolean;
  onMove: (id: string, status: Column) => void;
};

export const Board: React.FC<Props> = ({ issues, canEdit, onMove }) => {
  const groups: Record<Column, Issue[]> = {
    'Backlog': [],
    'In Progress': [],
    'Done': []
  };
  issues.forEach(i => groups[i.status as Column].push(i));

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
      {(['Backlog','In Progress','Done'] as Column[]).map(col => (
        <div key={col} style={{ background: '#fafafa', border: '1px solid #eee', borderRadius: 8, padding: 12 }}>
          <h3 style={{ marginTop: 0 }}>{col} ({groups[col].length})</h3>
          {groups[col].map(issue => (
            <IssueCard
              key={issue.id}
              issue={issue}
              canEdit={canEdit}
              onMove={(status) => onMove(issue.id, status)}
            />
          ))}
        </div>
      ))}
    </div>
  );
};
