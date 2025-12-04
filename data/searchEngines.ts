/**
 * Search Engine definitions for DFUF Multi-Engine OSINT Platform
 */

export type SearchEngineId = 'google' | 'shodan' | 'github' | 'censys' | 'virustotal' | 'wayback';

export interface SearchEngine {
  id: SearchEngineId;
  name: string;
  icon: string;
  color: string;
  bgColor: string;
  darkBgColor: string;
  searchUrl: string;
  buildSearchUrl: (query: string) => string;
  description: string;
}

export const SEARCH_ENGINES: Record<SearchEngineId, SearchEngine> = {
  google: {
    id: 'google',
    name: 'Google',
    icon: '🔍',
    color: '#4285f4',
    bgColor: '#e8f0fe',
    darkBgColor: '#1a3a5c',
    searchUrl: 'https://www.google.com/search?q=',
    buildSearchUrl: (query: string) => 
      `https://www.google.com/search?q=${encodeURIComponent(query)}`,
    description: 'Web search, documents, cached pages',
  },
  shodan: {
    id: 'shodan',
    name: 'Shodan',
    icon: '🔌',
    color: '#d32f2f',
    bgColor: '#ffebee',
    darkBgColor: '#4a1a1a',
    searchUrl: 'https://www.shodan.io/search?query=',
    buildSearchUrl: (query: string) => 
      `https://www.shodan.io/search?query=${encodeURIComponent(query)}`,
    description: 'Internet-connected devices, IoT, servers',
  },
  github: {
    id: 'github',
    name: 'GitHub',
    icon: '🐙',
    color: '#6e5494',
    bgColor: '#f5f0ff',
    darkBgColor: '#2d1f3d',
    searchUrl: 'https://github.com/search?type=code&q=',
    buildSearchUrl: (query: string) => 
      `https://github.com/search?type=code&q=${encodeURIComponent(query)}`,
    description: 'Code secrets, API keys, credentials',
  },
  censys: {
    id: 'censys',
    name: 'Censys',
    icon: '🛡️',
    color: '#00bcd4',
    bgColor: '#e0f7fa',
    darkBgColor: '#1a3a3f',
    searchUrl: 'https://search.censys.io/search?resource=hosts&q=',
    buildSearchUrl: (query: string) => 
      `https://search.censys.io/search?resource=hosts&q=${encodeURIComponent(query)}`,
    description: 'Certificates, hosts, infrastructure',
  },
  virustotal: {
    id: 'virustotal',
    name: 'VirusTotal',
    icon: '🦠',
    color: '#394eff',
    bgColor: '#e8eaff',
    darkBgColor: '#1a1f4a',
    searchUrl: 'https://www.virustotal.com/gui/search/',
    buildSearchUrl: (query: string) => 
      `https://www.virustotal.com/gui/search/${encodeURIComponent(query)}`,
    description: 'Malware, IP/domain reputation',
  },
  wayback: {
    id: 'wayback',
    name: 'Wayback Machine',
    icon: '⏪',
    color: '#2e7d32',
    bgColor: '#e8f5e9',
    darkBgColor: '#1a3a1f',
    searchUrl: 'https://web.archive.org/web/*/',
    buildSearchUrl: (query: string) => 
      `https://web.archive.org/web/*/${query}`,
    description: 'Historical snapshots, archived pages',
  },
};

export const ENGINE_LIST = Object.values(SEARCH_ENGINES);

export function getEngineById(id: SearchEngineId): SearchEngine {
  return SEARCH_ENGINES[id];
}
