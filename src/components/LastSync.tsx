import React from 'react';
import dayjs from 'dayjs';

export const LastSync: React.FC<{ iso?: string }> = ({ iso }) => {
  if (!iso) return null;
  return <div style={{ fontSize: 12, opacity: 0.7 }}>Last sync: {dayjs(iso).format('YYYY-MM-DD HH:mm:ss')}</div>;
};
