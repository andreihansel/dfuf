'use client';

import React from 'react';

type Mode = 'domain' | 'keyword';

interface ModeToggleProps {
  mode: Mode;
  onChange: (mode: Mode) => void;
  isDark?: boolean;
}

/**
 * ModeToggle - Segmented control for switching between Domain and Keyword modes.
 * Domain mode: Use raw keyword (for domains like example.com)
 * Keyword mode: Wrap keyword in quotes (for phrases like "invoice payment")
 */
export default function ModeToggle({ mode, onChange, isDark = false }: ModeToggleProps) {
  const theme = {
    textMuted: isDark ? '#94a3b8' : '#6b7280',
    inactiveBg: isDark ? '#334155' : '#e5e7eb',
    inactiveText: isDark ? '#94a3b8' : '#374151',
    containerBorder: isDark ? '#475569' : '#d1d5db',
  };

  const baseButtonStyle: React.CSSProperties = {
    padding: '8px 20px',
    border: 'none',
    cursor: 'pointer',
    fontWeight: 500,
    fontSize: '14px',
    transition: 'all 0.2s ease',
  };

  const activeStyle: React.CSSProperties = {
    ...baseButtonStyle,
    backgroundColor: '#3b82f6',
    color: 'white',
  };

  const inactiveStyle: React.CSSProperties = {
    ...baseButtonStyle,
    backgroundColor: theme.inactiveBg,
    color: theme.inactiveText,
  };

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
      <span style={{ fontSize: '14px', color: theme.textMuted, marginRight: '4px' }}>
        Mode:
      </span>
      <div
        style={{
          display: 'inline-flex',
          borderRadius: '8px',
          overflow: 'hidden',
          border: `1px solid ${theme.containerBorder}`,
        }}
      >
        <button
          onClick={() => onChange('domain')}
          style={{
            ...(mode === 'domain' ? activeStyle : inactiveStyle),
            borderRadius: '7px 0 0 7px',
          }}
          title="Use for domains like example.com - keyword used as-is"
        >
          Domain
        </button>
        <button
          onClick={() => onChange('keyword')}
          style={{
            ...(mode === 'keyword' ? activeStyle : inactiveStyle),
            borderRadius: '0 7px 7px 0',
          }}
          title='Use for phrases like "invoice payment" - keyword wrapped in quotes'
        >
          Keyword
        </button>
      </div>
    </div>
  );
}
