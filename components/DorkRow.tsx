'use client';

import React, { useState } from 'react';

interface DorkRowProps {
  query: string;
  description: string;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  onCopy: () => void;
  onSearch: () => void;
  isDark?: boolean;
}

/**
 * DorkRow - Displays a single dork query with actions.
 * Shows the query, description tooltip, and Copy/Search buttons.
 */
export default function DorkRow({
  query,
  description,
  checked,
  onCheckedChange,
  onCopy,
  onSearch,
  isDark = false,
}: DorkRowProps) {
  const theme = {
    rowBg: isDark ? '#0f172a' : '#fafafa',
    rowSelectedBg: isDark ? '#1e3a5f' : '#eff6ff',
    rowBorder: isDark ? '#334155' : '#e5e7eb',
    rowSelectedBorder: isDark ? '#60a5fa' : '#3b82f6',
    codeBg: isDark ? '#0f172a' : '#f3f4f6',
    codeText: isDark ? '#e2e8f0' : '#1f2937',
    buttonBg: isDark ? '#1e293b' : 'white',
    buttonBorder: isDark ? '#475569' : '#d1d5db',
    buttonText: isDark ? '#f1f5f9' : '#374151',
    buttonMuted: isDark ? '#94a3b8' : '#6b7280',
    tooltipBg: isDark ? '#334155' : '#1f2937',
    accentColor: '#3b82f6',
    greenColor: '#10b981',
  };

  const [showTooltip, setShowTooltip] = useState(false);
  const [copyFeedback, setCopyFeedback] = useState(false);

  const handleCopy = () => {
    onCopy();
    setCopyFeedback(true);
    setTimeout(() => setCopyFeedback(false), 1500);
  };

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        padding: '10px 12px',
        backgroundColor: checked ? theme.rowSelectedBg : theme.rowBg,
        borderRadius: '6px',
        border: checked ? `1px solid ${theme.rowSelectedBorder}` : `1px solid ${theme.rowBorder}`,
        marginBottom: '8px',
        transition: 'all 0.15s ease',
      }}
    >
      {/* Checkbox */}
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onCheckedChange(e.target.checked)}
        style={{
          width: '18px',
          height: '18px',
          cursor: 'pointer',
          accentColor: theme.accentColor,
        }}
        aria-label="Select this dork"
      />

      {/* Query display */}
      <div style={{ flex: 1, minWidth: 0, position: 'relative' }}>
        <code
          style={{
            display: 'block',
            fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
            fontSize: '13px',
            backgroundColor: theme.codeBg,
            padding: '6px 10px',
            borderRadius: '4px',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
            color: theme.codeText,
          }}
          title={query}
        >
          {query}
        </code>

        {/* Description tooltip area */}
        {showTooltip && (
          <div
            style={{
              position: 'absolute',
              top: '100%',
              left: 0,
              right: 0,
              marginTop: '4px',
              padding: '8px 10px',
              backgroundColor: theme.tooltipBg,
              color: 'white',
              fontSize: '12px',
              borderRadius: '4px',
              zIndex: 10,
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
            }}
          >
            {description}
          </div>
        )}
      </div>

      {/* Info button */}
      <button
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        onClick={() => setShowTooltip(!showTooltip)}
        style={{
          width: '28px',
          height: '28px',
          borderRadius: '50%',
          border: `1px solid ${theme.buttonBorder}`,
          backgroundColor: theme.buttonBg,
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '14px',
          color: theme.buttonMuted,
          flexShrink: 0,
        }}
        title="Show description"
        aria-label="Show dork description"
      >
        ?
      </button>

      {/* Copy button */}
      <button
        onClick={handleCopy}
        style={{
          padding: '6px 12px',
          borderRadius: '4px',
          border: `1px solid ${theme.buttonBorder}`,
          backgroundColor: copyFeedback ? theme.greenColor : theme.buttonBg,
          color: copyFeedback ? 'white' : theme.buttonText,
          cursor: 'pointer',
          fontSize: '13px',
          fontWeight: 500,
          transition: 'all 0.15s ease',
          flexShrink: 0,
        }}
        title="Copy to clipboard"
      >
        {copyFeedback ? '✓' : 'Copy'}
      </button>

      {/* Search button */}
      <button
        onClick={onSearch}
        style={{
          padding: '6px 12px',
          borderRadius: '4px',
          border: 'none',
          backgroundColor: theme.accentColor,
          color: 'white',
          cursor: 'pointer',
          fontSize: '13px',
          fontWeight: 500,
          flexShrink: 0,
        }}
        title="Open Google search in new tab"
      >
        Search
      </button>
    </div>
  );
}
