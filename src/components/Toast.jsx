import React from 'react';

export function Toast({ toast }) {
  if (!toast) return null;

  return (
    <div className="toast-container">
      <div className="toast">
        <span>{toast.icon || '✨'}</span>
        <span>{toast.message}</span>
      </div>
    </div>
  );
}
