/**
 * Additional Search Engine Templates for DFUF Multi-Engine OSINT Platform
 * Censys, VirusTotal, and Wayback Machine templates
 */

import type { SearchEngineId } from './searchEngines';

// ============================================
// CENSYS TEMPLATES
// ============================================

export interface CensysTemplate {
  id: string;
  query: string;
  description: string;
  engine: SearchEngineId;
}

export interface CensysCategory {
  id: string;
  label: string;
  description: string;
  icon: string;
  engine: SearchEngineId;
  templates: CensysTemplate[];
}

export const CENSYS_CATEGORIES: CensysCategory[] = [
  {
    id: 'censys-hosts',
    label: 'Host Discovery',
    description: 'Find hosts and IP addresses',
    icon: '🖥️',
    engine: 'censys',
    templates: [
      { id: 'cen-1', query: 'services.service_name: HTTP AND autonomous_system.name: "{company}"', description: 'HTTP services by org', engine: 'censys' },
      { id: 'cen-2', query: 'services.tls.certificates.leaf_data.subject.common_name: "{keyword}"', description: 'Hosts by SSL cert CN', engine: 'censys' },
      { id: 'cen-3', query: 'services.port: 22 AND autonomous_system.name: "{company}"', description: 'SSH servers', engine: 'censys' },
      { id: 'cen-4', query: 'services.port: 3389 AND autonomous_system.name: "{company}"', description: 'RDP servers', engine: 'censys' },
      { id: 'cen-5', query: 'services.http.response.html_title: "{keyword}"', description: 'By HTML title', engine: 'censys' },
      { id: 'cen-6', query: 'services.software.product: "Apache"', description: 'Apache servers', engine: 'censys' },
      { id: 'cen-7', query: 'services.software.product: "nginx"', description: 'Nginx servers', engine: 'censys' },
      { id: 'cen-8', query: 'ip: {ipAddress}', description: 'Specific IP lookup', engine: 'censys' },
      { id: 'cen-9', query: 'location.country: "{location}"', description: 'Hosts by country', engine: 'censys' },
      { id: 'cen-10', query: 'services.port: 443 AND services.tls.certificates.leaf_data.subject.organization: "{company}"', description: 'HTTPS by org in cert', engine: 'censys' },
    ],
  },
  {
    id: 'censys-certs',
    label: 'Certificates',
    description: 'Search SSL/TLS certificates',
    icon: '📜',
    engine: 'censys',
    templates: [
      { id: 'cen-cert-1', query: 'parsed.subject.common_name: "{keyword}"', description: 'Certs by CN', engine: 'censys' },
      { id: 'cen-cert-2', query: 'parsed.subject.organization: "{company}"', description: 'Certs by organization', engine: 'censys' },
      { id: 'cen-cert-3', query: 'parsed.names: "{keyword}"', description: 'Certs by SAN', engine: 'censys' },
      { id: 'cen-cert-4', query: 'parsed.issuer.organization: "Let\'s Encrypt"', description: 'Let\'s Encrypt certs', engine: 'censys' },
      { id: 'cen-cert-5', query: 'parsed.validity.end: [* TO 2024-01-01]', description: 'Expired certificates', engine: 'censys' },
      { id: 'cen-cert-6', query: 'parsed.subject_dn: "{email}"', description: 'Certs with email', engine: 'censys' },
      { id: 'cen-cert-7', query: 'tags: "self-signed"', description: 'Self-signed certs', engine: 'censys' },
      { id: 'cen-cert-8', query: 'parsed.extensions.subject_alt_name.dns_names: "*.{keyword}"', description: 'Wildcard certs', engine: 'censys' },
    ],
  },
  {
    id: 'censys-vulns',
    label: 'Vulnerabilities',
    description: 'Find vulnerable services',
    icon: '⚠️',
    engine: 'censys',
    templates: [
      { id: 'cen-vuln-1', query: 'services.software.cpe: "cpe:2.3:a:*:*:*:*:*:*:*" AND labels: "vulnerable"', description: 'Vulnerable services', engine: 'censys' },
      { id: 'cen-vuln-2', query: 'services.tls.version_selected: "TLSv1.0"', description: 'TLS 1.0 (deprecated)', engine: 'censys' },
      { id: 'cen-vuln-3', query: 'services.tls.version_selected: "SSLv3"', description: 'SSL v3 (vulnerable)', engine: 'censys' },
      { id: 'cen-vuln-4', query: 'services.software.product: "OpenSSL" AND services.software.version: "1.0.*"', description: 'Old OpenSSL', engine: 'censys' },
      { id: 'cen-vuln-5', query: 'services.http.response.headers.Server: "Apache/2.2"', description: 'Apache 2.2 (EOL)', engine: 'censys' },
      { id: 'cen-vuln-6', query: 'services.banner: "default password"', description: 'Default password banners', engine: 'censys' },
    ],
  },
];

// ============================================
// VIRUSTOTAL TEMPLATES  
// ============================================

export interface VirusTotalTemplate {
  id: string;
  query: string;
  description: string;
  engine: SearchEngineId;
}

export interface VirusTotalCategory {
  id: string;
  label: string;
  description: string;
  icon: string;
  engine: SearchEngineId;
  templates: VirusTotalTemplate[];
}

export const VIRUSTOTAL_CATEGORIES: VirusTotalCategory[] = [
  {
    id: 'vt-domain',
    label: 'Domain Analysis',
    description: 'Analyze domains and subdomains',
    icon: '🌐',
    engine: 'virustotal',
    templates: [
      { id: 'vt-dom-1', query: '{keyword}', description: 'Domain lookup', engine: 'virustotal' },
      { id: 'vt-dom-2', query: 'domain:{keyword}', description: 'Domain search', engine: 'virustotal' },
      { id: 'vt-dom-3', query: 'parent_domain:{keyword}', description: 'Subdomains search', engine: 'virustotal' },
    ],
  },
  {
    id: 'vt-ip',
    label: 'IP Analysis',
    description: 'Analyze IP addresses and network info',
    icon: '📍',
    engine: 'virustotal',
    templates: [
      { id: 'vt-ip-1', query: '{ipAddress}', description: 'IP address lookup', engine: 'virustotal' },
      { id: 'vt-ip-2', query: 'ip:{ipAddress}', description: 'IP search', engine: 'virustotal' },
      { id: 'vt-ip-3', query: 'asn:{keyword}', description: 'ASN search', engine: 'virustotal' },
    ],
  },
  {
    id: 'vt-file',
    label: 'File Analysis',
    description: 'Search for file hashes and malware',
    icon: '📄',
    engine: 'virustotal',
    templates: [
      { id: 'vt-file-1', query: 'name:{keyword}', description: 'File name search', engine: 'virustotal' },
      { id: 'vt-file-2', query: 'tag:{keyword}', description: 'File by tag', engine: 'virustotal' },
      { id: 'vt-file-3', query: 'type:pdf name:{company}', description: 'PDF files by company', engine: 'virustotal' },
      { id: 'vt-file-4', query: 'submitter:{keyword}', description: 'Files by submitter', engine: 'virustotal' },
    ],
  },
  {
    id: 'vt-url',
    label: 'URL Analysis',
    description: 'Analyze suspicious URLs',
    icon: '🔗',
    engine: 'virustotal',
    templates: [
      { id: 'vt-url-1', query: 'url:{keyword}', description: 'URL search', engine: 'virustotal' },
      { id: 'vt-url-2', query: 'entity:url {keyword}', description: 'URLs containing keyword', engine: 'virustotal' },
    ],
  },
];

// ============================================
// WAYBACK MACHINE TEMPLATES
// ============================================

export interface WaybackTemplate {
  id: string;
  query: string;
  description: string;
  engine: SearchEngineId;
}

export interface WaybackCategory {
  id: string;
  label: string;
  description: string;
  icon: string;
  engine: SearchEngineId;
  templates: WaybackTemplate[];
}

export const WAYBACK_CATEGORIES: WaybackCategory[] = [
  {
    id: 'wayback-archive',
    label: 'Web Archives',
    description: 'Search historical website snapshots',
    icon: '🕰️',
    engine: 'wayback',
    templates: [
      { id: 'wb-1', query: '{keyword}', description: 'Domain history', engine: 'wayback' },
      { id: 'wb-2', query: '{keyword}/*', description: 'All pages from domain', engine: 'wayback' },
      { id: 'wb-3', query: '{keyword}/robots.txt', description: 'Historical robots.txt', engine: 'wayback' },
      { id: 'wb-4', query: '{keyword}/sitemap.xml', description: 'Historical sitemap', engine: 'wayback' },
      { id: 'wb-5', query: '{keyword}/admin', description: 'Admin pages history', engine: 'wayback' },
      { id: 'wb-6', query: '{keyword}/login', description: 'Login pages history', engine: 'wayback' },
      { id: 'wb-7', query: '{keyword}/*.js', description: 'JavaScript files history', engine: 'wayback' },
      { id: 'wb-8', query: '{keyword}/*.json', description: 'JSON files history', engine: 'wayback' },
      { id: 'wb-9', query: '{keyword}/api', description: 'API endpoints history', engine: 'wayback' },
      { id: 'wb-10', query: '{keyword}/wp-content', description: 'WordPress content history', engine: 'wayback' },
    ],
  },
  {
    id: 'wayback-sensitive',
    label: 'Sensitive Archives',
    description: 'Find archived sensitive files',
    icon: '🔍',
    engine: 'wayback',
    templates: [
      { id: 'wb-sens-1', query: '{keyword}/.env', description: 'Archived .env files', engine: 'wayback' },
      { id: 'wb-sens-2', query: '{keyword}/config', description: 'Archived config files', engine: 'wayback' },
      { id: 'wb-sens-3', query: '{keyword}/backup', description: 'Archived backup files', engine: 'wayback' },
      { id: 'wb-sens-4', query: '{keyword}/.git', description: 'Archived git repos', engine: 'wayback' },
      { id: 'wb-sens-5', query: '{keyword}/debug', description: 'Archived debug pages', engine: 'wayback' },
      { id: 'wb-sens-6', query: '{keyword}/test', description: 'Archived test pages', engine: 'wayback' },
      { id: 'wb-sens-7', query: '{keyword}/staging', description: 'Archived staging sites', engine: 'wayback' },
      { id: 'wb-sens-8', query: '{keyword}/internal', description: 'Archived internal pages', engine: 'wayback' },
    ],
  },
];

// Export all templates flattened
export const ALL_CENSYS_TEMPLATES = CENSYS_CATEGORIES.flatMap(cat => cat.templates);
export const ALL_VIRUSTOTAL_TEMPLATES = VIRUSTOTAL_CATEGORIES.flatMap(cat => cat.templates);
export const ALL_WAYBACK_TEMPLATES = WAYBACK_CATEGORIES.flatMap(cat => cat.templates);
