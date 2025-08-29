import React, { useMemo } from 'react';
import { getRecent } from '../utils/localStorage';
import { Link } from 'react-router-dom';

type Props = {
  lookupTitle: (id: string) => string | undefined;
};

export const RecentSidebar: React.FC<Props> = ({ lookupTitle }) => {
  const recent = useMemo(() => getRecent(), []);
  if (recent.length === 0) return null;
  return (
    <aside style={{ width: 240, borderLeft: '1px solid #eee', padding: 12 }}>
      <h4 style={{ marginTop: 0 }}>Recently accessed</h4>
      <ul style={{ paddingLeft: 16 }}>
        {recent.map(id => (
          <li key={id}><Link to={`/issue/${id}`}>{lookupTitle(id) ?? id}</Link></li>
        ))}
      </ul>
    </aside>
  );
};
