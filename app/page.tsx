'use client';

import React, { useState, useMemo, useCallback, useEffect } from 'react';
import { DORK_CATEGORIES, type DorkCategory } from '../data/dorkTemplates';
import { ATTACK_SURFACE_PRESETS, type KeywordContext, type AttackSurfacePreset, type PresetQuery } from '../data/attackSurfacePresets';
import { SEARCH_ENGINES, type SearchEngineId } from '../data/searchEngines';
import { resolveTemplateQuery, hasAllPlaceholdersFilled, getFilledPlaceholderCount } from '../utils/resolveTemplate';
import ModeToggle from '../components/ModeToggle';
import DorkCategorySection from '../components/DorkCategorySection';
import PresetSelector from '../components/PresetSelector';
import OSINTFields, { type OSINTFieldType } from '../components/OSINTFields';
import EngineFilter from '../components/EngineFilter';
import ThemeToggle from '../components/ThemeToggle';
import PopupBlockedModal from '../components/PopupBlockedModal';

type Mode = 'domain' | 'keyword';

// Valid OSINT field names for type filtering
const VALID_OSINT_FIELDS: OSINTFieldType[] = [
  'fullName', 'username', 'email', 'company', 
  'phone', 'location', 'jobTitle', 'ipAddress', 
  'technology', 'productName', 'cveId', 'port'
];

// Type for generated query items
type GeneratedQueryItem = {
  templateId: string;
  finalQuery: string;
  description: string;
  engine: SearchEngineId;
  group?: string; // Optional grouping for organized display
  specificity?: number; // Number of filled placeholders used (for relevancy sorting)
};

// Theme colors
const themes = {
  light: {
    bg: '#f9fafb',
    cardBg: 'white',
    cardBorder: '#e5e7eb',
    text: '#374151',
    textPrimary: '#374151',
    textSecondary: '#4b5563',
    textMuted: '#6b7280',
    textFaint: '#9ca3af',
    inputBg: 'white',
    inputBorder: '#d1d5db',
    accent: '#3b82f6',
    accentPurple: '#8b5cf6',
    presetBg: '#f5f3ff',
    presetBorder: '#8b5cf6',
    presetText: '#6d28d9',
    categoryPillBg: 'white',
    categoryPillBorder: '#e5e7eb',
    categoryPillActiveBg: '#eff6ff',
    categoryPillActiveBorder: '#3b82f6',
    categoryPillActiveText: '#1d4ed8',
    globalBarBg: '#1f2937',
    warningBg: '#fef3c7',
    warningBorder: '#f59e0b',
    warningText: '#78350f',
    warningTitle: '#92400e',
    codeBg: '#f3f4f6',
    rowBg: '#fafafa',
    rowSelectedBg: '#eff6ff',
    rowBorder: '#e5e7eb',
    rowSelectedBorder: '#3b82f6',
  },
  dark: {
    bg: '#0f172a',
    cardBg: '#1e293b',
    cardBorder: '#334155',
    text: '#f1f5f9',
    textPrimary: '#f1f5f9',
    textSecondary: '#cbd5e1',
    textMuted: '#94a3b8',
    textFaint: '#64748b',
    inputBg: '#0f172a',
    inputBorder: '#475569',
    accent: '#60a5fa',
    accentPurple: '#a78bfa',
    presetBg: '#1e1b4b',
    presetBorder: '#7c3aed',
    presetText: '#c4b5fd',
    categoryPillBg: '#1e293b',
    categoryPillBorder: '#475569',
    categoryPillActiveBg: '#1e3a5f',
    categoryPillActiveBorder: '#60a5fa',
    categoryPillActiveText: '#93c5fd',
    globalBarBg: '#0f172a',
    warningBg: '#422006',
    warningBorder: '#b45309',
    warningText: '#fcd34d',
    warningTitle: '#fbbf24',
    codeBg: '#0f172a',
    rowBg: '#0f172a',
    rowSelectedBg: '#1e3a5f',
    rowBorder: '#334155',
    rowSelectedBorder: '#60a5fa',
  },
};

/**
 * Copies text to clipboard using modern API with fallback.
 */
async function copyToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    // Fallback for older browsers
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
    return true;
  } catch (err) {
    console.error('Failed to copy to clipboard:', err);
    return false;
  }
}

/**
 * Main page component for DFUF - Enhanced Google Dork Generator.
 */
export default function HomePage() {
  // Theme state
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Load theme preference from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('defuf-dark-mode');
    if (saved !== null) {
      setIsDarkMode(saved === 'true');
    } else {
      // Check system preference
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      setIsDarkMode(prefersDark);
    }

    // Load session data from localStorage
    try {
      const sessionData = localStorage.getItem('defuf-session');
      if (sessionData) {
        const data = JSON.parse(sessionData);
        if (data.selectedPresetId) setSelectedPresetId(data.selectedPresetId);
        if (data.selectedEngines) setSelectedEngines(data.selectedEngines);
        if (data.keyword) setKeyword(data.keyword);
        if (data.mode) setMode(data.mode);
        if (data.fullName) setFullName(data.fullName);
        if (data.username) setUsername(data.username);
        if (data.email) setEmail(data.email);
        if (data.company) setCompany(data.company);
        if (data.phone) setPhone(data.phone);
        if (data.location) setLocation(data.location);
        if (data.jobTitle) setJobTitle(data.jobTitle);
        if (data.ipAddress) setIpAddress(data.ipAddress);
        if (data.technology) setTechnology(data.technology);
        if (data.productName) setProductName(data.productName);
        if (data.cveId) setCveId(data.cveId);
        if (data.port) setPort(data.port);
        if (data.showOSINTFields) setShowOSINTFields(data.showOSINTFields);
      }
      
      // Load favorites
      const favoritesData = localStorage.getItem('defuf-favorites');
      if (favoritesData) {
        setFavoritePresets(new Set(JSON.parse(favoritesData)));
      }
      
      // Load history
      const historyData = localStorage.getItem('defuf-history');
      if (historyData) {
        setQueryHistory(JSON.parse(historyData));
      }
    } catch (e) {
      console.warn('Failed to load session data:', e);
    }
  }, []);

  // Save theme preference
  const toggleTheme = useCallback(() => {
    setIsDarkMode((prev) => {
      const next = !prev;
      localStorage.setItem('defuf-dark-mode', String(next));
      return next;
    });
  }, []);

  const theme = isDarkMode ? themes.dark : themes.light;

  // Core state
  const [keyword, setKeyword] = useState('');
  const [mode, setMode] = useState<Mode>('domain');
  const [selectedCategories, setSelectedCategories] = useState<Set<string>>(new Set());
  const [selectedTemplates, setSelectedTemplates] = useState<Set<string>>(new Set());
  const [hasGenerated, setHasGenerated] = useState(false);
  const [globalCopyFeedback, setGlobalCopyFeedback] = useState(false);

  // Multi-engine state
  const [selectedEngines, setSelectedEngines] = useState<SearchEngineId[]>(['google']);

  // Results view mode: 'flat' shows all results in a list, 'grouped' organizes by engine
  const [resultsViewMode, setResultsViewMode] = useState<'flat' | 'grouped'>('grouped');
  // Track which engine groups are expanded in grouped view
  const [expandedEngineGroups, setExpandedEngineGroups] = useState<Set<SearchEngineId>>(
    new Set<SearchEngineId>(['google', 'shodan', 'github', 'censys', 'virustotal', 'wayback'])
  );
  // Search filter for generated results
  const [resultsSearchQuery, setResultsSearchQuery] = useState('');

  // DFUF state: Attack Surface Presets
  const [selectedPresetId, setSelectedPresetId] = useState<string | null>(null);

  // Preset Favorites state
  const [favoritePresets, setFavoritePresets] = useState<Set<string>>(new Set());

  // Query History state
  const [queryHistory, setQueryHistory] = useState<Array<{
    id: string;
    timestamp: number;
    presetId: string | null;
    presetName: string | null;
    keyword: string;
    queryCount: number;
    engines: SearchEngineId[];
  }>>([]);
  const [showHistory, setShowHistory] = useState(false);

  // Progress/Loading state
  const [isGenerating, setIsGenerating] = useState(false);

  // Rate limiting state for bulk URL opener
  const [isOpeningTabs, setIsOpeningTabs] = useState(false);
  const [tabOpenProgress, setTabOpenProgress] = useState({ current: 0, total: 0 });

  // DFUF state: OSINT fields (basic)
  const [fullName, setFullName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');

  // DFUF state: OSINT fields (extended for multi-engine)
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [jobTitle, setJobTitle] = useState('');
  const [ipAddress, setIpAddress] = useState('');
  const [technology, setTechnology] = useState('');
  const [productName, setProductName] = useState('');
  const [cveId, setCveId] = useState('');
  const [port, setPort] = useState('');

  // Advanced OSINT toggle - shows OSINT fields even without a preset
  const [showOSINTFields, setShowOSINTFields] = useState(false);

  // Popup reminder modal state
  const [showPopupBlockedModal, setShowPopupBlockedModal] = useState(false);
  const [pendingUrls, setPendingUrls] = useState<{ query: string; engine: SearchEngineId }[]>([]);
  const [hasUserDismissedPopupReminder, setHasUserDismissedPopupReminder] = useState(false);

  // Load popup reminder dismissal state from localStorage
  useEffect(() => {
    const dismissed = localStorage.getItem('defuf-popup-reminder-dismissed');
    if (dismissed === 'true') {
      setHasUserDismissedPopupReminder(true);
    }
  }, []);

  // Session persistence - Save session data to localStorage (debounced)
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      const sessionData = {
        selectedPresetId,
        selectedEngines,
        keyword,
        mode,
        fullName,
        username,
        email,
        company,
        phone,
        location,
        jobTitle,
        ipAddress,
        technology,
        productName,
        cveId,
        port,
        showOSINTFields,
      };
      localStorage.setItem('defuf-session', JSON.stringify(sessionData));
    }, 500); // Debounce 500ms
    
    return () => clearTimeout(timeoutId);
  }, [selectedPresetId, selectedEngines, keyword, mode, fullName, username, email, company, 
      phone, location, jobTitle, ipAddress, technology, productName, cveId, port, showOSINTFields]);

  // Session persistence - Save favorites to localStorage
  useEffect(() => {
    localStorage.setItem('defuf-favorites', JSON.stringify(Array.from(favoritePresets)));
  }, [favoritePresets]);

  // Session persistence - Save history to localStorage (keep last 20)
  useEffect(() => {
    const limitedHistory = queryHistory.slice(0, 20);
    localStorage.setItem('defuf-history', JSON.stringify(limitedHistory));
  }, [queryHistory]);

  // Clear All function - resets everything
  const handleClearAll = useCallback(() => {
    setKeyword('');
    setFullName('');
    setUsername('');
    setEmail('');
    setCompany('');
    setPhone('');
    setLocation('');
    setJobTitle('');
    setIpAddress('');
    setTechnology('');
    setProductName('');
    setCveId('');
    setPort('');
    setSelectedPresetId(null);
    setSelectedCategories(new Set());
    setSelectedTemplates(new Set());
    setHasGenerated(false);
    setShowOSINTFields(false);
    setMode('domain');
    setSelectedEngines(['google']);
  }, []);

  // Toggle engine selection
  const toggleEngine = useCallback((engineId: SearchEngineId) => {
    setSelectedEngines(prev => {
      if (prev.includes(engineId)) {
        // Don't allow deselecting if it's the only one
        if (prev.length === 1) return prev;
        return prev.filter(e => e !== engineId);
      }
      return [...prev, engineId];
    });
  }, []);

  // Check if there's anything to clear
  const hasAnythingToClear = keyword || fullName || username || email || company || 
    phone || location || jobTitle || ipAddress || technology || productName || cveId || port ||
    selectedPresetId || selectedCategories.size > 0 || selectedTemplates.size > 0 || hasGenerated;

  // Build KeywordContext from all inputs
  const keywordContext: KeywordContext = useMemo(() => ({
    keyword,
    fullName: fullName || undefined,
    username: username || undefined,
    email: email || undefined,
    company: company || undefined,
    phone: phone || undefined,
    location: location || undefined,
    jobTitle: jobTitle || undefined,
    ipAddress: ipAddress || undefined,
    technology: technology || undefined,
    productName: productName || undefined,
    cveId: cveId || undefined,
    port: port || undefined,
  }), [keyword, fullName, username, email, company, phone, location, jobTitle, ipAddress, technology, productName, cveId, port]);

  // Get selected preset object
  const selectedPreset = useMemo(() => {
    if (!selectedPresetId) return null;
    return ATTACK_SURFACE_PRESETS.find((p) => p.id === selectedPresetId) || null;
  }, [selectedPresetId]);

  // Smart mode detection - analyze input to suggest appropriate mode
  const detectedInputType = useMemo((): { type: Mode; confidence: 'high' | 'medium' | 'low'; reason: string } | null => {
    const trimmed = keyword.trim();
    if (!trimmed || trimmed.length < 3) return null;

    // Domain patterns
    const domainRegex = /^[a-zA-Z0-9]([a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(\.[a-zA-Z]{2,})+$/;
    const hasSpaces = /\s/.test(trimmed);
    const hasDot = trimmed.includes('.');
    const looksLikeDomain = domainRegex.test(trimmed);
    const hasCommonTLD = /\.(com|org|net|io|co|edu|gov|mil|info|biz|dev|app|cloud)$/i.test(trimmed);
    const isIPv4 = /^(\d{1,3}\.){3}\d{1,3}$/.test(trimmed);

    // High confidence domain detection
    if (looksLikeDomain && hasCommonTLD && !hasSpaces) {
      return { type: 'domain', confidence: 'high', reason: 'Looks like a domain name' };
    }
    if (isIPv4) {
      return { type: 'domain', confidence: 'high', reason: 'Looks like an IP address' };
    }

    // Medium confidence domain (has dot, no spaces, but uncommon TLD)
    if (hasDot && !hasSpaces && trimmed.split('.').length >= 2) {
      const parts = trimmed.split('.');
      const lastPart = parts[parts.length - 1];
      if (lastPart.length >= 2 && lastPart.length <= 10 && /^[a-zA-Z]+$/.test(lastPart)) {
        return { type: 'domain', confidence: 'medium', reason: 'Might be a domain' };
      }
    }

    // High confidence keyword detection
    if (hasSpaces || trimmed.includes('"') || /^[a-zA-Z\s]+$/.test(trimmed)) {
      return { type: 'keyword', confidence: 'high', reason: 'Looks like a keyword phrase' };
    }

    return null;
  }, [keyword]);

  // Show suggestion only when detected type differs from current mode
  const showModeSuggestion = useMemo(() => {
    if (!detectedInputType) return false;
    if (detectedInputType.confidence === 'low') return false;
    return detectedInputType.type !== mode;
  }, [detectedInputType, mode]);

  // Determine which OSINT fields are used by the current preset (extracted from query templates)
  const highlightedOSINTFields = useMemo((): OSINTFieldType[] => {
    if (!selectedPreset) return [];
    // Extract used fields from preset query templates
    const usedFields = new Set<string>();
    for (const query of selectedPreset.queries) {
      const matches = query.template.match(/\{([^}]+)\}/g);
      if (matches) {
        matches.forEach((match: string) => usedFields.add(match.replace(/[{}]/g, '')));
      }
    }
    // Filter to only valid OSINT field types
    return Array.from(usedFields).filter((field): field is OSINTFieldType => 
      VALID_OSINT_FIELDS.includes(field as OSINTFieldType)
    );
  }, [selectedPreset]);

  // Should show OSINT fields?
  const shouldShowOSINTFields = useMemo(() => {
    return showOSINTFields || highlightedOSINTFields.length > 0;
  }, [showOSINTFields, highlightedOSINTFields]);

  // Handle preset selection
  const handleSelectPreset = useCallback((presetId: string | null) => {
    setSelectedPresetId(presetId);
    
    // Auto-show OSINT fields and auto-select engines when a preset is selected
    if (presetId) {
      setShowOSINTFields(true);
      
      // Find the preset and extract unique engines from its queries
      const preset = ATTACK_SURFACE_PRESETS.find(p => p.id === presetId);
      if (preset && preset.queries.length > 0) {
        const uniqueEngines = new Set(preset.queries.map(q => q.engine));
        setSelectedEngines(Array.from(uniqueEngines));
      }
    }
  }, []);

  // Determine which categories to show (only for base DORK_CATEGORIES)
  const activeCategories = useMemo(() => {
    if (selectedCategories.size === 0) {
      return DORK_CATEGORIES;
    }
    return DORK_CATEGORIES.filter((cat) => selectedCategories.has(cat.id));
  }, [selectedCategories]);

  // Generate all queries for active categories
  const generatedCategoryQueries = useMemo((): Map<string, GeneratedQueryItem[]> => {
    if (!hasGenerated) return new Map();
    
    // Need at least keyword for category queries
    if (!keyword.trim()) return new Map();

    const result = new Map<string, GeneratedQueryItem[]>();

    for (const category of activeCategories) {
      const queries = category.templates.map((template) => ({
        templateId: `cat:${category.id}:${template.id}`,
        finalQuery: resolveTemplateQuery(template.query, keywordContext, mode),
        description: template.description,
        engine: 'google' as SearchEngineId, // Category templates are Google dorks
      }));
      result.set(category.id, queries);
    }

    return result;
  }, [hasGenerated, keyword, mode, activeCategories, keywordContext]);

  // Generate queries for selected preset (DFUF feature)
  // Sort by specificity: queries using more filled fields appear first (more targeted/relevant)
  const generatedPresetQueries = useMemo((): GeneratedQueryItem[] => {
    if (!hasGenerated || !selectedPreset) return [];

    // Filter queries that have valid placeholders filled AND match selected engines
    const filteredQueries = selectedPreset.queries
      .filter((query: PresetQuery) => 
        hasAllPlaceholdersFilled(query.template, keywordContext) &&
        selectedEngines.includes(query.engine)
      )
      .map((query: PresetQuery, index: number) => ({
        templateId: `preset:${selectedPreset.id}:${index}`,
        finalQuery: resolveTemplateQuery(query.template, keywordContext, mode),
        description: query.label,
        engine: query.engine,
        group: query.group, // Preserve group for organized display
        // Calculate specificity for sorting
        specificity: getFilledPlaceholderCount(query.template, keywordContext),
      }));

    // Sort by specificity (descending) - most targeted queries first
    // Secondary sort by original order to maintain consistency for same specificity
    return filteredQueries.sort((a, b) => b.specificity - a.specificity);
  }, [hasGenerated, selectedPreset, keywordContext, mode, selectedEngines]);

  // Group queries by engine for organized display
  const groupedByEngine = useMemo(() => {
    const groups = new Map<SearchEngineId, GeneratedQueryItem[]>();
    for (const q of generatedPresetQueries) {
      const existing = groups.get(q.engine) || [];
      existing.push(q);
      groups.set(q.engine, existing);
    }
    return groups;
  }, [generatedPresetQueries]);

  // Filter generated queries based on search
  const filteredPresetQueries = useMemo(() => {
    if (!resultsSearchQuery.trim()) return generatedPresetQueries;
    const search = resultsSearchQuery.toLowerCase();
    return generatedPresetQueries.filter(q => 
      q.finalQuery.toLowerCase().includes(search) ||
      q.description.toLowerCase().includes(search) ||
      q.engine.toLowerCase().includes(search)
    );
  }, [generatedPresetQueries, resultsSearchQuery]);

  // Group filtered queries by engine
  const filteredGroupedByEngine = useMemo(() => {
    const groups = new Map<SearchEngineId, GeneratedQueryItem[]>();
    for (const q of filteredPresetQueries) {
      const existing = groups.get(q.engine) || [];
      existing.push(q);
      groups.set(q.engine, existing);
    }
    return groups;
  }, [filteredPresetQueries]);

  // Handle category toggle
  const toggleCategory = useCallback((categoryId: string) => {
    setSelectedCategories((prev) => {
      const next = new Set(prev);
      if (next.has(categoryId)) {
        next.delete(categoryId);
      } else {
        next.add(categoryId);
      }
      return next;
    });
  }, []);

  // Handle template selection toggle
  const toggleTemplate = useCallback((templateId: string, checked: boolean) => {
    setSelectedTemplates((prev) => {
      const next = new Set(prev);
      if (checked) {
        next.add(templateId);
      } else {
        next.delete(templateId);
      }
      return next;
    });
  }, []);

  // Toggle all templates in a category
  const toggleAllInCategory = useCallback(
    (category: DorkCategory, checked: boolean) => {
      setSelectedTemplates((prev) => {
        const next = new Set(prev);
        for (const template of category.templates) {
          const templateId = `cat:${category.id}:${template.id}`;
          if (checked) {
            next.add(templateId);
          } else {
            next.delete(templateId);
          }
        }
        return next;
      });
    },
    []
  );

  // Toggle all preset queries
  const toggleAllInPreset = useCallback(
    (preset: AttackSurfacePreset, checked: boolean) => {
      setSelectedTemplates((prev) => {
        const next = new Set(prev);
        preset.queries.forEach((query: PresetQuery, index: number) => {
          // Only toggle if query has valid placeholders AND is from selected engine
          if (
            hasAllPlaceholdersFilled(query.template, keywordContext) &&
            selectedEngines.includes(query.engine)
          ) {
            const templateId = `preset:${preset.id}:${index}`;
            if (checked) {
              next.add(templateId);
            } else {
              next.delete(templateId);
            }
          }
        });
        return next;
      });
    },
    [keywordContext, selectedEngines]
  );

  // Quick select all queries for a specific engine
  const selectAllByEngine = useCallback(
    (engineId: SearchEngineId, checked: boolean) => {
      setSelectedTemplates((prev) => {
        const next = new Set(prev);
        for (const q of filteredPresetQueries) {
          if (q.engine === engineId) {
            if (checked) {
              next.add(q.templateId);
            } else {
              next.delete(q.templateId);
            }
          }
        }
        return next;
      });
    },
    [filteredPresetQueries]
  );

  // Get all visible template IDs (categories + preset)
  const allVisibleTemplateIds = useMemo(() => {
    const ids: string[] = [];
    
    // Category templates (only if Google is selected since they're Google dorks)
    if (selectedEngines.includes('google')) {
      for (const category of activeCategories) {
        for (const template of category.templates) {
          ids.push(`cat:${category.id}:${template.id}`);
        }
      }
    }
    
    // Preset queries (only valid ones from selected engines)
    if (selectedPreset) {
      selectedPreset.queries.forEach((query: PresetQuery, index: number) => {
        if (
          hasAllPlaceholdersFilled(query.template, keywordContext) &&
          selectedEngines.includes(query.engine)
        ) {
          ids.push(`preset:${selectedPreset.id}:${index}`);
        }
      });
    }
    
    return ids;
  }, [activeCategories, selectedPreset, keywordContext, selectedEngines]);

  // Toggle all visible templates
  const toggleAllVisible = useCallback(
    (checked: boolean) => {
      setSelectedTemplates((prev) => {
        const next = new Set(prev);
        for (const id of allVisibleTemplateIds) {
          if (checked) {
            next.add(id);
          } else {
            next.delete(id);
          }
        }
        return next;
      });
    },
    [allVisibleTemplateIds]
  );

  // Get all selected queries (categories + preset)
  const getSelectedQueries = useCallback((): { query: string; engine: SearchEngineId }[] => {
    const queries: { query: string; engine: SearchEngineId }[] = [];
    
    // Category queries (Google dorks)
    if (selectedEngines.includes('google')) {
      for (const category of activeCategories) {
        const categoryQueries = generatedCategoryQueries.get(category.id) || [];
        for (const q of categoryQueries) {
          if (selectedTemplates.has(q.templateId)) {
            queries.push({ query: q.finalQuery, engine: q.engine });
          }
        }
      }
    }
    
    // Preset queries
    for (const q of generatedPresetQueries) {
      if (selectedTemplates.has(q.templateId)) {
        queries.push({ query: q.finalQuery, engine: q.engine });
      }
    }
    
    return queries;
  }, [activeCategories, generatedCategoryQueries, generatedPresetQueries, selectedTemplates, selectedEngines]);

  // Copy all selected queries
  const copyAllSelected = useCallback(async () => {
    const queries = getSelectedQueries();
    if (queries.length === 0) return;

    const queryStrings = queries.map(q => q.query);
    const success = await copyToClipboard(queryStrings.join('\n'));
    if (success) {
      setGlobalCopyFeedback(true);
      setTimeout(() => setGlobalCopyFeedback(false), 2000);
    }
  }, [getSelectedQueries]);

  // Rate-limited tab opener for bulk URL opening
  const openTabsWithRateLimit = useCallback(async (items: { query: string; engine: SearchEngineId }[]) => {
    if (items.length === 0) return;
    
    setIsOpeningTabs(true);
    setTabOpenProgress({ current: 0, total: items.length });
    
    const DELAY_MS = 300; // 300ms between tabs to avoid blocking
    
    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      const url = SEARCH_ENGINES[item.engine].buildSearchUrl(item.query);
      window.open(url, '_blank');
      setTabOpenProgress({ current: i + 1, total: items.length });
      
      // Wait before opening next tab (except for last one)
      if (i < items.length - 1) {
        await new Promise(resolve => setTimeout(resolve, DELAY_MS));
      }
    }
    
    setIsOpeningTabs(false);
    setTabOpenProgress({ current: 0, total: 0 });
  }, []);

  // Helper function to open tabs - shows reminder modal first (unless dismissed)
  const openTabsWithPopupReminder = useCallback(async (items: { query: string; engine: SearchEngineId }[]) => {
    if (items.length === 0) return;

    // If user has dismissed the reminder, open tabs directly
    if (hasUserDismissedPopupReminder) {
      await openTabsWithRateLimit(items);
      return;
    }

    // Otherwise, show the reminder modal first
    setPendingUrls(items);
    setShowPopupBlockedModal(true);
  }, [hasUserDismissedPopupReminder, openTabsWithRateLimit]);

  // Open a single query - no reminder needed for single tabs
  const openSingleQuery = useCallback((query: string, engine: SearchEngineId = 'google') => {
    const searchEngine = SEARCH_ENGINES[engine];
    const url = searchEngine.buildSearchUrl(query);
    window.open(url, '_blank');
  }, []);

  // Open all selected queries in tabs (with popup detection and warning for large batches)
  const openAllSelected = useCallback(() => {
    const queries = getSelectedQueries();
    
    // Warn user if opening more than 10 tabs
    if (queries.length > 10) {
      const confirmed = window.confirm(
        `You are about to open ${queries.length} tabs. This may slow down your browser.\n\nAre you sure you want to continue?`
      );
      if (!confirmed) return;
    }
    
    openTabsWithPopupReminder(queries);
  }, [getSelectedQueries, openTabsWithPopupReminder]);

  // Copy selected in a category
  const copySelectedInCategory = useCallback(
    async (categoryId: string) => {
      const categoryQueries = generatedCategoryQueries.get(categoryId) || [];
      const queries = categoryQueries
        .filter((q) => selectedTemplates.has(q.templateId))
        .map((q) => q.finalQuery);

      if (queries.length > 0) {
        await copyToClipboard(queries.join('\n'));
      }
    },
    [generatedCategoryQueries, selectedTemplates]
  );

  // Open selected in a category (with popup detection)
  const openSelectedInCategory = useCallback(
    (categoryId: string) => {
      const categoryQueries = generatedCategoryQueries.get(categoryId) || [];
      const items = categoryQueries
        .filter((q) => selectedTemplates.has(q.templateId))
        .map((q) => ({ query: q.finalQuery, engine: q.engine }));

      openTabsWithPopupReminder(items);
    },
    [generatedCategoryQueries, selectedTemplates, openTabsWithPopupReminder]
  );

  // Copy selected in preset
  const copySelectedInPreset = useCallback(async () => {
    const queries = generatedPresetQueries
      .filter((q) => selectedTemplates.has(q.templateId))
      .map((q) => q.finalQuery);

    if (queries.length > 0) {
      await copyToClipboard(queries.join('\n'));
    }
  }, [generatedPresetQueries, selectedTemplates]);

  // Export queries to JSON
  const exportToJSON = useCallback(() => {
    const queries = filteredPresetQueries.map(q => ({
      query: q.finalQuery,
      description: q.description,
      engine: q.engine,
      engineName: SEARCH_ENGINES[q.engine].name,
      searchUrl: SEARCH_ENGINES[q.engine].buildSearchUrl(q.finalQuery),
    }));
    
    const exportData = {
      exportedAt: new Date().toISOString(),
      preset: selectedPreset ? {
        id: selectedPreset.id,
        name: selectedPreset.name,
        category: selectedPreset.category,
      } : null,
      totalQueries: queries.length,
      queries,
    };
    
    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `defuf-queries-${selectedPreset?.id || 'custom'}-${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, [filteredPresetQueries, selectedPreset]);

  // Export queries to CSV
  const exportToCSV = useCallback(() => {
    const headers = ['Query', 'Description', 'Engine', 'Search URL'];
    const rows = filteredPresetQueries.map(q => [
      `"${q.finalQuery.replace(/"/g, '""')}"`,
      `"${q.description.replace(/"/g, '""')}"`,
      q.engine,
      SEARCH_ENGINES[q.engine].buildSearchUrl(q.finalQuery),
    ]);
    
    const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `defuf-queries-${selectedPreset?.id || 'custom'}-${Date.now()}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, [filteredPresetQueries, selectedPreset]);

  // Open selected in preset (with popup reminder)
  const openSelectedInPreset = useCallback(() => {
    const items = generatedPresetQueries
      .filter((q) => selectedTemplates.has(q.templateId))
      .map((q) => ({ query: q.finalQuery, engine: q.engine }));

    openTabsWithPopupReminder(items);
  }, [generatedPresetQueries, selectedTemplates, openTabsWithPopupReminder]);

  // Handle popup modal actions - "Proceed" button opens the tabs
  const handlePopupProceed = useCallback(async () => {
    setShowPopupBlockedModal(false);
    // Open the pending URLs
    if (pendingUrls.length > 0) {
      await openTabsWithRateLimit(pendingUrls);
    }
  }, [pendingUrls, openTabsWithRateLimit]);

  // Handle "Don't show again" - saves preference and opens tabs
  const handleDontShowAgain = useCallback(() => {
    localStorage.setItem('defuf-popup-reminder-dismissed', 'true');
    setHasUserDismissedPopupReminder(true);
  }, []);

  const handlePopupCopyUrls = useCallback(async () => {
    if (pendingUrls.length > 0) {
      const urls = pendingUrls.map((item) => 
        SEARCH_ENGINES[item.engine].buildSearchUrl(item.query)
      );
      const success = await copyToClipboard(urls.join('\n'));
      if (success) {
        setShowPopupBlockedModal(false);
        setGlobalCopyFeedback(true);
        setTimeout(() => setGlobalCopyFeedback(false), 2000);
      }
    }
  }, [pendingUrls]);

  // Toggle favorite preset
  const toggleFavorite = useCallback((presetId: string) => {
    setFavoritePresets(prev => {
      const next = new Set(prev);
      if (next.has(presetId)) {
        next.delete(presetId);
      } else {
        next.add(presetId);
      }
      return next;
    });
  }, []);

  // Check if generate should be enabled
  const canGenerate = keyword.trim() || fullName.trim() || username.trim() || 
    email.trim() || company.trim() || phone.trim() || ipAddress.trim() || cveId.trim();

  // Preview query count before generation (estimated based on filled fields)
  const previewQueryCount = useMemo(() => {
    if (!canGenerate) return 0;
    
    let count = 0;
    
    // Count category queries (only if keyword is filled AND Google is selected)
    if (keyword.trim() && selectedEngines.includes('google')) {
      for (const category of activeCategories) {
        count += category.templates.length;
      }
    }
    
    // Count preset queries (if preset selected and fields filled)
    if (selectedPreset) {
      for (const query of selectedPreset.queries) {
        // Check if this query's engine is selected
        if (!selectedEngines.includes(query.engine)) continue;
        
        // Check if placeholders can be filled
        if (hasAllPlaceholdersFilled(query.template, keywordContext)) {
          count++;
        }
      }
    }
    
    return count;
  }, [canGenerate, keyword, activeCategories, selectedPreset, selectedEngines, keywordContext]);

  // Handle generate button click
  const handleGenerate = useCallback(() => {
    // Can generate if we have keyword OR any OSINT field filled
    const hasAnyInput = keyword.trim() || fullName.trim() || username.trim() || 
      email.trim() || company.trim() || phone.trim() || ipAddress.trim() || cveId.trim();
    if (hasAnyInput) {
      setIsGenerating(true);
      
      // Simulate slight delay for perceived performance on large query sets
      setTimeout(() => {
        setHasGenerated(true);
        setIsGenerating(false);
        
        // Add to history
        const historyEntry = {
          id: `history-${Date.now()}`,
          timestamp: Date.now(),
          presetId: selectedPresetId,
          presetName: selectedPreset?.name || null,
          keyword: keyword.trim(),
          queryCount: previewQueryCount,
          engines: [...selectedEngines],
        };
        setQueryHistory(prev => [historyEntry, ...prev.slice(0, 19)]);
      }, 150);
    }
  }, [keyword, fullName, username, email, company, phone, ipAddress, cveId, 
      selectedPresetId, selectedPreset, previewQueryCount, selectedEngines]);

  // Restore from history
  const restoreFromHistory = useCallback((entry: typeof queryHistory[0]) => {
    if (entry.presetId) {
      setSelectedPresetId(entry.presetId);
    }
    setKeyword(entry.keyword);
    setSelectedEngines(entry.engines);
    setShowHistory(false);
  }, []);

  // Check if any templates are selected (only count valid/visible ones)
  const totalSelectedCount = useMemo(() => {
    // Only count selections that exist in the current visible template list
    return allVisibleTemplateIds.filter(id => selectedTemplates.has(id)).length;
  }, [allVisibleTemplateIds, selectedTemplates]);

  // Check if all visible are selected
  const allVisibleSelected =
    allVisibleTemplateIds.length > 0 &&
    allVisibleTemplateIds.every((id) => selectedTemplates.has(id));

  const someVisibleSelected = allVisibleTemplateIds.some((id) => selectedTemplates.has(id));

  // Count valid preset queries
  const validPresetQueryCount = generatedPresetQueries.length;

  // Keyboard shortcuts effect
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't trigger shortcuts when typing in input fields
      const target = e.target as HTMLElement;
      if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA') {
        // Only allow Escape in input fields
        if (e.key !== 'Escape') return;
      }
      
      // Ctrl+Enter or Cmd+Enter to generate
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        if (canGenerate && !isGenerating) {
          handleGenerate();
        }
      }
      
      // Ctrl+Shift+K to copy selected (K for Kopy to avoid browser conflicts)
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 'K' || e.key === 'k')) {
        e.preventDefault();
        if (totalSelectedCount > 0) {
          copyAllSelected();
        }
      }
      
      // Ctrl+Shift+X to clear all fields
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 'X' || e.key === 'x')) {
        e.preventDefault();
        handleClearAll();
      }
      
      // Escape to clear search or close history
      if (e.key === 'Escape') {
        if (resultsSearchQuery) {
          setResultsSearchQuery('');
        } else if (showHistory) {
          setShowHistory(false);
        }
      }
      
      // Ctrl+H to toggle history
      if ((e.ctrlKey || e.metaKey) && e.key === 'h') {
        e.preventDefault();
        setShowHistory(prev => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [canGenerate, isGenerating, handleGenerate, totalSelectedCount, copyAllSelected, resultsSearchQuery, showHistory, handleClearAll]);

  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundColor: theme.bg,
        padding: '40px 20px',
        transition: 'background-color 0.3s ease',
      }}
    >
      {/* Theme Toggle */}
      <ThemeToggle isDark={isDarkMode} onToggle={toggleTheme} />

      {/* Popup Reminder Modal */}
      <PopupBlockedModal
        isOpen={showPopupBlockedModal}
        onClose={() => setShowPopupBlockedModal(false)}
        onProceed={handlePopupProceed}
        onCopyUrls={handlePopupCopyUrls}
        onDontShowAgain={handleDontShowAgain}
        urlCount={pendingUrls.length}
        isDark={isDarkMode}
      />

      <div
        style={{
          maxWidth: '1000px',
          margin: '0 auto',
        }}
      >
        {/* Header */}
        <header style={{ textAlign: 'center', marginBottom: '40px' }}>
          <h1
            style={{
              fontSize: '48px',
              fontWeight: 800,
              margin: 0,
              background: 'linear-gradient(135deg, #3b82f6, #8b5cf6, #ec4899)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            DFUF
          </h1>
          <p
            style={{
              fontSize: '16px',
              color: theme.textMuted,
              margin: '4px 0 0 0',
              fontStyle: 'italic',
              letterSpacing: '1px',
            }}
          >
            Dork Faster u Fools! <span style={{ opacity: 0.7, fontStyle: 'normal' }}>— curated by <a href="https://github.com/andreihansel" target="_blank" rel="noopener noreferrer" style={{ color: theme.accent, textDecoration: 'none', borderBottom: `1px dotted ${theme.accent}` }}>tameSec</a></span>
          </p>
          <p
            style={{
              fontSize: '18px',
              color: theme.textMuted,
              margin: '8px 0 0 0',
            }}
          >
            Multi-Engine OSINT Platform – Google, Shodan, GitHub, Censys, VirusTotal & More
          </p>
          <p
            style={{
              fontSize: '14px',
              color: theme.textFaint,
              margin: '8px 0 0 0',
            }}
          >
            Select presets, engines, enter targets, and generate powerful search queries for security research & OSINT.
          </p>
          
          {/* Keyboard Shortcuts Info */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: '12px',
              marginTop: '16px',
              padding: '10px 16px',
              backgroundColor: isDarkMode ? '#1e293b' : '#f1f5f9',
              borderRadius: '8px',
              border: `1px solid ${isDarkMode ? '#334155' : '#e2e8f0'}`,
            }}
          >
            <span style={{ fontSize: '11px', color: theme.textMuted, display: 'flex', alignItems: 'center', gap: '4px' }}>
              <kbd style={{ padding: '2px 6px', borderRadius: '4px', backgroundColor: isDarkMode ? '#334155' : '#e2e8f0', fontFamily: 'monospace', fontSize: '10px' }}>Ctrl+Enter</kbd>
              <span>Generate</span>
            </span>
            <span style={{ fontSize: '11px', color: theme.textMuted, display: 'flex', alignItems: 'center', gap: '4px' }}>
              <kbd style={{ padding: '2px 6px', borderRadius: '4px', backgroundColor: isDarkMode ? '#334155' : '#e2e8f0', fontFamily: 'monospace', fontSize: '10px' }}>Ctrl+Shift+K</kbd>
              <span>Copy Selected</span>
            </span>
            <span style={{ fontSize: '11px', color: theme.textMuted, display: 'flex', alignItems: 'center', gap: '4px' }}>
              <kbd style={{ padding: '2px 6px', borderRadius: '4px', backgroundColor: isDarkMode ? '#334155' : '#e2e8f0', fontFamily: 'monospace', fontSize: '10px' }}>Ctrl+Shift+X</kbd>
              <span>Clear All</span>
            </span>
            <span style={{ fontSize: '11px', color: theme.textMuted, display: 'flex', alignItems: 'center', gap: '4px' }}>
              <kbd style={{ padding: '2px 6px', borderRadius: '4px', backgroundColor: isDarkMode ? '#334155' : '#e2e8f0', fontFamily: 'monospace', fontSize: '10px' }}>Ctrl+H</kbd>
              <span>History</span>
            </span>
            <span style={{ fontSize: '11px', color: theme.textMuted, display: 'flex', alignItems: 'center', gap: '4px' }}>
              <kbd style={{ padding: '2px 6px', borderRadius: '4px', backgroundColor: isDarkMode ? '#334155' : '#e2e8f0', fontFamily: 'monospace', fontSize: '10px' }}>Esc</kbd>
              <span>Close/Clear</span>
            </span>
          </div>
        </header>

        {/* Attack Surface Presets */}
        <PresetSelector
          presets={ATTACK_SURFACE_PRESETS}
          selectedPresetId={selectedPresetId}
          onSelectPreset={handleSelectPreset}
          isDark={isDarkMode}
          favoritePresets={favoritePresets}
          onToggleFavorite={toggleFavorite}
        />

        {/* Selected Preset Banner */}
        {selectedPreset && (
          <div
            style={{
              backgroundColor: theme.presetBg,
              borderRadius: '10px',
              padding: '14px 20px',
              marginBottom: '24px',
              border: `2px solid ${theme.presetBorder}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '12px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ fontSize: '20px' }}>{selectedPreset.icon}</span>
              <div>
                <div style={{ fontWeight: 600, color: theme.presetText, fontSize: '15px' }}>
                  Using preset: {selectedPreset.name}
                </div>
                <div style={{ fontSize: '12px', color: theme.accentPurple }}>
                  {selectedPreset.queries.length} queries • {selectedPreset.description}
                </div>
              </div>
            </div>
            <button
              onClick={() => setSelectedPresetId(null)}
              style={{
                padding: '6px 14px',
                fontSize: '13px',
                borderRadius: '6px',
                border: `1px solid ${theme.presetBorder}`,
                backgroundColor: theme.cardBg,
                color: theme.presetText,
                cursor: 'pointer',
              }}
            >
              Clear preset
            </button>
          </div>
        )}

        {/* Input Section */}
        <div
          style={{
            backgroundColor: theme.cardBg,
            borderRadius: '12px',
            padding: '24px',
            marginBottom: '24px',
            border: `1px solid ${theme.cardBorder}`,
            boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
          }}
        >
          {/* Header with Clear All button */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <label
              htmlFor="keyword-input"
              style={{
                fontWeight: 500,
                color: theme.text,
              }}
            >
              Target Keyword or Domain
            </label>
            {hasAnythingToClear && (
              <button
                onClick={handleClearAll}
                style={{
                  padding: '6px 14px',
                  fontSize: '12px',
                  borderRadius: '6px',
                  border: `1px solid ${isDarkMode ? '#ef4444' : '#fca5a5'}`,
                  backgroundColor: isDarkMode ? '#450a0a' : '#fef2f2',
                  color: isDarkMode ? '#fca5a5' : '#dc2626',
                  cursor: 'pointer',
                  fontWeight: 500,
                }}
              >
                🗑️ Clear All
              </button>
            )}
          </div>

          {/* Keyword input */}
          <div style={{ marginBottom: '16px' }}>
            <div style={{ position: 'relative' }}>
              <input
                id="keyword-input"
                type="text"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                placeholder='Enter a domain or keyword, e.g. example.com or "invoice payment"'
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  fontSize: '16px',
                  borderRadius: '8px',
                  border: `1px solid ${theme.inputBorder}`,
                  backgroundColor: theme.inputBg,
                  color: theme.text,
                  outline: 'none',
                  boxSizing: 'border-box',
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && canGenerate) {
                    handleGenerate();
                  }
                }}
              />
              {/* Mode detection badge */}
              {detectedInputType && keyword.trim() && (
                <span
                  style={{
                    position: 'absolute',
                    right: '12px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    padding: '2px 8px',
                    borderRadius: '4px',
                    fontSize: '11px',
                    fontWeight: 500,
                    backgroundColor: detectedInputType.type === 'domain' 
                      ? (isDarkMode ? '#164e63' : '#ecfeff')
                      : (isDarkMode ? '#4c1d95' : '#f5f3ff'),
                    color: detectedInputType.type === 'domain'
                      ? (isDarkMode ? '#67e8f9' : '#0891b2')
                      : (isDarkMode ? '#c4b5fd' : '#7c3aed'),
                    border: `1px solid ${detectedInputType.type === 'domain' 
                      ? (isDarkMode ? '#22d3ee' : '#06b6d4')
                      : (isDarkMode ? '#8b5cf6' : '#a78bfa')}`,
                  }}
                >
                  {detectedInputType.type === 'domain' ? '🌐 Domain' : '🔤 Keyword'}
                </span>
              )}
            </div>

            {/* Mode suggestion hint */}
            {showModeSuggestion && detectedInputType && (
              <div
                style={{
                  marginTop: '8px',
                  padding: '8px 12px',
                  borderRadius: '6px',
                  backgroundColor: isDarkMode ? '#1e3a5f' : '#eff6ff',
                  border: `1px solid ${isDarkMode ? '#3b82f6' : '#93c5fd'}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '12px',
                }}
              >
                <span style={{ fontSize: '13px', color: isDarkMode ? '#93c5fd' : '#1d4ed8' }}>
                  💡 {detectedInputType.reason}. Switch to <strong>{detectedInputType.type}</strong> mode for better results?
                </span>
                <button
                  onClick={() => setMode(detectedInputType.type)}
                  style={{
                    padding: '4px 12px',
                    borderRadius: '4px',
                    border: 'none',
                    backgroundColor: theme.accent,
                    color: 'white',
                    fontSize: '12px',
                    fontWeight: 500,
                    cursor: 'pointer',
                    whiteSpace: 'nowrap',
                  }}
                >
                  Switch to {detectedInputType.type}
                </button>
              </div>
            )}
          </div>

          {/* OSINT Fields Toggle */}
          <div style={{ marginBottom: '16px' }}>
            <label
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                fontSize: '14px',
                color: theme.textMuted,
                cursor: 'pointer',
              }}
            >
              <input
                type="checkbox"
                checked={showOSINTFields}
                onChange={(e) => setShowOSINTFields(e.target.checked)}
                style={{ accentColor: theme.accentPurple }}
              />
              Show OSINT fields (for people/social media searches)
            </label>
          </div>

          {/* OSINT Fields */}
          {shouldShowOSINTFields && (
            <div style={{ marginBottom: '16px' }}>
              <OSINTFields
                fullName={fullName}
                username={username}
                email={email}
                company={company}
                phone={phone}
                location={location}
                jobTitle={jobTitle}
                ipAddress={ipAddress}
                technology={technology}
                productName={productName}
                cveId={cveId}
                port={port}
                onFullNameChange={setFullName}
                onUsernameChange={setUsername}
                onEmailChange={setEmail}
                onCompanyChange={setCompany}
                onPhoneChange={setPhone}
                onLocationChange={setLocation}
                onJobTitleChange={setJobTitle}
                onIpAddressChange={setIpAddress}
                onTechnologyChange={setTechnology}
                onProductNameChange={setProductName}
                onCveIdChange={setCveId}
                onPortChange={setPort}
                highlightedFields={highlightedOSINTFields}
                isDark={isDarkMode}
              />
            </div>
          )}

          {/* Mode toggle and Generate button */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '16px',
            }}
          >
            <ModeToggle mode={mode} onChange={setMode} isDark={isDarkMode} />

            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              {/* History Toggle Button */}
              <button
                onClick={() => setShowHistory(!showHistory)}
                style={{
                  padding: '12px 16px',
                  fontSize: '14px',
                  fontWeight: 500,
                  borderRadius: '8px',
                  border: `1px solid ${showHistory ? theme.accent : theme.cardBorder}`,
                  background: showHistory ? `${theme.accent}20` : theme.cardBg,
                  color: showHistory ? theme.accent : theme.textSecondary,
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                }}
                title="View query history"
              >
                📜 History {queryHistory.length > 0 && `(${queryHistory.length})`}
              </button>

              {/* Generate Button */}
              <button
                onClick={handleGenerate}
                disabled={!canGenerate || isGenerating}
                style={{
                  padding: '12px 32px',
                  fontSize: '16px',
                  fontWeight: 600,
                  borderRadius: '8px',
                  border: 'none',
                  background: canGenerate && !isGenerating
                    ? 'linear-gradient(135deg, #3b82f6, #8b5cf6)'
                    : isDarkMode ? '#334155' : '#d1d5db',
                  color: 'white',
                  cursor: canGenerate && !isGenerating ? 'pointer' : 'not-allowed',
                  transition: 'all 0.2s ease',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                }}
              >
                {isGenerating ? (
                  <>
                    <span style={{ animation: 'spin 1s linear infinite' }}>⏳</span>
                    Generating...
                  </>
                ) : (
                  <>🚀 Generate {previewQueryCount > 0 ? `${previewQueryCount} Queries` : 'Queries'}</>
                )}
              </button>
            </div>
          </div>

          {/* History Panel */}
          {showHistory && queryHistory.length > 0 && (
            <div
              style={{
                marginTop: '16px',
                padding: '16px',
                borderRadius: '8px',
                background: theme.cardBg,
                border: `1px solid ${theme.cardBorder}`,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
                <span style={{ fontSize: '14px', fontWeight: 600, color: theme.textPrimary }}>
                  📜 Recent Queries
                </span>
                <button
                  onClick={() => {
                    if (confirm('Clear all history?')) {
                      setQueryHistory([]);
                      localStorage.removeItem('defuf-history');
                    }
                  }}
                  style={{
                    padding: '4px 8px',
                    fontSize: '11px',
                    borderRadius: '4px',
                    border: `1px solid ${theme.cardBorder}`,
                    background: 'transparent',
                    color: theme.textMuted,
                    cursor: 'pointer',
                  }}
                >
                  Clear All
                </button>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '200px', overflowY: 'auto' }}>
                {queryHistory.slice(0, 10).map((item) => (
                  <div
                    key={item.id}
                    onClick={() => restoreFromHistory(item)}
                    style={{
                      padding: '10px 12px',
                      borderRadius: '6px',
                      background: theme.inputBg,
                      border: `1px solid ${theme.cardBorder}`,
                      cursor: 'pointer',
                      transition: 'all 0.15s ease',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = theme.accent;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = theme.cardBorder;
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }}>
                      <span style={{ fontSize: '12px', fontWeight: 600, color: theme.textPrimary }}>
                        {item.presetName || 'Custom Query'}
                      </span>
                      <span style={{ fontSize: '10px', color: theme.textMuted }}>
                        {new Date(item.timestamp).toLocaleString()}
                      </span>
                    </div>
                    <div style={{ fontSize: '11px', color: theme.textSecondary }}>
                      <span style={{ marginRight: '8px' }}>🔍 {item.keyword || 'No keyword'}</span>
                      <span style={{ marginRight: '8px' }}>📊 {item.queryCount} queries</span>
                      <span>🔧 {item.engines.length} engine{item.engines.length !== 1 ? 's' : ''}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Search Engine Filter */}
        <div style={{ marginBottom: '24px' }}>
          <EngineFilter
            selectedEngines={selectedEngines}
            onToggleEngine={toggleEngine}
            isDark={isDarkMode}
          />
        </div>

        {/* Category Filters */}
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
          <div style={{ marginBottom: '12px' }}>
            <span
              style={{
                fontWeight: 500,
                color: theme.text,
                fontSize: '14px',
              }}
            >
              📂 Filter categories{' '}
              <span style={{ color: theme.textFaint, fontWeight: 400 }}>
                (select none for all)
              </span>
            </span>
          </div>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '8px',
            }}
          >
            {DORK_CATEGORIES.map((category) => (
              <button
                key={category.id}
                onClick={() => toggleCategory(category.id)}
                style={{
                  padding: '8px 16px',
                  fontSize: '13px',
                  fontWeight: 500,
                  borderRadius: '20px',
                  border: selectedCategories.has(category.id)
                    ? `2px solid ${theme.categoryPillActiveBorder}`
                    : `2px solid ${theme.categoryPillBorder}`,
                  backgroundColor: selectedCategories.has(category.id)
                    ? theme.categoryPillActiveBg
                    : theme.categoryPillBg,
                  color: selectedCategories.has(category.id) 
                    ? theme.categoryPillActiveText 
                    : theme.textMuted,
                  cursor: 'pointer',
                  transition: 'all 0.15s ease',
                }}
                title={category.description}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>

        {/* Global Actions - only show when results exist */}
        {hasGenerated && canGenerate && (
          <div
            style={{
              backgroundColor: theme.globalBarBg,
              borderRadius: '12px',
              padding: '16px 24px',
              marginBottom: '24px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '12px',
              border: isDarkMode ? `1px solid ${theme.cardBorder}` : 'none',
            }}
          >
            {/* Select all checkbox */}
            <label
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                color: 'white',
                fontSize: '14px',
                cursor: 'pointer',
              }}
            >
              <input
                type="checkbox"
                checked={allVisibleSelected}
                ref={(el) => {
                  if (el) el.indeterminate = someVisibleSelected && !allVisibleSelected;
                }}
                onChange={(e) => toggleAllVisible(e.target.checked)}
                style={{
                  width: '18px',
                  height: '18px',
                  accentColor: theme.accent,
                }}
              />
              Select all visible dorks
            </label>

            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <button
                onClick={copyAllSelected}
                disabled={totalSelectedCount === 0}
                style={{
                  padding: '8px 16px',
                  borderRadius: '6px',
                  border: 'none',
                  backgroundColor: totalSelectedCount > 0 ? '#f3f4f6' : '#4b5563',
                  color: totalSelectedCount > 0 ? '#1f2937' : '#9ca3af',
                  cursor: totalSelectedCount > 0 ? 'pointer' : 'not-allowed',
                  fontSize: '13px',
                  fontWeight: 500,
                }}
              >
                {globalCopyFeedback
                  ? '✓ Copied!'
                  : `Copy all selected ${totalSelectedCount > 0 ? `(${totalSelectedCount})` : ''}`}
              </button>

              <button
                onClick={openAllSelected}
                disabled={totalSelectedCount === 0 || isOpeningTabs}
                style={{
                  padding: '8px 16px',
                  borderRadius: '6px',
                  border: 'none',
                  backgroundColor: totalSelectedCount > 0 && !isOpeningTabs ? '#10b981' : '#4b5563',
                  color: 'white',
                  cursor: totalSelectedCount > 0 && !isOpeningTabs ? 'pointer' : 'not-allowed',
                  fontSize: '13px',
                  fontWeight: 500,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                }}
              >
                {isOpeningTabs ? (
                  <>
                    <span style={{ animation: 'spin 1s linear infinite' }}>⏳</span>
                    Opening {tabOpenProgress.current}/{tabOpenProgress.total}...
                  </>
                ) : (
                  'Open all selected in tabs'
                )}
              </button>
            </div>
          </div>
        )}

        {/* Generated Dorks */}
        {hasGenerated && canGenerate ? (
          <div>
            {/* Preset Results Section */}
            {selectedPreset && validPresetQueryCount > 0 && (
              <div
                style={{
                  backgroundColor: theme.cardBg,
                  borderRadius: '12px',
                  border: `2px solid ${theme.presetBorder}`,
                  padding: '20px',
                  marginBottom: '20px',
                  boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
                }}
              >
                {/* Preset Header */}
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
                  <div>
                    <h3
                      style={{
                        margin: 0,
                        fontSize: '18px',
                        fontWeight: 600,
                        color: theme.presetText,
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                      }}
                    >
                      {selectedPreset.icon} Attack Surface Preset: {selectedPreset.name}
                    </h3>
                    <p
                      style={{
                        margin: '4px 0 0 0',
                        fontSize: '14px',
                        color: theme.accentPurple,
                      }}
                    >
                      {selectedPreset.description}
                    </p>
                  </div>

                  {/* Preset Toolbar */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      flexWrap: 'wrap',
                    }}
                  >
                    {/* View Mode Toggle */}
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px',
                        backgroundColor: theme.codeBg,
                        borderRadius: '6px',
                        padding: '2px',
                      }}
                    >
                      <button
                        onClick={() => setResultsViewMode('flat')}
                        style={{
                          padding: '4px 10px',
                          borderRadius: '4px',
                          border: 'none',
                          backgroundColor: resultsViewMode === 'flat' ? theme.accentPurple : 'transparent',
                          color: resultsViewMode === 'flat' ? 'white' : theme.textMuted,
                          cursor: 'pointer',
                          fontSize: '12px',
                          fontWeight: 500,
                        }}
                        title="Show all queries in a flat list"
                      >
                        📋 Flat
                      </button>
                      <button
                        onClick={() => setResultsViewMode('grouped')}
                        style={{
                          padding: '4px 10px',
                          borderRadius: '4px',
                          border: 'none',
                          backgroundColor: resultsViewMode === 'grouped' ? theme.accentPurple : 'transparent',
                          color: resultsViewMode === 'grouped' ? 'white' : theme.textMuted,
                          cursor: 'pointer',
                          fontSize: '12px',
                          fontWeight: 500,
                        }}
                        title="Group queries by search engine"
                      >
                        📂 Grouped
                      </button>
                    </div>

                    <div style={{ width: '1px', height: '24px', backgroundColor: theme.cardBorder }} />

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
                        checked={
                          generatedPresetQueries.length > 0 &&
                          generatedPresetQueries.every((q) => selectedTemplates.has(q.templateId))
                        }
                        onChange={(e) => toggleAllInPreset(selectedPreset, e.target.checked)}
                        style={{
                          width: '16px',
                          height: '16px',
                          accentColor: theme.accentPurple,
                        }}
                      />
                      Select all
                    </label>

                    <button
                      onClick={copySelectedInPreset}
                      disabled={!generatedPresetQueries.some((q) => selectedTemplates.has(q.templateId))}
                      style={{
                        padding: '6px 12px',
                        borderRadius: '6px',
                        border: `1px solid ${theme.cardBorder}`,
                        backgroundColor: theme.cardBg,
                        color: theme.text,
                        cursor: 'pointer',
                        fontSize: '13px',
                        fontWeight: 500,
                      }}
                    >
                      Copy selected
                    </button>

                    {/* Export Buttons */}
                    <div style={{ display: 'flex', gap: '4px' }}>
                      <button
                        onClick={exportToJSON}
                        disabled={filteredPresetQueries.length === 0}
                        style={{
                          padding: '6px 10px',
                          borderRadius: '6px 0 0 6px',
                          border: `1px solid ${theme.cardBorder}`,
                          backgroundColor: isDarkMode ? '#1e3a5f' : '#eff6ff',
                          color: isDarkMode ? '#93c5fd' : '#1d4ed8',
                          cursor: filteredPresetQueries.length > 0 ? 'pointer' : 'not-allowed',
                          fontSize: '12px',
                          fontWeight: 500,
                        }}
                        title="Export queries as JSON"
                      >
                        📄 JSON
                      </button>
                      <button
                        onClick={exportToCSV}
                        disabled={filteredPresetQueries.length === 0}
                        style={{
                          padding: '6px 10px',
                          borderRadius: '0 6px 6px 0',
                          border: `1px solid ${theme.cardBorder}`,
                          borderLeft: 'none',
                          backgroundColor: isDarkMode ? '#14532d' : '#f0fdf4',
                          color: isDarkMode ? '#86efac' : '#166534',
                          cursor: filteredPresetQueries.length > 0 ? 'pointer' : 'not-allowed',
                          fontSize: '12px',
                          fontWeight: 500,
                        }}
                        title="Export queries as CSV"
                      >
                        📊 CSV
                      </button>
                    </div>

                    <button
                      onClick={openSelectedInPreset}
                      disabled={!generatedPresetQueries.some((q) => selectedTemplates.has(q.templateId))}
                      style={{
                        padding: '6px 12px',
                        borderRadius: '6px',
                        border: 'none',
                        backgroundColor: theme.accentPurple,
                        color: 'white',
                        cursor: 'pointer',
                        fontSize: '13px',
                        fontWeight: 500,
                      }}
                    >
                      Open selected in tabs
                    </button>
                  </div>
                </div>

                {/* Search and Quick Select Row */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '16px',
                    marginBottom: '16px',
                    flexWrap: 'wrap',
                  }}
                >
                  {/* Search within results */}
                  <div style={{ flex: '1 1 250px', minWidth: '200px' }}>
                    <div style={{ position: 'relative' }}>
                      <input
                        type="text"
                        value={resultsSearchQuery}
                        onChange={(e) => setResultsSearchQuery(e.target.value)}
                        placeholder="🔍 Search within results..."
                        style={{
                          width: '100%',
                          padding: '8px 12px',
                          paddingRight: resultsSearchQuery ? '32px' : '12px',
                          fontSize: '13px',
                          borderRadius: '6px',
                          border: `1px solid ${theme.inputBorder}`,
                          backgroundColor: theme.inputBg,
                          color: theme.text,
                          outline: 'none',
                          boxSizing: 'border-box',
                        }}
                      />
                      {resultsSearchQuery && (
                        <button
                          onClick={() => setResultsSearchQuery('')}
                          style={{
                            position: 'absolute',
                            right: '8px',
                            top: '50%',
                            transform: 'translateY(-50%)',
                            background: 'none',
                            border: 'none',
                            cursor: 'pointer',
                            color: theme.textMuted,
                            fontSize: '14px',
                            padding: '2px',
                          }}
                          title="Clear search"
                        >
                          ✕
                        </button>
                      )}
                    </div>
                    {resultsSearchQuery && (
                      <div style={{ fontSize: '11px', color: theme.textMuted, marginTop: '4px' }}>
                        Showing {filteredPresetQueries.length} of {generatedPresetQueries.length} queries
                      </div>
                    )}
                  </div>

                  {/* Quick Select Buttons */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                    <span style={{ fontSize: '12px', color: theme.textMuted }}>Quick select:</span>
                    {Array.from(filteredGroupedByEngine.keys()).map((engineId) => {
                      const engine = SEARCH_ENGINES[engineId];
                      const queries = filteredGroupedByEngine.get(engineId) || [];
                      const selectedCount = queries.filter(q => selectedTemplates.has(q.templateId)).length;
                      const allSelected = selectedCount === queries.length;
                      
                      return (
                        <button
                          key={engineId}
                          onClick={() => selectAllByEngine(engineId, !allSelected)}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '4px',
                            padding: '4px 10px',
                            borderRadius: '4px',
                            border: `1px solid ${engine.color}`,
                            backgroundColor: allSelected 
                              ? engine.color 
                              : (isDarkMode ? engine.darkBgColor : engine.bgColor),
                            color: allSelected ? 'white' : engine.color,
                            cursor: 'pointer',
                            fontSize: '11px',
                            fontWeight: 500,
                            transition: 'all 0.15s ease',
                          }}
                          title={allSelected ? `Deselect all ${engine.name} queries` : `Select all ${engine.name} queries`}
                        >
                          <span>{engine.icon}</span>
                          <span>{queries.length}</span>
                          {selectedCount > 0 && !allSelected && (
                            <span style={{ opacity: 0.7 }}>({selectedCount})</span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Preset Dork Rows - Conditional Flat/Grouped View */}
                {resultsViewMode === 'flat' ? (
                  // Flat View - All queries in a single list
                  <>
                    {filteredPresetQueries.map((q) => {
                      const engine = SEARCH_ENGINES[q.engine];
                      return (
                        <div
                          key={q.templateId}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '12px',
                            padding: '10px 12px',
                            backgroundColor: selectedTemplates.has(q.templateId) ? theme.presetBg : theme.rowBg,
                            borderRadius: '6px',
                            border: selectedTemplates.has(q.templateId)
                              ? `1px solid ${theme.presetBorder}`
                              : `1px solid ${theme.rowBorder}`,
                            marginBottom: '8px',
                          }}
                        >
                          <input
                            type="checkbox"
                            checked={selectedTemplates.has(q.templateId)}
                            onChange={(e) => toggleTemplate(q.templateId, e.target.checked)}
                            style={{
                              width: '18px',
                              height: '18px',
                              cursor: 'pointer',
                              accentColor: theme.accentPurple,
                            }}
                          />
                          <span
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '4px',
                              padding: '2px 8px',
                              borderRadius: '4px',
                              backgroundColor: isDarkMode ? engine.darkBgColor : engine.bgColor,
                              border: `1px solid ${engine.color}`,
                              fontSize: '11px',
                              fontWeight: 600,
                              color: engine.color,
                              flexShrink: 0,
                            }}
                            title={engine.description}
                          >
                            <span>{engine.icon}</span>
                            <span>{engine.name}</span>
                          </span>
                          <div style={{ flex: 1, minWidth: 0 }}>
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
                                color: theme.text,
                              }}
                              title={q.finalQuery}
                            >
                              {q.finalQuery}
                            </code>
                            <div style={{ fontSize: '11px', color: theme.textMuted, marginTop: '4px' }}>
                              {q.description}
                            </div>
                          </div>
                          <button
                            onClick={() => copyToClipboard(q.finalQuery)}
                            style={{
                              padding: '6px 12px',
                              borderRadius: '4px',
                              border: `1px solid ${theme.cardBorder}`,
                              backgroundColor: theme.cardBg,
                              color: theme.text,
                              cursor: 'pointer',
                              fontSize: '13px',
                              fontWeight: 500,
                              flexShrink: 0,
                            }}
                          >
                            Copy
                          </button>
                          <button
                            onClick={() => openSingleQuery(q.finalQuery, q.engine)}
                            style={{
                              padding: '6px 12px',
                              borderRadius: '4px',
                              border: 'none',
                              backgroundColor: engine.color,
                              color: 'white',
                              cursor: 'pointer',
                              fontSize: '13px',
                              fontWeight: 500,
                              flexShrink: 0,
                            }}
                          >
                            Search
                          </button>
                        </div>
                      );
                    })}
                  </>
                ) : (
                  // Grouped View - Queries grouped by engine
                  <>
                    {Array.from(filteredGroupedByEngine.entries()).map(([engineId, queries]) => {
                      const engine = SEARCH_ENGINES[engineId];
                      const isExpanded = expandedEngineGroups.has(engineId);
                      const selectedCount = queries.filter(q => selectedTemplates.has(q.templateId)).length;
                      
                      return (
                        <div
                          key={engineId}
                          style={{
                            marginBottom: '12px',
                            border: `1px solid ${engine.color}30`,
                            borderRadius: '8px',
                            overflow: 'hidden',
                          }}
                        >
                          {/* Engine Group Header */}
                          <button
                            onClick={() => {
                              setExpandedEngineGroups(prev => {
                                const next = new Set(prev);
                                if (next.has(engineId)) {
                                  next.delete(engineId);
                                } else {
                                  next.add(engineId);
                                }
                                return next;
                              });
                            }}
                            style={{
                              width: '100%',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                              padding: '12px 16px',
                              backgroundColor: isDarkMode ? engine.darkBgColor : engine.bgColor,
                              border: 'none',
                              cursor: 'pointer',
                              textAlign: 'left',
                            }}
                          >
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                              <span style={{ fontSize: '20px' }}>{engine.icon}</span>
                              <span style={{ fontWeight: 600, color: engine.color, fontSize: '15px' }}>
                                {engine.name}
                              </span>
                              <span
                                style={{
                                  backgroundColor: engine.color,
                                  color: 'white',
                                  padding: '2px 8px',
                                  borderRadius: '10px',
                                  fontSize: '12px',
                                  fontWeight: 600,
                                }}
                              >
                                {queries.length} queries
                              </span>
                              {selectedCount > 0 && (
                                <span
                                  style={{
                                    backgroundColor: theme.accentPurple,
                                    color: 'white',
                                    padding: '2px 8px',
                                    borderRadius: '10px',
                                    fontSize: '12px',
                                    fontWeight: 600,
                                  }}
                                >
                                  {selectedCount} selected
                                </span>
                              )}
                            </div>
                            <span style={{ color: theme.textMuted, fontSize: '16px' }}>
                              {isExpanded ? '▼' : '▶'}
                            </span>
                          </button>

                          {/* Engine Group Content */}
                          {isExpanded && (
                            <div style={{ padding: '8px' }}>
                              {queries.map((q) => (
                                <div
                                  key={q.templateId}
                                  style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '12px',
                                    padding: '8px 10px',
                                    backgroundColor: selectedTemplates.has(q.templateId) ? theme.presetBg : theme.rowBg,
                                    borderRadius: '6px',
                                    border: selectedTemplates.has(q.templateId)
                                      ? `1px solid ${theme.presetBorder}`
                                      : `1px solid ${theme.rowBorder}`,
                                    marginBottom: '6px',
                                  }}
                                >
                                  <input
                                    type="checkbox"
                                    checked={selectedTemplates.has(q.templateId)}
                                    onChange={(e) => toggleTemplate(q.templateId, e.target.checked)}
                                    style={{
                                      width: '16px',
                                      height: '16px',
                                      cursor: 'pointer',
                                      accentColor: engine.color,
                                    }}
                                  />
                                  <div style={{ flex: 1, minWidth: 0 }}>
                                    <code
                                      style={{
                                        display: 'block',
                                        fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
                                        fontSize: '12px',
                                        backgroundColor: theme.codeBg,
                                        padding: '5px 8px',
                                        borderRadius: '4px',
                                        overflow: 'hidden',
                                        textOverflow: 'ellipsis',
                                        whiteSpace: 'nowrap',
                                        color: theme.text,
                                      }}
                                      title={q.finalQuery}
                                    >
                                      {q.finalQuery}
                                    </code>
                                    <div style={{ fontSize: '11px', color: theme.textMuted, marginTop: '3px' }}>
                                      {q.description}
                                    </div>
                                  </div>
                                  <button
                                    onClick={() => copyToClipboard(q.finalQuery)}
                                    style={{
                                      padding: '4px 10px',
                                      borderRadius: '4px',
                                      border: `1px solid ${theme.cardBorder}`,
                                      backgroundColor: theme.cardBg,
                                      color: theme.text,
                                      cursor: 'pointer',
                                      fontSize: '12px',
                                      fontWeight: 500,
                                      flexShrink: 0,
                                    }}
                                  >
                                    Copy
                                  </button>
                                  <button
                                    onClick={() => openSingleQuery(q.finalQuery, q.engine)}
                                    style={{
                                      padding: '4px 10px',
                                      borderRadius: '4px',
                                      border: 'none',
                                      backgroundColor: engine.color,
                                      color: 'white',
                                      cursor: 'pointer',
                                      fontSize: '12px',
                                      fontWeight: 500,
                                      flexShrink: 0,
                                    }}
                                  >
                                    Search
                                  </button>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </>
                )}
              </div>
            )}

            {/* Category Results - only show if Google is selected */}
            {keyword.trim() && selectedEngines.includes('google') && activeCategories.map((category) => {
              const queries = generatedCategoryQueries.get(category.id) || [];
              const queriesWithChecked = queries.map((q) => ({
                ...q,
                checked: selectedTemplates.has(q.templateId),
              }));

              return (
                <DorkCategorySection
                  key={category.id}
                  category={category}
                  queries={queriesWithChecked}
                  onToggleTemplate={toggleTemplate}
                  onToggleAll={(checked) => toggleAllInCategory(category, checked)}
                  onCopySelected={() => copySelectedInCategory(category.id)}
                  onOpenSelected={() => openSelectedInCategory(category.id)}
                  onCopySingle={copyToClipboard}
                  onSearchSingle={(query) => openSingleQuery(query, 'google')}
                  isDark={isDarkMode}
                />
              );
            })}
          </div>
        ) : (
          <div
            style={{
              textAlign: 'center',
              padding: '60px 20px',
              color: theme.textFaint,
            }}
          >
            <div style={{ fontSize: '48px', marginBottom: '16px' }}>🔍</div>
            <p style={{ fontSize: '16px', margin: 0 }}>
              Enter a keyword, select a preset, and click &quot;Generate dorks&quot; to see results.
            </p>
            <p style={{ fontSize: '14px', margin: '12px 0 0 0', color: theme.textFaint }}>
              💡 Tip: Select &quot;Social Media Presence Pack&quot; and fill in OSINT fields for people searches.
            </p>
          </div>
        )}

        {/* Ethical Disclaimer */}
        <footer
          style={{
            marginTop: '40px',
            padding: '20px 24px',
            backgroundColor: theme.warningBg,
            borderRadius: '12px',
            border: `1px solid ${theme.warningBorder}`,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: '12px',
            }}
          >
            <span style={{ fontSize: '24px' }}>⚠️</span>
            <div>
              <h4
                style={{
                  margin: '0 0 8px 0',
                  fontSize: '14px',
                  fontWeight: 600,
                  color: theme.warningTitle,
                }}
              >
                Ethical Use Disclaimer
              </h4>
              <p
                style={{
                  margin: 0,
                  fontSize: '13px',
                  color: theme.warningText,
                  lineHeight: 1.6,
                }}
              >
                <strong>DFUF</strong> is intended for educational, research, OSINT, and
                authorized security testing only. Only use these queries on systems you have
                explicit permission to test. Unauthorized access to computer systems is
                illegal. Respect privacy laws and platform terms of service.
                The developers are not responsible for misuse of this tool.
              </p>
            </div>
          </div>
        </footer>

        {/* Footer credit */}
        <div
          style={{
            textAlign: 'center',
            marginTop: '24px',
            color: theme.textFaint,
            fontSize: '12px',
          }}
        >
          DFUF – Enhanced Dork Generator • Built with Next.js
        </div>
      </div>
    </div>
  );
}
