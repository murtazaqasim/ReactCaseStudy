import React from 'react';
import { useIssues } from '../hooks/useIssues';
import { SearchFilterBar } from '../components/SearchFilterBar';
import { Board } from '../components/Board';
import { LastSync } from '../components/LastSync';
import { RecentSidebar } from '../components/RecentSidebar';
import { currentUser } from '../constants/currentUser';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export const BoardPage: React.FC = () => {
  const { filtered, setFilter, filter, moveIssue, undoUpdate, lastSync, loading, error, issues } = useIssues();
  const canEdit = currentUser.role === 'admin';

  const handleMove = (id: string, status: any) => {
    if (!canEdit) return;
    moveIssue(id, status);
    const tId = toast.info('Issue updated. Undo?', {
      position: 'bottom-right',
      autoClose: 5000,
      closeOnClick: true,
      draggable: true,
      onClick: (e) => {e.preventDefault(); undoUpdate(id)}
    });
  };

  return (
    <div style={{ display: 'flex' }}>
      <div style={{ flex: 1, padding: '1rem' }}>
        <h2 style={{ marginTop: 0 }}>Issue Board</h2>
        <LastSync iso={lastSync} />
        {error && <div style={{ color: 'crimson' }}>{error}</div>}
        <SearchFilterBar
          query={filter.query}
          assignee={filter.assignee}
          severity={filter.severity}
          onChange={(n) => setFilter({ ...filter, ...n })}
        />
        {loading ? <div>Loading…</div> : <Board issues={filtered} canEdit={canEdit} onMove={handleMove} />}
      </div>
      <div style={{ width: 260, padding: '1rem', borderLeft: '1px solid #eee', background: '#fcfcfc' }}>
        <h4>All Issues ({issues.length})</h4>
        <p style={{ fontSize: 12, opacity: 0.7 }}>Sorted by priority score</p>
      </div>
      <RecentSidebar lookupTitle={(id) => issues.find(i => i.id === id)?.title} />
      <ToastContainer />
    </div>
  );
};
