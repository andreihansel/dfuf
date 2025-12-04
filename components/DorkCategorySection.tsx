'use client';

import React from 'react';
import type { DorkCategory } from '../data/dorkTemplates';
import DorkRow from './DorkRow';

interface QueryItem {
  templateId: string;
  finalQuery: string;
  description: string;
  checked: boolean;
}

interface DorkCategorySectionProps {
  category: DorkCategory;
  queries: QueryItem[];
  onToggleTemplate: (templateId: string, checked: boolean) => void;
  onToggleAll: (checked: boolean) => void;
  onCopySelected: () => void;
  onOpenSelected: () => void;
  onCopySingle: (query: string) => void;
  onSearchSingle: (query: string) => void;
  isDark?: boolean;
}

/**
 * DorkCategorySection - Displays a category of dorks with bulk actions.
 * Shows category info, select all, copy/open selected, and individual dork rows.
 */
export default function DorkCategorySection({
  category,
  queries,
  onToggleTemplate,
  onToggleAll,
  onCopySelected,
  onOpenSelected,
  onCopySingle,
  onSearchSingle,
  isDark = false,
}: DorkCategorySectionProps) {
  const theme = {
    cardBg: isDark ? '#1e293b' : 'white',
    cardBorder: isDark ? '#334155' : '#e5e7eb',
    text: isDark ? '#f1f5f9' : '#111827',
    textMuted: isDark ? '#94a3b8' : '#6b7280',
    textFaint: isDark ? '#64748b' : '#9ca3af',
    buttonBg: isDark ? '#1e293b' : 'white',
    buttonBorder: isDark ? '#475569' : '#d1d5db',
    buttonDisabledBg: isDark ? '#334155' : '#f3f4f6',
    buttonDisabledText: isDark ? '#64748b' : '#9ca3af',
    accentColor: '#3b82f6',
    greenButton: '#10b981',
    disabledGreenButton: isDark ? '#334155' : '#d1d5db',
  };

  const allChecked = queries.length > 0 && queries.every((q) => q.checked);
  const someChecked = queries.some((q) => q.checked);
  const selectedCount = queries.filter((q) => q.checked).length;

  return (
    <div
      style={{
        backgroundColor: theme.cardBg,
        borderRadius: '12px',
        border: `1px solid ${theme.cardBorder}`,
        padding: '20px',
        marginBottom: '20px',
        boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
      }}
    >
      {/* Header */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          marginBottom: '16px',
          flexWrap: 'wrap',
          gap: '12px',
        }}
      >
        {/* Category info */}
        <div>
          <h3
            style={{
              margin: 0,
              fontSize: '18px',
              fontWeight: 600,
              color: theme.text,
            }}
          >
            {category.label}
          </h3>
          <p
            style={{
              margin: '4px 0 0 0',
              fontSize: '14px',
              color: theme.textMuted,
            }}
          >
            {category.description}
          </p>
        </div>

        {/* Toolbar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            flexWrap: 'wrap',
          }}
        >
          {/* Select all checkbox */}
          <label
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '13px',
              color: theme.text,
              cursor: 'pointer',
            }}
          >
            <input
              type="checkbox"
              checked={allChecked}
              ref={(el) => {
                if (el) el.indeterminate = someChecked && !allChecked;
              }}
              onChange={(e) => onToggleAll(e.target.checked)}
              style={{
                width: '16px',
                height: '16px',
                accentColor: theme.accentColor,
              }}
            />
            Select all
          </label>

          {/* Copy selected button */}
          <button
            onClick={onCopySelected}
            disabled={!someChecked}
            style={{
              padding: '6px 12px',
              borderRadius: '6px',
              border: `1px solid ${theme.buttonBorder}`,
              backgroundColor: someChecked ? theme.buttonBg : theme.buttonDisabledBg,
              color: someChecked ? theme.text : theme.buttonDisabledText,
              cursor: someChecked ? 'pointer' : 'not-allowed',
              fontSize: '13px',
              fontWeight: 500,
            }}
          >
            Copy selected {selectedCount > 0 && `(${selectedCount})`}
          </button>

          {/* Open selected button */}
          <button
            onClick={onOpenSelected}
            disabled={!someChecked}
            style={{
              padding: '6px 12px',
              borderRadius: '6px',
              border: 'none',
              backgroundColor: someChecked ? theme.greenButton : theme.disabledGreenButton,
              color: 'white',
              cursor: someChecked ? 'pointer' : 'not-allowed',
              fontSize: '13px',
              fontWeight: 500,
            }}
          >
            Open selected in tabs
          </button>
        </div>
      </div>

      {/* Dork rows */}
      <div>
        {queries.map((q) => (
          <DorkRow
            key={q.templateId}
            query={q.finalQuery}
            description={q.description}
            checked={q.checked}
            onCheckedChange={(checked) => onToggleTemplate(q.templateId, checked)}
            onCopy={() => onCopySingle(q.finalQuery)}
            onSearch={() => onSearchSingle(q.finalQuery)}
            isDark={isDark}
          />
        ))}
      </div>
    </div>
  );
}
