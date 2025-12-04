'use client';

import React from 'react';
import { SEARCH_ENGINES, type SearchEngineId } from '@/data/searchEngines';

interface EngineFilterProps {
  selectedEngines: SearchEngineId[];
  onToggleEngine: (engineId: SearchEngineId) => void;
  isDark?: boolean;
}

/**
 * EngineFilter - Toggle buttons for selecting which search engines to use.
 */
export default function EngineFilter({
  selectedEngines,
  onToggleEngine,
  isDark = false,
}: EngineFilterProps) {
  const theme = {
    containerBg: isDark ? '#1e293b' : '#f8fafc',
    containerBorder: isDark ? '#334155' : '#e2e8f0',
    text: isDark ? '#e2e8f0' : '#334155',
    textMuted: isDark ? '#94a3b8' : '#64748b',
    buttonBorder: isDark ? '#475569' : '#cbd5e1',
  };

  const engines = Object.values(SEARCH_ENGINES);

  return (
    <div
      style={{
        backgroundColor: theme.containerBg,
        borderRadius: '10px',
        padding: '14px 18px',
        border: `1px solid ${theme.containerBorder}`,
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          marginBottom: '12px',
        }}
      >
        <span style={{ fontSize: '16px' }}>🔎</span>
        <span
          style={{
            fontWeight: 600,
            fontSize: '14px',
            color: theme.text,
          }}
        >
          Search Engines
        </span>
        <span
          style={{
            fontSize: '12px',
            color: theme.textMuted,
          }}
        >
          ({selectedEngines.length} selected)
        </span>
      </div>

      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '10px',
        }}
      >
        {engines.map((engine) => {
          const isSelected = selectedEngines.includes(engine.id);
          
          return (
            <button
              key={engine.id}
              onClick={() => onToggleEngine(engine.id)}
              title={engine.description}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '8px 14px',
                borderRadius: '8px',
                border: isSelected
                  ? `2px solid ${engine.color}`
                  : `1px solid ${theme.buttonBorder}`,
                backgroundColor: isSelected
                  ? (isDark ? engine.darkBgColor : engine.bgColor)
                  : 'transparent',
                cursor: 'pointer',
                transition: 'all 0.15s ease',
                opacity: isSelected ? 1 : 0.7,
              }}
            >
              <span style={{ fontSize: '18px' }}>{engine.icon}</span>
              <span
                style={{
                  fontSize: '13px',
                  fontWeight: isSelected ? 600 : 400,
                  color: isSelected ? engine.color : theme.text,
                }}
              >
                {engine.name}
              </span>
              {isSelected && (
                <span style={{ fontSize: '12px', color: engine.color }}>✓</span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
