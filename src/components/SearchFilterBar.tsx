import React from 'react';

type Props = {
  query: string;
  assignee: string;
  severity: '' | 'low' | 'medium' | 'high';
  onChange: (next: { query?: string; assignee?: string; severity?: '' | 'low' | 'medium' | 'high' }) => void;
};

export const SearchFilterBar: React.FC<Props> = ({ query, assignee, severity, onChange }) => {
  return (
    <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
      <input
        placeholder="Search title or tags..."
        value={query}
        onChange={e => onChange({ query: e.target.value })}
      />
      <input
        placeholder="Filter by assignee..."
        value={assignee}
        onChange={e => onChange({ assignee: e.target.value })}
      />
      <select value={severity} onChange={e => onChange({ severity: e.target.value as any })}>
        <option value="">All severities</option>
        <option value="low">low</option>
        <option value="medium">medium</option>
        <option value="high">high</option>
      </select>
    </div>
  );
};
