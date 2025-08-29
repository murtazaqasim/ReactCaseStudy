import React from 'react';
import { Link } from 'react-router-dom';
import { currentUser } from '../constants/currentUser';

export const Navigation = () => (
    <nav style={{ padding: '0.75rem 1rem', background: '#eee', display: 'flex', justifyContent: 'space-between' }}>
        <div>
            <Link to="/board" style={{ marginRight: '1rem' }}>Board</Link>
            <Link to="/settings">Settings</Link>
        </div>
        <div style={{ fontSize: 12, opacity: 0.8 }}>User: {currentUser.name} ({currentUser.role})</div>
    </nav>
);
