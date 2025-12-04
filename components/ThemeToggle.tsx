'use client';

import React from 'react';

interface ThemeToggleProps {
  isDark: boolean;
  onToggle: () => void;
}

/**
 * ThemeToggle - Button to switch between light and dark modes.
 */
export default function ThemeToggle({ isDark, onToggle }: ThemeToggleProps) {
  return (
    <button
      onClick={onToggle}
      style={{
        position: 'fixed',
        top: '20px',
        right: '20px',
        width: '44px',
        height: '44px',
        borderRadius: '50%',
        border: isDark ? '2px solid #4b5563' : '2px solid #e5e7eb',
        backgroundColor: isDark ? '#1f2937' : 'white',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '20px',
        boxShadow: isDark 
          ? '0 4px 12px rgba(0,0,0,0.4)' 
          : '0 4px 12px rgba(0,0,0,0.1)',
        transition: 'all 0.3s ease',
        zIndex: 1000,
      }}
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      {isDark ? '☀️' : '🌙'}
    </button>
  );
}
