'use client';

import React, { useState, useMemo } from 'react';
import type { AttackSurfacePreset } from '@/data/attackSurfacePresets';
import type { SearchEngineId } from '@/data/searchEngines';

interface PresetSelectorProps {
  presets: AttackSurfacePreset[];
  selectedPresetId: string | null;
  onSelectPreset: (presetId: string | null) => void;
  favoritePresets?: Set<string>;
  onToggleFavorite?: (presetId: string) => void;
  isDark?: boolean;
}

// Category configuration with icons and display names
const CATEGORY_CONFIG: Record<string, { icon: string; label: string; order: number }> = {
  'reconnaissance': { icon: '🔎', label: 'Reconnaissance', order: 1 },
  'social': { icon: '👥', label: 'Social & People OSINT', order: 2 },
  'infrastructure': { icon: '🖥️', label: 'Infrastructure', order: 3 },
  'credentials': { icon: '🔑', label: 'Credentials & Secrets', order: 4 },
  'vulnerability': { icon: '⚠️', label: 'Vulnerability Research', order: 5 },
  'code-intel': { icon: '💻', label: 'Code Intelligence', order: 6 },
};

// Engine icons for badges
const ENGINE_ICONS: Record<SearchEngineId, { icon: string; color: string }> = {
  'google': { icon: 'G', color: '#4285f4' },
  'shodan': { icon: 'S', color: '#d13639' },
  'github': { icon: '⌥', color: '#6e5494' },
  'censys': { icon: 'C', color: '#00b4d8' },
  'virustotal': { icon: 'V', color: '#394eff' },
  'wayback': { icon: 'W', color: '#2ca02c' },
};

/**
 * Get unique engines used by a preset with counts
 */
function getPresetEngines(preset: AttackSurfacePreset): Map<SearchEngineId, number> {
  const engineCounts = new Map<SearchEngineId, number>();
  for (const query of preset.queries) {
    const count = engineCounts.get(query.engine) || 0;
    engineCounts.set(query.engine, count + 1);
  }
  return engineCounts;
}

/**
 * PresetSelector - Displays attack surface presets in collapsible accordion sections
 * grouped by category, with search filtering and engine badges.
 */
export default function PresetSelector({
  presets,
  selectedPresetId,
  onSelectPreset,
  favoritePresets = new Set(),
  onToggleFavorite,
  isDark = false,
}: PresetSelectorProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(new Set(['favorites', ...Object.keys(CATEGORY_CONFIG)]));

  const theme = {
    cardBg: isDark ? '#1e293b' : 'white',
    cardBorder: isDark ? '#334155' : '#e5e7eb',
    text: isDark ? '#f1f5f9' : '#374151',
    textPrimary: isDark ? '#f1f5f9' : '#374151',
    textMuted: isDark ? '#94a3b8' : '#6b7280',
    textFaint: isDark ? '#64748b' : '#9ca3af',
    buttonBorder: isDark ? '#475569' : '#d1d5db',
    selectedBg: isDark ? '#1e1b4b' : '#f5f3ff',
    selectedBorder: '#8b5cf6',
    selectedText: isDark ? '#c4b5fd' : '#7c3aed',
    inputBg: isDark ? '#0f172a' : 'white',
    inputBorder: isDark ? '#475569' : '#d1d5db',
    accordionBg: isDark ? '#0f172a' : '#f9fafb',
    accordionHoverBg: isDark ? '#1e293b' : '#f3f4f6',
    searchHighlight: isDark ? '#fbbf24' : '#f59e0b',
    favoriteColor: '#f59e0b',
    favoriteBg: isDark ? '#451a03' : '#fffbeb',
    accent: isDark ? '#60a5fa' : '#3b82f6',
  };

  // Filter presets based on search query
  const filteredPresets = useMemo(() => {
    if (!searchQuery.trim()) return presets;
    const query = searchQuery.toLowerCase();
    return presets.filter(preset =>
      preset.name.toLowerCase().includes(query) ||
      preset.description.toLowerCase().includes(query) ||
      preset.category.toLowerCase().includes(query)
    );
  }, [presets, searchQuery]);

  // Get favorite presets
  const favoritePresetsList = useMemo(() => {
    return filteredPresets.filter(preset => favoritePresets.has(preset.id));
  }, [filteredPresets, favoritePresets]);

  // Group presets by category
  const groupedPresets = useMemo(() => {
    const groups = new Map<string, AttackSurfacePreset[]>();
    
    // Initialize all categories
    for (const category of Object.keys(CATEGORY_CONFIG)) {
      groups.set(category, []);
    }
    
    // Populate groups
    for (const preset of filteredPresets) {
      const categoryPresets = groups.get(preset.category) || [];
      categoryPresets.push(preset);
      groups.set(preset.category, categoryPresets);
    }
    
    // Sort categories by order and filter empty ones
    return Array.from(groups.entries())
      .filter(([_, categoryPresets]) => categoryPresets.length > 0)
      .sort((a, b) => (CATEGORY_CONFIG[a[0]]?.order || 99) - (CATEGORY_CONFIG[b[0]]?.order || 99));
  }, [filteredPresets]);

  // Toggle category expansion
  const toggleCategory = (category: string) => {
    setExpandedCategories(prev => {
      const next = new Set(prev);
      if (next.has(category)) {
        next.delete(category);
      } else {
        next.add(category);
      }
      return next;
    });
  };

  // Expand/collapse all
  const toggleAllCategories = (expand: boolean) => {
    if (expand) {
      setExpandedCategories(new Set(Object.keys(CATEGORY_CONFIG)));
    } else {
      setExpandedCategories(new Set());
    }
  };

  // Highlight search matches in text
  const highlightMatch = (text: string) => {
    if (!searchQuery.trim()) return text;
    const regex = new RegExp(`(${searchQuery.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
    const parts = text.split(regex);
    return parts.map((part, i) =>
      regex.test(part) ? (
        <mark key={i} style={{ backgroundColor: theme.searchHighlight, color: isDark ? '#000' : '#000', padding: '0 2px', borderRadius: '2px' }}>
          {part}
        </mark>
      ) : part
    );
  };

  // Helper function to get engine breakdown for a preset
  const getEngineBreakdown = (preset: AttackSurfacePreset) => {
    const engineCounts = new Map<SearchEngineId, number>();
    for (const query of preset.queries) {
      engineCounts.set(query.engine, (engineCounts.get(query.engine) || 0) + 1);
    }
    return Array.from(engineCounts.entries()).map(([engine, count]) => ({
      engine,
      count,
      color: ENGINE_ICONS[engine]?.color || '#6b7280',
    }));
  };

  return (
    <div
      style={{
        backgroundColor: theme.cardBg,
        borderRadius: '12px',
        padding: '20px 24px',
        marginBottom: '24px',
        border: `1px solid ${theme.cardBorder}`,
        boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
      }}
    >
      {/* Header */}
      <div style={{ marginBottom: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
          <span style={{ fontWeight: 600, color: theme.text, fontSize: '15px' }}>
            🎯 Attack Surface Presets
          </span>
          <div style={{ display: 'flex', gap: '8px' }}>
            {selectedPresetId && (
              <button
                onClick={() => onSelectPreset(null)}
                style={{
                  padding: '4px 12px',
                  fontSize: '12px',
                  borderRadius: '4px',
                  border: `1px solid ${theme.buttonBorder}`,
                  backgroundColor: theme.cardBg,
                  color: theme.textMuted,
                  cursor: 'pointer',
                }}
              >
                Clear preset
              </button>
            )}
            <button
              onClick={() => toggleAllCategories(expandedCategories.size === 0)}
              style={{
                padding: '4px 12px',
                fontSize: '12px',
                borderRadius: '4px',
                border: `1px solid ${theme.buttonBorder}`,
                backgroundColor: theme.cardBg,
                color: theme.textMuted,
                cursor: 'pointer',
              }}
            >
              {expandedCategories.size === 0 ? 'Expand all' : 'Collapse all'}
            </button>
          </div>
        </div>
        <p style={{ fontSize: '13px', color: theme.textMuted, margin: '0 0 12px 0' }}>
          Select a preset to focus your OSINT queries on a specific attack surface.
        </p>

        {/* Search Input */}
        <div style={{ position: 'relative' }}>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search presets by name, description, or category..."
            style={{
              width: '100%',
              padding: '10px 14px 10px 36px',
              fontSize: '14px',
              borderRadius: '8px',
              border: `1px solid ${theme.inputBorder}`,
              backgroundColor: theme.inputBg,
              color: theme.text,
              outline: 'none',
              boxSizing: 'border-box',
            }}
          />
          <span style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: theme.textMuted }}>
            🔍
          </span>
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              style={{
                position: 'absolute',
                right: '10px',
                top: '50%',
                transform: 'translateY(-50%)',
                background: 'none',
                border: 'none',
                color: theme.textMuted,
                cursor: 'pointer',
                fontSize: '16px',
                padding: '4px',
              }}
            >
              ×
            </button>
          )}
        </div>

        {/* Search Results Count */}
        {searchQuery && (
          <p style={{ fontSize: '12px', color: theme.textMuted, margin: '8px 0 0 0' }}>
            Found {filteredPresets.length} preset{filteredPresets.length !== 1 ? 's' : ''} matching "{searchQuery}"
          </p>
        )}
      </div>

      {/* Favorites Section */}
      {favoritePresets && favoritePresets.size > 0 && (
        <div style={{ marginBottom: '12px' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              marginBottom: '8px',
              padding: '8px 12px',
              background: `linear-gradient(135deg, ${theme.accent}20, ${theme.accent}10)`,
              borderRadius: '8px',
              border: `1px solid ${theme.accent}40`,
            }}
          >
            <span style={{ fontSize: '16px' }}>⭐</span>
            <span style={{ fontSize: '13px', fontWeight: 600, color: theme.accent }}>
              Favorites ({favoritePresets.size})
            </span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            {filteredPresets
              .filter(p => favoritePresets.has(p.id))
              .map(preset => {
                const isSelected = preset.id === selectedPresetId;
                const engineBadges = getEngineBreakdown(preset);
                return (
                  <div
                    key={`fav-${preset.id}`}
                    onClick={() => onSelectPreset(preset.id)}
                    style={{
                      padding: '12px',
                      borderRadius: '6px',
                      cursor: 'pointer',
                      background: isSelected ? `${theme.accent}20` : theme.cardBg,
                      border: `1px solid ${isSelected ? theme.accent : theme.cardBorder}`,
                      transition: 'all 0.15s ease',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span style={{ fontSize: '12px', fontWeight: 600, color: theme.textPrimary }}>
                          {preset.name}
                        </span>
                        <span style={{ fontSize: '10px', color: theme.textMuted, background: theme.inputBg, padding: '2px 6px', borderRadius: '4px' }}>
                          {preset.queries.length} queries
                        </span>
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleFavorite?.(preset.id);
                        }}
                        style={{
                          background: 'none',
                          border: 'none',
                          cursor: 'pointer',
                          padding: '4px',
                          fontSize: '14px',
                          opacity: 0.9,
                        }}
                        title="Remove from favorites"
                      >
                        ⭐
                      </button>
                    </div>
                    {/* Engine badges */}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                      {engineBadges.map(({ engine, count, color }) => (
                        <span
                          key={engine}
                          style={{
                            fontSize: '9px',
                            padding: '2px 5px',
                            borderRadius: '3px',
                            background: `${color}20`,
                            color: color,
                            fontWeight: 500,
                          }}
                        >
                          {engine}: {count}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
          </div>
        </div>
      )}

      {/* Accordion Categories */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {groupedPresets.map(([category, categoryPresets]) => {
          const config = CATEGORY_CONFIG[category] || { icon: '📁', label: category, order: 99 };
          const isExpanded = expandedCategories.has(category);
          const hasSelectedPreset = categoryPresets.some(p => p.id === selectedPresetId);

          return (
            <div
              key={category}
              style={{
                borderRadius: '8px',
                border: `1px solid ${hasSelectedPreset ? theme.selectedBorder : theme.cardBorder}`,
                overflow: 'hidden',
              }}
            >
              {/* Category Header */}
              <button
                onClick={() => toggleCategory(category)}
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  backgroundColor: hasSelectedPreset ? theme.selectedBg : theme.accordionBg,
                  border: 'none',
                  cursor: 'pointer',
                  textAlign: 'left',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ fontSize: '14px', transform: isExpanded ? 'rotate(90deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }}>
                    ▶
                  </span>
                  <span style={{ fontSize: '16px' }}>{config.icon}</span>
                  <span style={{ fontWeight: 600, color: hasSelectedPreset ? theme.selectedText : theme.text, fontSize: '14px' }}>
                    {highlightMatch(config.label)}
                  </span>
                  <span style={{
                    fontSize: '12px',
                    color: theme.textMuted,
                    backgroundColor: isDark ? '#334155' : '#e5e7eb',
                    padding: '2px 8px',
                    borderRadius: '10px',
                  }}>
                    {categoryPresets.length}
                  </span>
                </div>
              </button>

              {/* Category Content */}
              {isExpanded && (
                <div style={{ padding: '12px', backgroundColor: theme.cardBg }}>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                      gap: '10px',
                    }}
                  >
                    {categoryPresets.map((preset) => {
                      const isSelected = selectedPresetId === preset.id;
                      const isFavorite = favoritePresets.has(preset.id);
                      const engineCounts = getPresetEngines(preset);

                      return (
                        <div
                          key={preset.id}
                          style={{
                            position: 'relative',
                            padding: '12px 14px',
                            paddingRight: '36px', // Room for favorite button
                            textAlign: 'left',
                            borderRadius: '8px',
                            border: isSelected ? `2px solid ${theme.selectedBorder}` : `1px solid ${theme.cardBorder}`,
                            backgroundColor: isSelected ? theme.selectedBg : theme.cardBg,
                            cursor: 'pointer',
                            transition: 'all 0.15s ease',
                          }}
                          onClick={() => onSelectPreset(isSelected ? null : preset.id)}
                        >
                          {/* Favorite Button */}
                          {onToggleFavorite && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                onToggleFavorite(preset.id);
                              }}
                              style={{
                                position: 'absolute',
                                top: '10px',
                                right: '10px',
                                background: 'transparent',
                                border: 'none',
                                cursor: 'pointer',
                                fontSize: '18px',
                                padding: '2px',
                                opacity: isFavorite ? 1 : 0.5,
                                transition: 'all 0.15s ease',
                                filter: isFavorite ? 'none' : 'grayscale(100%)',
                              }}
                              onMouseEnter={(e) => {
                                e.currentTarget.style.opacity = '1';
                                e.currentTarget.style.transform = 'scale(1.2)';
                              }}
                              onMouseLeave={(e) => {
                                e.currentTarget.style.opacity = isFavorite ? '1' : '0.5';
                                e.currentTarget.style.transform = 'scale(1)';
                              }}
                              title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
                            >
                              {isFavorite ? '⭐' : '⭐'}
                            </button>
                          )}

                          {/* Preset Name */}
                          <div
                            style={{
                              fontWeight: 600,
                              fontSize: '13px',
                              color: isSelected ? theme.selectedText : theme.text,
                              marginBottom: '4px',
                            }}
                          >
                            {preset.icon} {highlightMatch(preset.name)}
                          </div>

                          {/* Description */}
                          <div
                            style={{
                              fontSize: '11px',
                              color: theme.textMuted,
                              lineHeight: 1.4,
                              marginBottom: '8px',
                              display: '-webkit-box',
                              WebkitLineClamp: 2,
                              WebkitBoxOrient: 'vertical',
                              overflow: 'hidden',
                            }}
                          >
                            {highlightMatch(preset.description)}
                          </div>

                          {/* Engine Badges & Query Count */}
                          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '6px' }}>
                            {/* Engine Badges */}
                            <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
                              {Array.from(engineCounts.entries()).map(([engine, count]) => {
                                const engineConfig = ENGINE_ICONS[engine];
                                return (
                                  <span
                                    key={engine}
                                    title={`${engine}: ${count} queries`}
                                    style={{
                                      fontSize: '9px',
                                      fontWeight: 700,
                                      padding: '2px 5px',
                                      borderRadius: '4px',
                                      backgroundColor: isDark ? `${engineConfig.color}33` : `${engineConfig.color}22`,
                                      color: engineConfig.color,
                                      border: `1px solid ${engineConfig.color}55`,
                                    }}
                                  >
                                    {engineConfig.icon} {count}
                                  </span>
                                );
                              })}
                            </div>

                            {/* Total Query Count */}
                            <span style={{ fontSize: '10px', color: theme.textFaint }}>
                              {preset.queries.length} total
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* No Results */}
      {groupedPresets.length === 0 && searchQuery && (
        <div style={{ textAlign: 'center', padding: '40px 20px', color: theme.textMuted }}>
          <p style={{ fontSize: '16px', marginBottom: '8px' }}>No presets found matching "{searchQuery}"</p>
          <button
            onClick={() => setSearchQuery('')}
            style={{
              padding: '8px 16px',
              fontSize: '13px',
              borderRadius: '6px',
              border: `1px solid ${theme.buttonBorder}`,
              backgroundColor: theme.cardBg,
              color: theme.text,
              cursor: 'pointer',
            }}
          >
            Clear search
          </button>
        </div>
      )}
    </div>
  );
}
