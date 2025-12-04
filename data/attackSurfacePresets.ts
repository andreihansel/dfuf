/**
 * Attack Surface Presets for DFUF Multi-Engine OSINT Platform
 * Quick-apply reconnaissance templates with keyword substitution
 */

import { type SearchEngineId } from './searchEngines';

export interface KeywordContext {
  keyword: string;  // Also serves as 'domain' in templates
  fullName?: string;
  username?: string;
  email?: string;
  company?: string;
  phone?: string;
  location?: string;
  jobTitle?: string;
  ipAddress?: string;
  technology?: string;
  productName?: string;
  cveId?: string;
  port?: string;
}

export interface PresetQuery {
  label: string;
  template: string;
  engine: SearchEngineId;
  group?: string; // Optional grouping for result organization (e.g., "Network Discovery", "Authentication", etc.)
}

export interface AttackSurfacePreset {
  id: string;
  name: string;
  icon: string;
  description: string;
  category: 'reconnaissance' | 'infrastructure' | 'credentials' | 'social' | 'vulnerability' | 'code-intel';
  queries: PresetQuery[];
}

export const ATTACK_SURFACE_PRESETS: AttackSurfacePreset[] = [
  // === RECONNAISSANCE ===
  {
    id: 'full-recon',
    name: 'Full Reconnaissance',
    icon: '🎯',
    description: 'Complete domain reconnaissance across all engines',
    category: 'reconnaissance',
    queries: [
      { label: 'Subdomains (Google)', template: 'site:*.{domain}', engine: 'google' },
      { label: 'Directory Listings', template: 'site:{domain} intitle:"index of"', engine: 'google' },
      { label: 'Login Pages', template: 'site:{domain} inurl:login OR inurl:signin OR inurl:admin', engine: 'google' },
      { label: 'Exposed Files', template: 'site:{domain} filetype:pdf OR filetype:doc OR filetype:xls', engine: 'google' },
      { label: 'Error Pages', template: 'site:{domain} "error" OR "exception" OR "stack trace"', engine: 'google' },
      { label: 'Shodan Host Scan', template: 'hostname:{domain}', engine: 'shodan' },
      { label: 'SSL Certificates', template: '{domain}', engine: 'censys' },
      { label: 'GitHub Code', template: '"{domain}"', engine: 'github' },
      { label: 'Historical Pages', template: '{domain}', engine: 'wayback' },
    ],
  },
  {
    id: 'subdomain-enum',
    name: 'Subdomain Enumeration',
    icon: '🌐',
    description: 'Discover subdomains and related infrastructure',
    category: 'reconnaissance',
    queries: [
      { label: 'All Subdomains', template: 'site:*.{domain}', engine: 'google' },
      { label: 'Dev Subdomains', template: 'site:dev.{domain} OR site:staging.{domain} OR site:test.{domain}', engine: 'google' },
      { label: 'API Subdomains', template: 'site:api.{domain} OR site:api-*.{domain}', engine: 'google' },
      { label: 'Admin Subdomains', template: 'site:admin.{domain} OR site:portal.{domain} OR site:dashboard.{domain}', engine: 'google' },
      { label: 'Mail Subdomains', template: 'site:mail.{domain} OR site:webmail.{domain} OR site:mx.{domain}', engine: 'google' },
      { label: 'CDN Subdomains', template: 'site:cdn.{domain} OR site:static.{domain} OR site:assets.{domain}', engine: 'google' },
      { label: 'Shodan Subdomains', template: 'ssl.cert.subject.cn:*.{domain}', engine: 'shodan' },
      { label: 'Censys Subdomains', template: 'dns.names: {domain}', engine: 'censys' },
    ],
  },
  {
    id: 'exposed-files',
    name: 'Exposed Files & Documents',
    icon: '📄',
    description: 'Find leaked documents, spreadsheets, and presentations',
    category: 'reconnaissance',
    queries: [
      { label: 'PDF Documents', template: 'site:{domain} filetype:pdf', engine: 'google' },
      { label: 'Word Documents', template: 'site:{domain} filetype:doc OR filetype:docx', engine: 'google' },
      { label: 'Excel Files', template: 'site:{domain} filetype:xls OR filetype:xlsx OR filetype:csv', engine: 'google' },
      { label: 'PowerPoint', template: 'site:{domain} filetype:ppt OR filetype:pptx', engine: 'google' },
      { label: 'Text Files', template: 'site:{domain} filetype:txt OR filetype:log', engine: 'google' },
      { label: 'Database Files', template: 'site:{domain} filetype:sql OR filetype:db OR filetype:mdb', engine: 'google' },
      { label: 'Backup Files', template: 'site:{domain} filetype:bak OR filetype:backup OR filetype:old', engine: 'google' },
      { label: 'Config Files', template: 'site:{domain} filetype:conf OR filetype:cfg OR filetype:ini', engine: 'google' },
    ],
  },
  {
    id: 'directory-listing',
    name: 'Directory Listings',
    icon: '📂',
    description: 'Find open directory indexes with exposed files',
    category: 'reconnaissance',
    queries: [
      { label: 'Index Of', template: 'site:{domain} intitle:"index of"', engine: 'google' },
      { label: 'Parent Directory', template: 'site:{domain} "parent directory"', engine: 'google' },
      { label: 'Apache Directory', template: 'site:{domain} "Apache/2" intitle:index', engine: 'google' },
      { label: 'Nginx Directory', template: 'site:{domain} "nginx" intitle:index', engine: 'google' },
      { label: 'Backup Folders', template: 'site:{domain} intitle:"index of" backup', engine: 'google' },
      { label: 'Upload Folders', template: 'site:{domain} intitle:"index of" upload', engine: 'google' },
      { label: 'Log Folders', template: 'site:{domain} intitle:"index of" logs', engine: 'google' },
      { label: 'Admin Folders', template: 'site:{domain} intitle:"index of" admin', engine: 'google' },
    ],
  },

  // === INFRASTRUCTURE ===
  {
    id: 'server-infra',
    name: 'Server Infrastructure',
    icon: '🖥️',
    description: 'Map server technologies and open ports',
    category: 'infrastructure',
    queries: [
      { label: 'All Hosts', template: 'hostname:{domain}', engine: 'shodan' },
      { label: 'HTTP Services', template: 'hostname:{domain} port:80,443,8080,8443', engine: 'shodan' },
      { label: 'SSH Services', template: 'hostname:{domain} port:22', engine: 'shodan' },
      { label: 'FTP Services', template: 'hostname:{domain} port:21', engine: 'shodan' },
      { label: 'Database Ports', template: 'hostname:{domain} port:3306,5432,1433,27017,6379', engine: 'shodan' },
      { label: 'Mail Servers', template: 'hostname:{domain} port:25,587,993,995', engine: 'shodan' },
      { label: 'DNS Servers', template: 'hostname:{domain} port:53', engine: 'shodan' },
      { label: 'Censys SSL', template: 'services.tls.certificate.names: {domain}', engine: 'censys' },
    ],
  },
  {
    id: 'cloud-assets',
    name: 'Cloud Assets',
    icon: '☁️',
    description: 'Discover AWS, Azure, GCP assets and S3 buckets',
    category: 'infrastructure',
    queries: [
      { label: 'S3 Buckets', template: 'site:s3.amazonaws.com "{company}"', engine: 'google' },
      { label: 'Azure Blobs', template: 'site:blob.core.windows.net "{company}"', engine: 'google' },
      { label: 'GCP Storage', template: 'site:storage.googleapis.com "{company}"', engine: 'google' },
      { label: 'AWS Resources', template: 'site:amazonaws.com "{domain}"', engine: 'google' },
      { label: 'Azure Resources', template: 'site:azure.com OR site:azurewebsites.net "{company}"', engine: 'google' },
      { label: 'Heroku Apps', template: 'site:herokuapp.com "{company}"', engine: 'google' },
      { label: 'GitHub S3 Refs', template: '"{company}" s3.amazonaws.com', engine: 'github' },
      { label: 'Cloud in Shodan', template: 'org:"{company}" cloud', engine: 'shodan' },
    ],
  },
  {
    id: 'web-tech',
    name: 'Web Technologies',
    icon: '🔧',
    description: 'Identify web frameworks, CMS, and technologies',
    category: 'infrastructure',
    queries: [
      { label: 'WordPress', template: 'hostname:{domain} http.component:"WordPress"', engine: 'shodan' },
      { label: 'Drupal', template: 'hostname:{domain} http.component:"Drupal"', engine: 'shodan' },
      { label: 'Joomla', template: 'hostname:{domain} http.component:"Joomla"', engine: 'shodan' },
      { label: 'PHP Sites', template: 'hostname:{domain} http.component:"PHP"', engine: 'shodan' },
      { label: 'ASP.NET', template: 'hostname:{domain} http.component:"ASP.NET"', engine: 'shodan' },
      { label: 'Apache Tomcat', template: 'hostname:{domain} http.component:"Apache Tomcat"', engine: 'shodan' },
      { label: 'Nginx', template: 'hostname:{domain} http.title:"nginx"', engine: 'shodan' },
      { label: 'IIS Server', template: 'hostname:{domain} http.component:"IIS"', engine: 'shodan' },
    ],
  },
  {
    id: 'ip-intel',
    name: 'IP Intelligence',
    icon: '📡',
    description: 'Investigate IP addresses and network ranges',
    category: 'infrastructure',
    queries: [
      { label: 'IP Lookup', template: 'ip:{ipAddress}', engine: 'shodan' },
      { label: 'IP Open Ports', template: 'ip:{ipAddress}', engine: 'censys' },
      { label: 'IP Reputation', template: '{ipAddress}', engine: 'virustotal' },
      { label: 'IP in Code', template: '"{ipAddress}"', engine: 'github' },
      { label: 'IP History', template: '{ipAddress}', engine: 'wayback' },
      { label: 'Reverse DNS', template: 'ip:{ipAddress}', engine: 'shodan' },
      { label: 'ASN Info', template: 'asn:{ipAddress}', engine: 'shodan' },
      { label: 'SSL on IP', template: 'ip:{ipAddress} ssl', engine: 'shodan' },
    ],
  },
  {
    id: 'exposed-services',
    name: 'Exposed Services',
    icon: '🚪',
    description: 'Find dangerous exposed services and panels',
    category: 'infrastructure',
    queries: [
      { label: 'RDP Exposed', template: 'hostname:{domain} port:3389', engine: 'shodan' },
      { label: 'VNC Exposed', template: 'hostname:{domain} port:5900', engine: 'shodan' },
      { label: 'Telnet Open', template: 'hostname:{domain} port:23', engine: 'shodan' },
      { label: 'MongoDB Open', template: 'hostname:{domain} port:27017', engine: 'shodan' },
      { label: 'Redis Open', template: 'hostname:{domain} port:6379', engine: 'shodan' },
      { label: 'Elasticsearch', template: 'hostname:{domain} port:9200', engine: 'shodan' },
      { label: 'Jenkins Open', template: 'hostname:{domain} http.title:"Jenkins"', engine: 'shodan' },
      { label: 'Docker API', template: 'hostname:{domain} port:2375,2376', engine: 'shodan' },
    ],
  },

  // === CREDENTIALS ===
  {
    id: 'leaked-creds',
    name: 'Leaked Credentials',
    icon: '🔑',
    description: 'Search for exposed passwords and API keys',
    category: 'credentials',
    queries: [
      { label: 'Passwords in Code', template: '"{domain}" password', engine: 'github' },
      { label: 'API Keys', template: '"{domain}" api_key OR apikey OR api-key', engine: 'github' },
      { label: 'Secret Keys', template: '"{domain}" secret OR secret_key', engine: 'github' },
      { label: 'Private Keys', template: '"{domain}" "BEGIN RSA PRIVATE KEY" OR "BEGIN OPENSSH PRIVATE KEY"', engine: 'github' },
      { label: 'AWS Keys', template: '"{domain}" AKIA OR ABIA OR ACCA', engine: 'github' },
      { label: 'Tokens', template: '"{domain}" token OR access_token', engine: 'github' },
      { label: 'Credentials', template: '"{domain}" credentials OR creds', engine: 'github' },
      { label: 'Pastebin Leaks', template: 'site:pastebin.com "{domain}" password', engine: 'google' },
    ],
  },
  {
    id: 'config-leaks',
    name: 'Configuration Leaks',
    icon: '⚙️',
    description: 'Find exposed configuration files with secrets',
    category: 'credentials',
    queries: [
      { label: '.env Files', template: '"{domain}" filename:.env', engine: 'github' },
      { label: '.htpasswd', template: '"{domain}" filename:.htpasswd', engine: 'github' },
      { label: 'wp-config.php', template: '"{domain}" filename:wp-config.php', engine: 'github' },
      { label: 'settings.py', template: '"{domain}" filename:settings.py SECRET', engine: 'github' },
      { label: 'config.php', template: '"{domain}" filename:config.php password', engine: 'github' },
      { label: 'database.yml', template: '"{domain}" filename:database.yml password', engine: 'github' },
      { label: 'application.properties', template: '"{domain}" filename:application.properties password', engine: 'github' },
      { label: 'web.config', template: '"{domain}" filename:web.config connectionString', engine: 'github' },
    ],
  },
  {
    id: 'ssh-keys',
    name: 'SSH & PKI Keys',
    icon: '🔐',
    description: 'Find exposed SSH keys and certificates',
    category: 'credentials',
    queries: [
      { label: 'RSA Private Keys', template: '"{company}" "BEGIN RSA PRIVATE KEY"', engine: 'github' },
      { label: 'OpenSSH Keys', template: '"{company}" "BEGIN OPENSSH PRIVATE KEY"', engine: 'github' },
      { label: 'DSA Keys', template: '"{company}" "BEGIN DSA PRIVATE KEY"', engine: 'github' },
      { label: 'EC Keys', template: '"{company}" "BEGIN EC PRIVATE KEY"', engine: 'github' },
      { label: 'PEM Files', template: '"{company}" filename:*.pem', engine: 'github' },
      { label: 'PPK Files', template: '"{company}" filename:*.ppk', engine: 'github' },
      { label: 'Key Files', template: '"{company}" filename:id_rsa OR filename:id_dsa', engine: 'github' },
      { label: 'Known Hosts', template: '"{company}" filename:known_hosts', engine: 'github' },
    ],
  },
  {
    id: 'database-creds',
    name: 'Database Credentials',
    icon: '🗄️',
    description: 'Find exposed database connection strings',
    category: 'credentials',
    queries: [
      { label: 'MySQL Creds', template: '"{domain}" mysql password', engine: 'github' },
      { label: 'PostgreSQL Creds', template: '"{domain}" postgresql OR postgres password', engine: 'github' },
      { label: 'MongoDB Creds', template: '"{domain}" mongodb password OR mongodb+srv', engine: 'github' },
      { label: 'Redis Creds', template: '"{domain}" redis password', engine: 'github' },
      { label: 'MSSQL Creds', template: '"{domain}" "Server=" "Password="', engine: 'github' },
      { label: 'Connection Strings', template: '"{domain}" connectionString', engine: 'github' },
      { label: 'JDBC URLs', template: '"{domain}" jdbc: password', engine: 'github' },
      { label: 'Database URLs', template: '"{domain}" DATABASE_URL', engine: 'github' },
    ],
  },

  // === SOCIAL / PEOPLE ===
  {
    id: 'person-osint',
    name: 'Person OSINT',
    icon: '👤',
    description: 'Investigate individuals across 40+ platforms',
    category: 'social',
    queries: [
      // === MOST TARGETED (Multiple Fields) ===
      { label: 'Full Identity (All Fields)', template: '"{fullName}" "{username}" "{company}" "{location}"', engine: 'google' },
      { label: 'Name + Username + Company', template: '"{fullName}" "{username}" "{company}"', engine: 'google' },
      { label: 'Name + Username + Location', template: '"{fullName}" "{username}" "{location}"', engine: 'google' },
      { label: 'Name + Company + Location', template: '"{fullName}" "{company}" "{location}"', engine: 'google' },
      { label: 'LinkedIn Full Identity', template: 'site:linkedin.com/in "{fullName}" "{company}" "{location}"', engine: 'google' },
      { label: 'LinkedIn Name + Company', template: 'site:linkedin.com/in "{fullName}" "{company}"', engine: 'google' },
      { label: 'LinkedIn Name + Location', template: 'site:linkedin.com/in "{fullName}" "{location}"', engine: 'google' },
      
      // === NAME + USERNAME CORRELATIONS ===
      { label: 'Name + Username Cross-Ref', template: '"{fullName}" "{username}"', engine: 'google' },
      { label: 'Name + Username Social', template: '"{fullName}" "{username}" site:linkedin.com OR site:twitter.com OR site:facebook.com', engine: 'google' },
      { label: 'Username + Email Correlation', template: '"{username}" "{email}"', engine: 'google' },
      { label: 'Name + Email Search', template: '"{fullName}" "{email}"', engine: 'google' },
      
      // === NAME + COMPANY PROFESSIONAL ===
      { label: 'Professional Profile', template: '"{fullName}" "{company}" employee OR works OR worked', engine: 'google' },
      { label: 'News Mentions', template: '"{fullName}" "{company}" news OR announced OR appointed', engine: 'google' },
      { label: 'Conference Speaker', template: '"{fullName}" "{company}" speaker OR conference OR presentation', engine: 'google' },
      { label: 'GitHub Professional', template: '"{fullName}" "{company}"', engine: 'github' },
      
      // === USERNAME + COMPANY ===
      { label: 'Username at Company', template: '"{username}" "{company}"', engine: 'google' },
      { label: 'Username Company GitHub', template: '"{username}" "{company}"', engine: 'github' },
      
      // === GENERAL WEB PRESENCE ===
      { label: 'Full Name Search', template: '"{fullName}"', engine: 'google' },
      // === MAJOR SOCIAL NETWORKS ===
      { label: 'LinkedIn Profile', template: 'site:linkedin.com/in "{fullName}"', engine: 'google' },
      { label: 'LinkedIn Posts', template: 'site:linkedin.com/posts "{fullName}"', engine: 'google' },
      { label: 'Twitter/X Profile', template: 'site:twitter.com OR site:x.com "{username}"', engine: 'google' },
      { label: 'Twitter/X Name', template: 'site:twitter.com OR site:x.com "{fullName}"', engine: 'google' },
      { label: 'Facebook Profile', template: 'site:facebook.com "{fullName}"', engine: 'google' },
      { label: 'Facebook Username', template: 'site:facebook.com/{username}', engine: 'google' },
      // === INSTAGRAM ===
      { label: 'Instagram Profile', template: 'site:instagram.com "{username}"', engine: 'google' },
      { label: 'Instagram Name Search', template: 'site:instagram.com intext:"{fullName}"', engine: 'google' },
      { label: 'Instagram Bio', template: 'site:instagram.com "{fullName}" bio', engine: 'google' },
      { label: 'Instagram Tagged', template: 'site:instagram.com/p/ "{username}"', engine: 'google' },
      // === TIKTOK ===
      { label: 'TikTok Profile', template: 'site:tiktok.com/@{username}', engine: 'google' },
      { label: 'TikTok Name', template: 'site:tiktok.com "{fullName}"', engine: 'google' },
      { label: 'TikTok Videos', template: 'site:tiktok.com/video "{username}"', engine: 'google' },
      // === SNAPCHAT ===
      { label: 'Snapchat Profile', template: 'site:snapchat.com/add/{username}', engine: 'google' },
      { label: 'Snapchat Stories', template: 'site:story.snapchat.com "{username}"', engine: 'google' },
      // === PINTEREST ===
      { label: 'Pinterest Profile', template: 'site:pinterest.com/{username}', engine: 'google' },
      { label: 'Pinterest Name', template: 'site:pinterest.com "{fullName}"', engine: 'google' },
      // === PROFESSIONAL NETWORKS ===
      { label: 'XING Profile', template: 'site:xing.com "{fullName}"', engine: 'google' },
      { label: 'AngelList', template: 'site:angel.co "{fullName}"', engine: 'google' },
      { label: 'Crunchbase Person', template: 'site:crunchbase.com/person "{fullName}"', engine: 'google' },
      { label: 'Glassdoor Reviews', template: 'site:glassdoor.com "{fullName}"', engine: 'google' },
      { label: 'About.me', template: 'site:about.me/{username}', engine: 'google' },
      // === FORUMS & COMMUNITIES ===
      { label: 'Reddit User', template: 'site:reddit.com/user/{username}', engine: 'google' },
      { label: 'Reddit Comments', template: 'site:reddit.com "{username}" author:', engine: 'google' },
      { label: 'Quora Profile', template: 'site:quora.com/profile/{username}', engine: 'google' },
      { label: 'Quora Answers', template: 'site:quora.com "{fullName}"', engine: 'google' },
      { label: 'HackerNews', template: 'site:news.ycombinator.com "by {username}"', engine: 'google' },
      { label: 'Stack Overflow', template: 'site:stackoverflow.com/users "{fullName}" OR "{username}"', engine: 'google' },
      { label: 'Stack Exchange', template: 'site:stackexchange.com "{username}"', engine: 'google' },
      // === GAMING PLATFORMS ===
      { label: 'Steam Profile', template: 'site:steamcommunity.com/id/{username}', engine: 'google' },
      { label: 'Steam Search', template: 'site:steamcommunity.com "{username}"', engine: 'google' },
      { label: 'Xbox Gamertag', template: 'site:xbox.com "{username}"', engine: 'google' },
      { label: 'PlayStation', template: 'site:psnprofiles.com "{username}"', engine: 'google' },
      { label: 'Twitch Channel', template: 'site:twitch.tv/{username}', engine: 'google' },
      { label: 'Discord Search', template: '"{username}" site:discord.com OR site:discord.gg', engine: 'google' },
      { label: 'Epic Games', template: 'site:epicgames.com "{username}"', engine: 'google' },
      // === DATING SITES ===
      { label: 'Tinder (indexed)', template: 'site:tinder.com "@{username}" OR "{fullName}"', engine: 'google' },
      { label: 'OkCupid', template: 'site:okcupid.com "{username}"', engine: 'google' },
      { label: 'PlentyOfFish', template: 'site:pof.com "{username}"', engine: 'google' },
      { label: 'Match.com', template: 'site:match.com "{username}"', engine: 'google' },
      { label: 'Bumble', template: 'site:bumble.com "{username}" OR "{fullName}"', engine: 'google' },
      // === CREATIVE PLATFORMS ===
      { label: 'Behance', template: 'site:behance.net/{username}', engine: 'google' },
      { label: 'Dribbble', template: 'site:dribbble.com/{username}', engine: 'google' },
      { label: 'DeviantArt', template: 'site:deviantart.com/{username}', engine: 'google' },
      { label: 'ArtStation', template: 'site:artstation.com/{username}', engine: 'google' },
      { label: 'SoundCloud', template: 'site:soundcloud.com/{username}', engine: 'google' },
      { label: 'Spotify Artist', template: 'site:open.spotify.com "{fullName}"', engine: 'google' },
      { label: 'Bandcamp', template: 'site:bandcamp.com "{username}"', engine: 'google' },
      // === DEVELOPER PLATFORMS ===
      { label: 'GitHub Profile', template: 'site:github.com/{username}', engine: 'google' },
      { label: 'GitLab Profile', template: 'site:gitlab.com/{username}', engine: 'google' },
      { label: 'Bitbucket', template: 'site:bitbucket.org/{username}', engine: 'google' },
      { label: 'CodePen', template: 'site:codepen.io/{username}', engine: 'google' },
      { label: 'Replit', template: 'site:replit.com/@{username}', engine: 'google' },
      { label: 'Kaggle', template: 'site:kaggle.com/{username}', engine: 'google' },
      { label: 'npm Packages', template: 'site:npmjs.com/~{username}', engine: 'google' },
      // === ACADEMIC & RESEARCH ===
      { label: 'Google Scholar', template: 'site:scholar.google.com/citations "{fullName}"', engine: 'google' },
      { label: 'ResearchGate', template: 'site:researchgate.net/profile "{fullName}"', engine: 'google' },
      { label: 'Academia.edu', template: 'site:academia.edu "{fullName}"', engine: 'google' },
      { label: 'ORCID', template: 'site:orcid.org "{fullName}"', engine: 'google' },
      { label: 'Semantic Scholar', template: 'site:semanticscholar.org "{fullName}"', engine: 'google' },
      // === BLOGGING & CONTENT ===
      { label: 'Medium Profile', template: 'site:medium.com/@{username}', engine: 'google' },
      { label: 'Medium Author', template: 'site:medium.com "{fullName}"', engine: 'google' },
      { label: 'Dev.to', template: 'site:dev.to/{username}', engine: 'google' },
      { label: 'Hashnode', template: 'site:hashnode.com/@{username}', engine: 'google' },
      { label: 'Substack', template: 'site:substack.com "@{username}" OR "{fullName}"', engine: 'google' },
      { label: 'WordPress.com', template: 'site:wordpress.com "{username}"', engine: 'google' },
      { label: 'Tumblr', template: 'site:tumblr.com "{username}"', engine: 'google' },
      // === VIDEO PLATFORMS ===
      { label: 'YouTube Channel', template: 'site:youtube.com/c/{username} OR site:youtube.com/@{username}', engine: 'google' },
      { label: 'YouTube Name', template: 'site:youtube.com "{fullName}"', engine: 'google' },
      { label: 'Vimeo', template: 'site:vimeo.com/{username}', engine: 'google' },
      { label: 'Dailymotion', template: 'site:dailymotion.com/{username}', engine: 'google' },
      // === MESSAGING & SOCIAL ===
      { label: 'Telegram', template: 'site:t.me/{username}', engine: 'google' },
      { label: 'Mastodon', template: '"{username}" site:mastodon.social OR site:mstdn.social', engine: 'google' },
      { label: 'Threads', template: 'site:threads.net/@{username}', engine: 'google' },
      { label: 'VK (Russian)', template: 'site:vk.com/{username}', engine: 'google' },
      // === MISC PLATFORMS ===
      { label: 'Linktree', template: 'site:linktr.ee/{username}', engine: 'google' },
      { label: 'Gravatar', template: 'site:gravatar.com/{username}', engine: 'google' },
      { label: 'Keybase', template: 'site:keybase.io/{username}', engine: 'google' },
      { label: 'ProductHunt', template: 'site:producthunt.com/@{username}', engine: 'google' },
      { label: 'Slideshare', template: 'site:slideshare.net/{username}', engine: 'google' },
      { label: 'Speakerdeck', template: 'site:speakerdeck.com/{username}', engine: 'google' },
      // === PASTE & BREACH SITES ===
      { label: 'Pastebin User', template: 'site:pastebin.com/u/{username}', engine: 'google' },
      { label: 'Pastebin Mentions', template: 'site:pastebin.com "{username}" OR "{email}"', engine: 'google' },
      { label: 'GitHub Gists', template: 'site:gist.github.com/{username}', engine: 'google' },
      // === CONTACT & GENERAL ===
      { label: 'Email Search', template: '"{email}"', engine: 'google' },
      { label: 'Phone Search', template: '"{phone}"', engine: 'google' },
      { label: 'Full Name + Location', template: '"{fullName}" "{location}"', engine: 'google' },
      { label: 'Name + Company', template: '"{fullName}" "{company}"', engine: 'google' },
      { label: 'GitHub User API', template: 'user:{username}', engine: 'github' },
      { label: 'GitHub Email', template: '"{email}"', engine: 'github' },
    ],
  },
  {
    id: 'employee-enum',
    name: 'Employee Enumeration',
    icon: '👥',
    description: 'Comprehensive employee discovery with LinkedIn deep searches, conference speakers, patents, and GitHub contributors',
    category: 'social',
    queries: [
      // === MOST TARGETED (Multiple Fields) ===
      { label: 'LinkedIn Targeted (All Fields)', template: 'site:linkedin.com/in "{company}" "{jobTitle}" "{location}"', engine: 'google' },
      { label: 'LinkedIn Title + Location', template: 'site:linkedin.com/in "{company}" "{jobTitle}" "{location}" "present"', engine: 'google' },
      { label: 'LinkedIn Current + Title + Location', template: 'site:linkedin.com/in "{company}" "{jobTitle}" "{location}" "current"', engine: 'google' },
      { label: 'Google Targeted Employee', template: '"{company}" "{jobTitle}" "{location}" employee OR staff', engine: 'google' },
      { label: 'News Employee Targeted', template: '"{company}" "{jobTitle}" "{location}" hired OR appointed OR joined', engine: 'google' },
      
      // === TITLE + COMPANY COMBINATIONS ===
      { label: 'LinkedIn Title Current', template: 'site:linkedin.com/in "{company}" "{jobTitle}" "present"', engine: 'google' },
      { label: 'LinkedIn Title Former', template: 'site:linkedin.com/in "{company}" "{jobTitle}" "former"', engine: 'google' },
      { label: 'Google Title Search', template: '"{company}" "{jobTitle}" site:linkedin.com OR site:twitter.com', engine: 'google' },
      { label: 'Crunchbase Title', template: 'site:crunchbase.com/person "{company}" "{jobTitle}"', engine: 'google' },
      { label: 'ZoomInfo Title', template: 'site:zoominfo.com "{company}" "{jobTitle}"', engine: 'google' },
      
      // === LOCATION + COMPANY COMBINATIONS ===
      { label: 'LinkedIn Location Current', template: 'site:linkedin.com/in "{company}" "{location}" "present"', engine: 'google' },
      { label: 'LinkedIn Location Former', template: 'site:linkedin.com/in "{company}" "{location}" "former"', engine: 'google' },
      { label: 'Google Location Search', template: '"{company}" "{location}" employee OR team site:linkedin.com', engine: 'google' },
      { label: 'Indeed Location Jobs', template: 'site:indeed.com "{company}" "{location}"', engine: 'google' },
      { label: 'Glassdoor Location', template: 'site:glassdoor.com "{company}" "{location}"', engine: 'google' },
      
      // === LINKEDIN DEEP SEARCHES ===
      { label: 'LinkedIn All Employees', template: 'site:linkedin.com/in "{company}"', engine: 'google' },
      { label: 'LinkedIn Current Employees', template: 'site:linkedin.com/in "{company}" "present"', engine: 'google' },
      { label: 'LinkedIn Former Employees', template: 'site:linkedin.com/in "{company}" "former" OR "ex-"', engine: 'google' },
      { label: 'LinkedIn Job Title', template: 'site:linkedin.com/in "{company}" "{jobTitle}"', engine: 'google' },
      { label: 'LinkedIn Location', template: 'site:linkedin.com/in "{company}" "{location}"', engine: 'google' },
      { label: 'LinkedIn C-Suite', template: 'site:linkedin.com/in "{company}" CEO OR CTO OR CFO OR CISO OR CIO', engine: 'google' },
      { label: 'LinkedIn VP Directors', template: 'site:linkedin.com/in "{company}" "Vice President" OR "Director" OR "Head of"', engine: 'google' },
      { label: 'LinkedIn Engineering', template: 'site:linkedin.com/in "{company}" engineer OR developer OR programmer OR architect', engine: 'google' },
      { label: 'LinkedIn Security Team', template: 'site:linkedin.com/in "{company}" security OR infosec OR cybersecurity OR "penetration tester"', engine: 'google' },
      { label: 'LinkedIn IT Team', template: 'site:linkedin.com/in "{company}" "system administrator" OR sysadmin OR "IT manager" OR devops', engine: 'google' },
      { label: 'LinkedIn HR Team', template: 'site:linkedin.com/in "{company}" HR OR "human resources" OR recruiter OR "talent acquisition"', engine: 'google' },
      { label: 'LinkedIn Sales Team', template: 'site:linkedin.com/in "{company}" sales OR "account executive" OR "business development"', engine: 'google' },
      { label: 'LinkedIn Marketing Team', template: 'site:linkedin.com/in "{company}" marketing OR "content manager" OR "social media"', engine: 'google' },
      { label: 'LinkedIn Finance Team', template: 'site:linkedin.com/in "{company}" finance OR accountant OR "financial analyst"', engine: 'google' },
      { label: 'LinkedIn Legal Team', template: 'site:linkedin.com/in "{company}" legal OR attorney OR "general counsel" OR compliance', engine: 'google' },
      { label: 'LinkedIn Company Page', template: 'site:linkedin.com/company/{company}', engine: 'google' },
      { label: 'LinkedIn Company Posts', template: 'site:linkedin.com/company/{company}/posts', engine: 'google' },
      { label: 'LinkedIn Company Jobs', template: 'site:linkedin.com/company/{company}/jobs', engine: 'google' },
      { label: 'LinkedIn Company People', template: 'site:linkedin.com/company/{company}/people', engine: 'google' },
      
      // === CONFERENCE SPEAKERS & PRESENTATIONS ===
      { label: 'DEF CON Speakers', template: '"{company}" site:defcon.org speaker OR presentation', engine: 'google' },
      { label: 'Black Hat Speakers', template: '"{company}" site:blackhat.com speaker OR presenter', engine: 'google' },
      { label: 'RSA Conference', template: '"{company}" site:rsaconference.com speaker', engine: 'google' },
      { label: 'BSides Speakers', template: '"{company}" site:bsides.org OR site:bsidesla.org OR site:bsidessf.org', engine: 'google' },
      { label: 'OWASP Speakers', template: '"{company}" site:owasp.org speaker OR presenter', engine: 'google' },
      { label: 'AWS re:Invent Speakers', template: '"{company}" site:reinvent.awsevents.com speaker', engine: 'google' },
      { label: 'Google I/O Speakers', template: '"{company}" site:io.google speaker', engine: 'google' },
      { label: 'Microsoft Build Speakers', template: '"{company}" site:mybuild.microsoft.com speaker', engine: 'google' },
      { label: 'KubeCon Speakers', template: '"{company}" site:kccncna2023.sched.com OR site:kubecon.io speaker', engine: 'google' },
      { label: 'PyCon Speakers', template: '"{company}" site:pycon.org speaker OR talk', engine: 'google' },
      { label: 'JSConf Speakers', template: '"{company}" site:jsconf.com speaker', engine: 'google' },
      { label: 'QCon Speakers', template: '"{company}" site:qconferences.com speaker', engine: 'google' },
      { label: 'Strange Loop Speakers', template: '"{company}" site:thestrangeloop.com speaker', engine: 'google' },
      { label: 'SlideShare Presentations', template: 'site:slideshare.net "{company}"', engine: 'google' },
      { label: 'Speaker Deck', template: 'site:speakerdeck.com "{company}"', engine: 'google' },
      { label: 'Lanyrd Conference', template: 'site:lanyrd.com "{company}"', engine: 'google' },
      { label: 'Eventbrite Speakers', template: 'site:eventbrite.com "{company}" speaker OR presenter', engine: 'google' },
      { label: 'Meetup Speakers', template: 'site:meetup.com "{company}" speaker OR presenter', engine: 'google' },
      { label: 'YouTube Conference Talks', template: 'site:youtube.com "{company}" conference OR talk OR keynote', engine: 'google' },
      { label: 'Vimeo Conference Talks', template: 'site:vimeo.com "{company}" conference OR talk', engine: 'google' },
      
      // === PATENT LOOKUPS ===
      { label: 'Google Patents', template: 'site:patents.google.com "{company}"', engine: 'google' },
      { label: 'USPTO Patents', template: 'site:patents.uspto.gov "{company}"', engine: 'google' },
      { label: 'Espacenet Patents', template: 'site:worldwide.espacenet.com "{company}"', engine: 'google' },
      { label: 'Patent Inventors', template: '"{company}" patent inventor filetype:pdf', engine: 'google' },
      { label: 'Patent Applications', template: '"{company}" "patent application" OR "patent pending"', engine: 'google' },
      { label: 'Google Patents Assignee', template: 'site:patents.google.com assignee:"{company}"', engine: 'google' },
      { label: 'Justia Patents', template: 'site:patents.justia.com "{company}"', engine: 'google' },
      { label: 'FreePatentsOnline', template: 'site:freepatentsonline.com "{company}"', engine: 'google' },
      { label: 'Lens.org Patents', template: 'site:lens.org "{company}"', engine: 'google' },
      
      // === GITHUB CONTRIBUTOR SEARCHES ===
      { label: 'GitHub Org Members', template: 'org:{company}', engine: 'github' },
      { label: 'GitHub Org Repos', template: 'org:{company} in:name', engine: 'github' },
      { label: 'GitHub Company Email', template: '"{company}" in:email', engine: 'github' },
      { label: 'GitHub Domain Email', template: '"@{domain}" in:email', engine: 'github' },
      { label: 'GitHub Commits by Domain', template: 'author-email:@{domain}', engine: 'github' },
      { label: 'GitHub README Mentions', template: '"{company}" in:readme', engine: 'github' },
      { label: 'GitHub Contributor Files', template: 'filename:CONTRIBUTORS "{company}"', engine: 'github' },
      { label: 'GitHub Authors File', template: 'filename:AUTHORS "{company}"', engine: 'github' },
      { label: 'GitHub Maintainers', template: 'filename:MAINTAINERS "{company}"', engine: 'github' },
      { label: 'GitHub CODEOWNERS', template: 'filename:CODEOWNERS "@{domain}"', engine: 'github' },
      { label: 'GitHub Package JSON', template: 'filename:package.json "{company}"', engine: 'github' },
      { label: 'GitHub Git Config', template: 'filename:.gitconfig "{domain}"', engine: 'github' },
      { label: 'GitLab Company', template: 'site:gitlab.com "{company}"', engine: 'google' },
      { label: 'Bitbucket Company', template: 'site:bitbucket.org "{company}"', engine: 'google' },
      
      // === EMAIL PATTERN DISCOVERY ===
      { label: 'Email Pattern @domain', template: 'site:{domain} "@{domain}"', engine: 'google' },
      { label: 'Email Lists CSV', template: '"{company}" email list filetype:csv', engine: 'google' },
      { label: 'Email Lists TXT', template: '"{company}" email list filetype:txt', engine: 'google' },
      { label: 'Email Lists XLS', template: '"{company}" email filetype:xls OR filetype:xlsx', engine: 'google' },
      { label: 'Contact Directory PDF', template: '"{company}" contact directory filetype:pdf', engine: 'google' },
      { label: 'Hunter.io Pattern', template: 'site:hunter.io "{domain}"', engine: 'google' },
      { label: 'Email Format Patterns', template: '"{company}" email format first.last OR f.last OR firstl', engine: 'google' },
      
      // === COMPANY WEBSITE EMPLOYEE PAGES ===
      { label: 'Team Page', template: 'site:{domain} team OR "our team" OR "meet the team"', engine: 'google' },
      { label: 'About Us Page', template: 'site:{domain} "about us" OR "about" OR "who we are"', engine: 'google' },
      { label: 'Leadership Page', template: 'site:{domain} leadership OR executives OR "management team"', engine: 'google' },
      { label: 'Staff Directory', template: 'site:{domain} staff OR directory OR "employee directory"', engine: 'google' },
      { label: 'Contact Page', template: 'site:{domain} contact OR "contact us"', engine: 'google' },
      { label: 'Press & Media', template: 'site:{domain} press OR media OR newsroom', engine: 'google' },
      { label: 'Blog Authors', template: 'site:{domain} blog author OR "posted by" OR "written by"', engine: 'google' },
      { label: 'Careers Page', template: 'site:{domain} careers OR jobs OR "work with us"', engine: 'google' },
      
      // === ACADEMIC & RESEARCH ===
      { label: 'Google Scholar Authors', template: 'site:scholar.google.com "{company}"', engine: 'google' },
      { label: 'ResearchGate Authors', template: 'site:researchgate.net "{company}"', engine: 'google' },
      { label: 'Academia.edu Authors', template: 'site:academia.edu "{company}"', engine: 'google' },
      { label: 'ArXiv Papers', template: 'site:arxiv.org "{company}"', engine: 'google' },
      { label: 'IEEE Papers', template: 'site:ieeexplore.ieee.org "{company}"', engine: 'google' },
      { label: 'ACM Papers', template: 'site:dl.acm.org "{company}"', engine: 'google' },
      { label: 'DBLP Authors', template: 'site:dblp.org "{company}"', engine: 'google' },
      { label: 'Semantic Scholar', template: 'site:semanticscholar.org "{company}"', engine: 'google' },
      
      // === OTHER PROFESSIONAL NETWORKS ===
      { label: 'Xing Profiles', template: 'site:xing.com "{company}"', engine: 'google' },
      { label: 'AngelList Team', template: 'site:angel.co "{company}"', engine: 'google' },
      { label: 'Crunchbase People', template: 'site:crunchbase.com/person "{company}"', engine: 'google' },
      { label: 'Glassdoor Reviews', template: 'site:glassdoor.com "{company}"', engine: 'google' },
      { label: 'Indeed Company', template: 'site:indeed.com "{company}"', engine: 'google' },
      { label: 'ZoomInfo Profiles', template: 'site:zoominfo.com "{company}"', engine: 'google' },
      { label: 'RocketReach', template: 'site:rocketreach.co "{company}"', engine: 'google' },
      { label: 'Apollo.io', template: 'site:apollo.io "{company}"', engine: 'google' },
      
      // === SOCIAL MEDIA COMPANY ACCOUNTS ===
      { label: 'Twitter/X Company', template: 'site:twitter.com "{company}" OR site:x.com "{company}"', engine: 'google' },
      { label: 'Facebook Company', template: 'site:facebook.com "{company}"', engine: 'google' },
      { label: 'Instagram Company', template: 'site:instagram.com "{company}"', engine: 'google' },
      { label: 'YouTube Company', template: 'site:youtube.com "{company}"', engine: 'google' },
      
      // === TECHNICAL COMMUNITY ===
      { label: 'Stack Overflow Company', template: 'site:stackoverflow.com "{company}"', engine: 'google' },
      { label: 'Dev.to Authors', template: 'site:dev.to "{company}"', engine: 'google' },
      { label: 'Medium Company', template: 'site:medium.com "{company}"', engine: 'google' },
      { label: 'Hashnode Company', template: 'site:hashnode.com "{company}"', engine: 'google' },
      { label: 'HackerNews Company', template: 'site:news.ycombinator.com "{company}"', engine: 'google' },
      { label: 'Reddit Company', template: 'site:reddit.com "{company}"', engine: 'google' },
      { label: 'Discord Servers', template: '"{company}" discord.gg OR discord server', engine: 'google' },
      { label: 'Slack Communities', template: '"{company}" slack community OR slack.com', engine: 'google' },
      
      // === PRESS & NEWS MENTIONS ===
      { label: 'News Mentions', template: '"{company}" employee OR hired OR joined', engine: 'google' },
      { label: 'Press Releases', template: '"{company}" "press release" OR "news release"', engine: 'google' },
      { label: 'Interview Mentions', template: '"{company}" interview OR interviewed', engine: 'google' },
      { label: 'Podcast Appearances', template: '"{company}" podcast guest OR episode', engine: 'google' },
      
      // === HISTORICAL DATA ===
      { label: 'Wayback Team Page', template: '{domain}/team', engine: 'wayback' },
      { label: 'Wayback About Page', template: '{domain}/about', engine: 'wayback' },
      { label: 'Wayback Leadership', template: '{domain}/leadership', engine: 'wayback' },
    ],
  },
  {
    id: 'social-media-pack',
    name: 'Social Media Pack',
    icon: '📱',
    description: 'Comprehensive social media presence search with advanced queries',
    category: 'social',
    queries: [
      // === MOST TARGETED (Multiple Fields) ===
      { label: 'Full Social Identity', template: '"{fullName}" "{username}" "{company}"', engine: 'google' },
      { label: 'Name + Username Verify', template: '"{fullName}" "{username}"', engine: 'google' },
      { label: 'Name + Company Social', template: '"{fullName}" "{company}" site:linkedin.com OR site:twitter.com', engine: 'google' },
      { label: 'Username + Company', template: '"{username}" "{company}"', engine: 'google' },
      { label: 'LinkedIn Full Context', template: 'site:linkedin.com "{fullName}" "{company}"', engine: 'google' },
      { label: 'Twitter Full Context', template: 'site:twitter.com OR site:x.com "{fullName}" "{username}"', engine: 'google' },
      { label: 'Instagram Full Context', template: 'site:instagram.com "{fullName}" "{username}"', engine: 'google' },
      { label: 'Facebook Full Context', template: 'site:facebook.com "{fullName}" "{username}"', engine: 'google' },
      { label: 'TikTok Full Context', template: 'site:tiktok.com "{fullName}" "{username}"', engine: 'google' },
      { label: 'YouTube Full Context', template: 'site:youtube.com "{fullName}" "{username}"', engine: 'google' },
      
      // === LINKEDIN (Professional) ===
      { label: 'LinkedIn Profile', template: 'site:linkedin.com/in "{fullName}"', engine: 'google' },
      { label: 'LinkedIn Username', template: 'site:linkedin.com/in/{username}', engine: 'google' },
      { label: 'LinkedIn Posts', template: 'site:linkedin.com/posts "{fullName}"', engine: 'google' },
      { label: 'LinkedIn Articles', template: 'site:linkedin.com/pulse "{fullName}"', engine: 'google' },
      { label: 'LinkedIn Company Page', template: 'site:linkedin.com/company "{company}"', engine: 'google' },
      { label: 'LinkedIn Activity', template: 'site:linkedin.com "{fullName}" commented OR liked OR shared', engine: 'google' },
      // === TWITTER / X ===
      { label: 'Twitter Profile', template: 'site:twitter.com/{username}', engine: 'google' },
      { label: 'X.com Profile', template: 'site:x.com/{username}', engine: 'google' },
      { label: 'Twitter Name Search', template: 'site:twitter.com "{fullName}"', engine: 'google' },
      { label: 'Twitter Mentions', template: 'site:twitter.com "@{username}"', engine: 'google' },
      { label: 'Twitter Replies', template: 'site:twitter.com "in reply to @{username}"', engine: 'google' },
      { label: 'Twitter Media', template: 'site:twitter.com/{username}/media', engine: 'google' },
      { label: 'Twitter Likes', template: 'site:twitter.com/{username}/likes', engine: 'google' },
      { label: 'Nitter Archive', template: 'site:nitter.net/{username}', engine: 'google' },
      // === INSTAGRAM ===
      { label: 'Instagram Profile', template: 'site:instagram.com/{username}', engine: 'google' },
      { label: 'Instagram Name', template: 'site:instagram.com "{fullName}"', engine: 'google' },
      { label: 'Instagram Bio Search', template: 'site:instagram.com intext:"{username}"', engine: 'google' },
      { label: 'Instagram Posts', template: 'site:instagram.com/p/ "{username}"', engine: 'google' },
      { label: 'Instagram Reels', template: 'site:instagram.com/reel/ "{username}"', engine: 'google' },
      { label: 'Instagram Tagged', template: 'site:instagram.com "{username}" tagged', engine: 'google' },
      { label: 'Instagram Location', template: 'site:instagram.com/explore/locations "{username}"', engine: 'google' },
      { label: 'Picuki (IG Viewer)', template: 'site:picuki.com "{username}"', engine: 'google' },
      { label: 'Imginn (IG Viewer)', template: 'site:imginn.com "{username}"', engine: 'google' },
      // === FACEBOOK ===
      { label: 'Facebook Profile', template: 'site:facebook.com "{fullName}"', engine: 'google' },
      { label: 'Facebook Username', template: 'site:facebook.com/{username}', engine: 'google' },
      { label: 'Facebook Posts', template: 'site:facebook.com/posts "{fullName}"', engine: 'google' },
      { label: 'Facebook Photos', template: 'site:facebook.com/photos "{fullName}"', engine: 'google' },
      { label: 'Facebook Videos', template: 'site:facebook.com/videos "{fullName}"', engine: 'google' },
      { label: 'Facebook Groups', template: 'site:facebook.com/groups "{fullName}"', engine: 'google' },
      { label: 'Facebook Events', template: 'site:facebook.com/events "{fullName}"', engine: 'google' },
      { label: 'Facebook Marketplace', template: 'site:facebook.com/marketplace "{fullName}"', engine: 'google' },
      { label: 'Facebook About', template: 'site:facebook.com "{fullName}" about', engine: 'google' },
      // === TIKTOK ===
      { label: 'TikTok Profile', template: 'site:tiktok.com/@{username}', engine: 'google' },
      { label: 'TikTok Name', template: 'site:tiktok.com "{fullName}"', engine: 'google' },
      { label: 'TikTok Videos', template: 'site:tiktok.com/video "{username}"', engine: 'google' },
      { label: 'TikTok Sounds', template: 'site:tiktok.com/music "{username}"', engine: 'google' },
      { label: 'TikTok Tags', template: 'site:tiktok.com/tag "{username}"', engine: 'google' },
      // === YOUTUBE ===
      { label: 'YouTube Channel', template: 'site:youtube.com/@{username}', engine: 'google' },
      { label: 'YouTube Channel (old)', template: 'site:youtube.com/c/{username}', engine: 'google' },
      { label: 'YouTube User', template: 'site:youtube.com/user/{username}', engine: 'google' },
      { label: 'YouTube Name', template: 'site:youtube.com "{fullName}"', engine: 'google' },
      { label: 'YouTube Videos', template: 'site:youtube.com/watch "{fullName}" OR "{username}"', engine: 'google' },
      { label: 'YouTube Playlists', template: 'site:youtube.com/playlist "{username}"', engine: 'google' },
      { label: 'YouTube Comments', template: 'site:youtube.com "by {username}" OR "by {fullName}"', engine: 'google' },
      { label: 'YouTube About', template: 'site:youtube.com/@{username}/about', engine: 'google' },
      // === REDDIT ===
      { label: 'Reddit Profile', template: 'site:reddit.com/user/{username}', engine: 'google' },
      { label: 'Reddit Comments', template: 'site:reddit.com/user/{username}/comments', engine: 'google' },
      { label: 'Reddit Posts', template: 'site:reddit.com/user/{username}/submitted', engine: 'google' },
      { label: 'Reddit Mentions', template: 'site:reddit.com "u/{username}"', engine: 'google' },
      { label: 'Reddit Name Search', template: 'site:reddit.com "{fullName}"', engine: 'google' },
      { label: 'Reddit Author', template: 'site:reddit.com author:{username}', engine: 'google' },
      // === SNAPCHAT ===
      { label: 'Snapchat Add', template: 'site:snapchat.com/add/{username}', engine: 'google' },
      { label: 'Snapchat Story', template: 'site:story.snapchat.com/{username}', engine: 'google' },
      { label: 'Snapchat Search', template: 'site:snapchat.com "{username}"', engine: 'google' },
      // === PINTEREST ===
      { label: 'Pinterest Profile', template: 'site:pinterest.com/{username}', engine: 'google' },
      { label: 'Pinterest Name', template: 'site:pinterest.com "{fullName}"', engine: 'google' },
      { label: 'Pinterest Boards', template: 'site:pinterest.com/{username}/boards', engine: 'google' },
      { label: 'Pinterest Pins', template: 'site:pinterest.com/pin/ "{username}"', engine: 'google' },
      // === TWITCH ===
      { label: 'Twitch Channel', template: 'site:twitch.tv/{username}', engine: 'google' },
      { label: 'Twitch Videos', template: 'site:twitch.tv/{username}/videos', engine: 'google' },
      { label: 'Twitch Clips', template: 'site:twitch.tv/{username}/clips', engine: 'google' },
      { label: 'Twitch About', template: 'site:twitch.tv/{username}/about', engine: 'google' },
      { label: 'TwitchTracker', template: 'site:twitchtracker.com/{username}', engine: 'google' },
      // === DISCORD ===
      { label: 'Discord User', template: '"{username}" site:discord.com', engine: 'google' },
      { label: 'Discord Server', template: 'site:discord.gg "{username}"', engine: 'google' },
      { label: 'Discord.me', template: 'site:discord.me "{username}"', engine: 'google' },
      { label: 'Disboard', template: 'site:disboard.org "{username}"', engine: 'google' },
      // === TELEGRAM ===
      { label: 'Telegram User', template: 'site:t.me/{username}', engine: 'google' },
      { label: 'Telegram Channel', template: 'site:t.me/s/{username}', engine: 'google' },
      { label: 'Telegram Search', template: '"{username}" site:t.me', engine: 'google' },
      // === MASTODON & FEDIVERSE ===
      { label: 'Mastodon Social', template: 'site:mastodon.social/@{username}', engine: 'google' },
      { label: 'Mastodon Search', template: '"{username}" site:mastodon.social OR site:mstdn.social', engine: 'google' },
      { label: 'Threads Profile', template: 'site:threads.net/@{username}', engine: 'google' },
      { label: 'Bluesky', template: 'site:bsky.app/profile/{username}', engine: 'google' },
      // === GITHUB & DEV ===
      { label: 'GitHub Profile', template: 'site:github.com/{username}', engine: 'google' },
      { label: 'GitHub Repos', template: 'site:github.com/{username}?tab=repositories', engine: 'google' },
      { label: 'GitHub Stars', template: 'site:github.com/{username}?tab=stars', engine: 'google' },
      { label: 'GitHub Gists', template: 'site:gist.github.com/{username}', engine: 'google' },
      { label: 'GitLab Profile', template: 'site:gitlab.com/{username}', engine: 'google' },
      { label: 'Dev.to Profile', template: 'site:dev.to/{username}', engine: 'google' },
      { label: 'Medium Profile', template: 'site:medium.com/@{username}', engine: 'google' },
      { label: 'Hashnode', template: 'site:hashnode.com/@{username}', engine: 'google' },
      // === OTHER PLATFORMS ===
      { label: 'Quora Profile', template: 'site:quora.com/profile/{username}', engine: 'google' },
      { label: 'Stack Overflow', template: 'site:stackoverflow.com/users "{username}"', engine: 'google' },
      { label: 'Linktree', template: 'site:linktr.ee/{username}', engine: 'google' },
      { label: 'About.me', template: 'site:about.me/{username}', engine: 'google' },
      { label: 'Gravatar', template: 'site:gravatar.com/"{username}"', engine: 'google' },
      { label: 'Keybase', template: 'site:keybase.io/{username}', engine: 'google' },
      { label: 'VK (Russian)', template: 'site:vk.com/{username}', engine: 'google' },
      { label: 'OK.ru (Russian)', template: 'site:ok.ru "{username}"', engine: 'google' },
      // === WAYBACK MACHINE ===
      { label: 'Wayback Twitter', template: 'site:web.archive.org/web/*/twitter.com/{username}', engine: 'google' },
      { label: 'Wayback Instagram', template: 'site:web.archive.org/web/*/instagram.com/{username}', engine: 'google' },
      { label: 'Wayback Facebook', template: 'site:web.archive.org/web/*/facebook.com/{username}', engine: 'google' },
      // === GITHUB SEARCH ===
      { label: 'GitHub User Search', template: 'user:{username}', engine: 'github' },
      { label: 'GitHub Fullname', template: 'fullname:"{fullName}"', engine: 'github' },
    ],
  },
  {
    id: 'email-intel',
    name: 'Email Intelligence',
    icon: '📧',
    description: 'Comprehensive email investigation and breach lookup',
    category: 'social',
    queries: [
      // === BASIC EMAIL SEARCH ===
      { label: 'Email Exact Match', template: '"{email}"', engine: 'google' },
      { label: 'Email Partial Match', template: 'intext:"{email}"', engine: 'google' },
      { label: 'Email in URL', template: 'inurl:"{email}"', engine: 'google' },
      { label: 'Email Domain All', template: '"@{domain}"', engine: 'google' },
      { label: 'Email Domain Indexed', template: 'site:{domain} "@{domain}"', engine: 'google' },
      // === BREACH & LEAK LOOKUPS ===
      { label: 'Pastebin Leaks', template: 'site:pastebin.com "{email}"', engine: 'google' },
      { label: 'Ghostbin Leaks', template: 'site:ghostbin.com "{email}"', engine: 'google' },
      { label: 'Paste.ee Leaks', template: 'site:paste.ee "{email}"', engine: 'google' },
      { label: 'Dpaste Leaks', template: 'site:dpaste.org "{email}"', engine: 'google' },
      { label: 'Hastebin Leaks', template: 'site:hastebin.com "{email}"', engine: 'google' },
      { label: 'Rentry Leaks', template: 'site:rentry.co "{email}"', engine: 'google' },
      { label: 'ControlC Leaks', template: 'site:controlc.com "{email}"', engine: 'google' },
      { label: 'JustPaste Leaks', template: 'site:justpaste.it "{email}"', engine: 'google' },
      { label: 'Leaked Databases', template: '"{email}" "leaked" OR "breach" OR "dump"', engine: 'google' },
      { label: 'Combo Lists', template: '"{email}" "combo" OR "combolist" OR ":"', engine: 'google' },
      { label: 'Dehashed Style', template: '"{email}" password OR hash', engine: 'google' },
      // === DOCUMENT METADATA ===
      { label: 'Email in PDFs', template: '"{email}" filetype:pdf', engine: 'google' },
      { label: 'Email in Word Docs', template: '"{email}" filetype:doc OR filetype:docx', engine: 'google' },
      { label: 'Email in Excel', template: '"{email}" filetype:xls OR filetype:xlsx', engine: 'google' },
      { label: 'Email in PowerPoint', template: '"{email}" filetype:ppt OR filetype:pptx', engine: 'google' },
      { label: 'Email in Text Files', template: '"{email}" filetype:txt', engine: 'google' },
      { label: 'Email in CSV', template: '"{email}" filetype:csv', engine: 'google' },
      { label: 'Email in XML', template: '"{email}" filetype:xml', engine: 'google' },
      { label: 'Email in Config', template: '"{email}" filetype:conf OR filetype:cfg OR filetype:ini', engine: 'google' },
      { label: 'Email in Logs', template: '"{email}" filetype:log', engine: 'google' },
      // === FORUM REGISTRATIONS ===
      { label: 'Forum Profile', template: '"{email}" profile OR member OR user', engine: 'google' },
      { label: 'vBulletin Forums', template: '"{email}" site:*.com/member.php', engine: 'google' },
      { label: 'phpBB Forums', template: '"{email}" "memberlist" OR "viewprofile"', engine: 'google' },
      { label: 'XenForo Forums', template: '"{email}" inurl:members/', engine: 'google' },
      { label: 'Discourse Forums', template: '"{email}" site:*.discourse.org OR inurl:/u/', engine: 'google' },
      { label: 'Forum Posts', template: '"{email}" "posted by" OR "author"', engine: 'google' },
      // === SOCIAL MEDIA EMAIL ===
      { label: 'Email on LinkedIn', template: 'site:linkedin.com "{email}"', engine: 'google' },
      { label: 'Email on Facebook', template: 'site:facebook.com "{email}"', engine: 'google' },
      { label: 'Email on Twitter', template: 'site:twitter.com "{email}"', engine: 'google' },
      { label: 'Email on GitHub', template: 'site:github.com "{email}"', engine: 'google' },
      { label: 'Email on Reddit', template: 'site:reddit.com "{email}"', engine: 'google' },
      // === PROFESSIONAL DIRECTORIES ===
      { label: 'Email in WHOIS', template: '"{email}" whois OR registrant', engine: 'google' },
      { label: 'Email in DNS', template: '"{email}" DNS OR nameserver OR SOA', engine: 'google' },
      { label: 'Email Press Releases', template: '"{email}" "press release" OR "media contact"', engine: 'google' },
      { label: 'Email in Jobs', template: '"{email}" "hiring" OR "careers" OR "apply"', engine: 'google' },
      { label: 'Email Conferences', template: '"{email}" "speaker" OR "conference" OR "presentation"', engine: 'google' },
      { label: 'Email Academic', template: '"{email}" site:edu OR site:ac.uk', engine: 'google' },
      { label: 'Email Government', template: '"{email}" site:gov OR site:mil', engine: 'google' },
      // === EMAIL PATTERN DISCOVERY ===
      { label: 'First.Last Pattern', template: '"@{domain}" "firstname.lastname"', engine: 'google' },
      { label: 'F.Last Pattern', template: '"@{domain}" intext:".@{domain}"', engine: 'google' },
      { label: 'FirstL Pattern', template: 'site:{domain} "@{domain}" -www', engine: 'google' },
      { label: 'Email Directory', template: 'site:{domain} "email" OR "contact" "directory"', engine: 'google' },
      { label: 'Staff Email List', template: 'site:{domain} "staff" "@{domain}"', engine: 'google' },
      { label: 'Contact Page Emails', template: 'site:{domain} intitle:contact "@{domain}"', engine: 'google' },
      { label: 'About Page Emails', template: 'site:{domain} intitle:about "@{domain}"', engine: 'google' },
      { label: 'Team Page Emails', template: 'site:{domain} intitle:team "@{domain}"', engine: 'google' },
      // === MAILING LISTS & NEWSLETTERS ===
      { label: 'Newsletter Signup', template: '"{email}" newsletter OR subscribe OR mailing', engine: 'google' },
      { label: 'Mailchimp Lists', template: '"{email}" site:mailchimp.com OR "campaign-archive"', engine: 'google' },
      { label: 'Google Groups', template: '"{email}" site:groups.google.com', engine: 'google' },
      { label: 'Yahoo Groups Archive', template: '"{email}" "Yahoo Groups" OR "yahoogroups"', engine: 'google' },
      { label: 'Mailing List Archive', template: '"{email}" "mailing list" OR "listserv"', engine: 'google' },
      // === CODE & TECHNICAL ===
      { label: 'Email in GitHub Code', template: '"{email}"', engine: 'github' },
      { label: 'Email in Commits', template: '"{email}" author-email:', engine: 'github' },
      { label: 'Email in Git Config', template: '"{email}" filename:.gitconfig', engine: 'github' },
      { label: 'Email npm Package', template: '"{email}" filename:package.json', engine: 'github' },
      { label: 'Email in README', template: '"{email}" filename:README', engine: 'github' },
      { label: 'Email Bug Reports', template: '"{email}" "bug" OR "issue" OR "ticket"', engine: 'google' },
      // === HISTORICAL & ARCHIVES ===
      { label: 'Wayback Email', template: '"{email}"', engine: 'wayback' },
      { label: 'Archive.org Email', template: 'site:web.archive.org "{email}"', engine: 'google' },
      { label: 'Cached Email Pages', template: 'cache:"{email}"', engine: 'google' },
      // === REPUTATION & VERIFICATION ===
      { label: 'Email Reputation VT', template: '{email}', engine: 'virustotal' },
      { label: 'Email Spam Lists', template: '"{email}" spam OR blacklist OR blocked', engine: 'google' },
      { label: 'Email Scam Reports', template: '"{email}" scam OR fraud OR phishing', engine: 'google' },
      // === ECOMMERCE & SERVICES ===
      { label: 'Email Reviews', template: '"{email}" review OR feedback', engine: 'google' },
      { label: 'Email Marketplace', template: '"{email}" site:ebay.com OR site:amazon.com', engine: 'google' },
      { label: 'Email Gig Economy', template: '"{email}" site:fiverr.com OR site:upwork.com', engine: 'google' },
    ],
  },
  {
    id: 'phone-intel',
    name: 'Phone Number Intelligence',
    icon: '📞',
    description: 'Reverse phone lookups, carrier identification, social media correlation, and phone-based OSINT',
    category: 'social',
    queries: [
      // === REVERSE PHONE LOOKUPS ===
      { label: 'Basic Phone Search', template: '"{phone}"', engine: 'google' },
      { label: 'Phone Whitepages', template: 'site:whitepages.com "{phone}"', engine: 'google' },
      { label: 'Phone TrueCaller', template: 'site:truecaller.com "{phone}"', engine: 'google' },
      { label: 'Phone Spokeo', template: 'site:spokeo.com "{phone}"', engine: 'google' },
      { label: 'Phone BeenVerified', template: 'site:beenverified.com "{phone}"', engine: 'google' },
      { label: 'Phone Intelius', template: 'site:intelius.com "{phone}"', engine: 'google' },
      { label: 'Phone AnyWho', template: 'site:anywho.com "{phone}"', engine: 'google' },
      { label: 'Phone USPhonebook', template: 'site:usphonebook.com "{phone}"', engine: 'google' },
      { label: 'Phone NumLookup', template: 'site:numlookup.com "{phone}"', engine: 'google' },
      { label: 'Phone CallerSmart', template: 'site:callersmart.com "{phone}"', engine: 'google' },
      { label: 'Phone WhoCalledMe', template: 'site:whocalledme.com "{phone}"', engine: 'google' },
      { label: 'Phone 800Notes', template: 'site:800notes.com "{phone}"', engine: 'google' },
      { label: 'Phone NumberGuru', template: 'site:numberguru.com "{phone}"', engine: 'google' },
      { label: 'Phone ZabaSearch', template: 'site:zabasearch.com "{phone}"', engine: 'google' },
      { label: 'Phone FastPeopleSearch', template: 'site:fastpeoplesearch.com "{phone}"', engine: 'google' },
      { label: 'Phone ThatsThem', template: 'site:thatsthem.com "{phone}"', engine: 'google' },
      { label: 'Phone Sync.me', template: 'site:sync.me "{phone}"', engine: 'google' },
      { label: 'Phone Pipl', template: 'site:pipl.com "{phone}"', engine: 'google' },
      
      // === CARRIER IDENTIFICATION ===
      { label: 'Carrier Lookup', template: '"{phone}" carrier OR provider', engine: 'google' },
      { label: 'Phone Type Check', template: '"{phone}" mobile OR landline OR voip', engine: 'google' },
      { label: 'FreeCarrierLookup', template: 'site:freecarrierlookup.com "{phone}"', engine: 'google' },
      { label: 'CarrierLookup', template: 'site:carrierlookup.com "{phone}"', engine: 'google' },
      { label: 'Phone Validator', template: 'site:phonevalidator.com "{phone}"', engine: 'google' },
      { label: 'Verizon Number', template: '"{phone}" verizon OR "verizon wireless"', engine: 'google' },
      { label: 'AT&T Number', template: '"{phone}" AT&T OR "at&t wireless"', engine: 'google' },
      { label: 'T-Mobile Number', template: '"{phone}" t-mobile OR tmobile', engine: 'google' },
      { label: 'Sprint Number', template: '"{phone}" sprint', engine: 'google' },
      { label: 'VoIP Detection', template: '"{phone}" voip OR "voice over ip" OR google OR textfree', engine: 'google' },
      { label: 'Twilio Number', template: '"{phone}" twilio', engine: 'google' },
      { label: 'Google Voice', template: '"{phone}" "google voice" OR googlevoice', engine: 'google' },
      
      // === SOCIAL MEDIA CORRELATION ===
      { label: 'Phone on Facebook', template: 'site:facebook.com "{phone}"', engine: 'google' },
      { label: 'Phone on LinkedIn', template: 'site:linkedin.com "{phone}"', engine: 'google' },
      { label: 'Phone on Twitter', template: 'site:twitter.com "{phone}"', engine: 'google' },
      { label: 'Phone on Instagram', template: 'site:instagram.com "{phone}"', engine: 'google' },
      { label: 'Phone on TikTok', template: 'site:tiktok.com "{phone}"', engine: 'google' },
      { label: 'Phone on WhatsApp', template: '"{phone}" whatsapp OR wa.me', engine: 'google' },
      { label: 'Phone on Telegram', template: '"{phone}" telegram OR t.me', engine: 'google' },
      { label: 'Phone on Signal', template: '"{phone}" signal messenger', engine: 'google' },
      { label: 'Phone on Viber', template: '"{phone}" viber', engine: 'google' },
      { label: 'Phone on Snapchat', template: '"{phone}" snapchat', engine: 'google' },
      { label: 'Phone on WeChat', template: '"{phone}" wechat', engine: 'google' },
      { label: 'Phone on Line', template: '"{phone}" "line app" OR line.me', engine: 'google' },
      
      // === BUSINESS & PROFESSIONAL ===
      { label: 'Phone Business Listing', template: '"{phone}" business OR company OR LLC OR Inc', engine: 'google' },
      { label: 'Phone Yellow Pages', template: 'site:yellowpages.com "{phone}"', engine: 'google' },
      { label: 'Phone Yelp', template: 'site:yelp.com "{phone}"', engine: 'google' },
      { label: 'Phone BBB', template: 'site:bbb.org "{phone}"', engine: 'google' },
      { label: 'Phone Google Maps', template: 'site:google.com/maps "{phone}"', engine: 'google' },
      { label: 'Phone Manta', template: 'site:manta.com "{phone}"', engine: 'google' },
      { label: 'Phone DnB', template: 'site:dnb.com "{phone}"', engine: 'google' },
      { label: 'Phone Crunchbase', template: 'site:crunchbase.com "{phone}"', engine: 'google' },
      { label: 'Phone ZoomInfo', template: 'site:zoominfo.com "{phone}"', engine: 'google' },
      { label: 'Phone Apollo', template: 'site:apollo.io "{phone}"', engine: 'google' },
      
      // === CLASSIFIEDS & MARKETPLACES ===
      { label: 'Phone Craigslist', template: 'site:craigslist.org "{phone}"', engine: 'google' },
      { label: 'Phone eBay', template: 'site:ebay.com "{phone}"', engine: 'google' },
      { label: 'Phone OfferUp', template: 'site:offerup.com "{phone}"', engine: 'google' },
      { label: 'Phone Letgo', template: 'site:letgo.com "{phone}"', engine: 'google' },
      { label: 'Phone Facebook Market', template: 'site:facebook.com/marketplace "{phone}"', engine: 'google' },
      { label: 'Phone Nextdoor', template: 'site:nextdoor.com "{phone}"', engine: 'google' },
      { label: 'Phone Zillow', template: 'site:zillow.com "{phone}"', engine: 'google' },
      { label: 'Phone Realtor', template: 'site:realtor.com "{phone}"', engine: 'google' },
      { label: 'Phone Trulia', template: 'site:trulia.com "{phone}"', engine: 'google' },
      
      // === DATING & SOCIAL APPS ===
      { label: 'Phone Dating Sites', template: '"{phone}" dating OR tinder OR bumble OR hinge', engine: 'google' },
      { label: 'Phone Match.com', template: 'site:match.com "{phone}"', engine: 'google' },
      { label: 'Phone OkCupid', template: 'site:okcupid.com "{phone}"', engine: 'google' },
      { label: 'Phone Plenty of Fish', template: 'site:pof.com "{phone}"', engine: 'google' },
      { label: 'Phone Zoosk', template: 'site:zoosk.com "{phone}"', engine: 'google' },
      
      // === SPAM & SCAM REPORTS ===
      { label: 'Phone Spam Reports', template: '"{phone}" spam OR scam OR fraud', engine: 'google' },
      { label: 'Phone CallerComplaints', template: 'site:callercomplaint.com "{phone}"', engine: 'google' },
      { label: 'Phone SpamCalls.net', template: 'site:spamcalls.net "{phone}"', engine: 'google' },
      { label: 'Phone RoboKiller', template: 'site:robokiller.com "{phone}"', engine: 'google' },
      { label: 'Phone Nomorobo', template: 'site:nomorobo.com "{phone}"', engine: 'google' },
      { label: 'Phone Hiya', template: 'site:hiya.com "{phone}"', engine: 'google' },
      { label: 'Phone Tellows', template: 'site:tellows.com "{phone}"', engine: 'google' },
      { label: 'Phone Mr. Number', template: 'site:mrnumber.com "{phone}"', engine: 'google' },
      { label: 'Phone ScamNumbers', template: 'site:scamnumbers.com "{phone}"', engine: 'google' },
      { label: 'Phone FTC Complaints', template: '"{phone}" site:ftc.gov OR "do not call"', engine: 'google' },
      
      // === FORMAT VARIATIONS ===
      { label: 'Phone Dashes Format', template: '"{phone}" OR "{phone}" -site:facebook.com', engine: 'google' },
      { label: 'Phone Dots Format', template: '"{phone}"', engine: 'google' },
      { label: 'Phone Parentheses', template: '"{phone}"', engine: 'google' },
      { label: 'Phone No Spaces', template: '"{phone}"', engine: 'google' },
      { label: 'Phone International', template: '"+1{phone}" OR "+{phone}"', engine: 'google' },
      
      // === DOCUMENTS & LEAKS ===
      { label: 'Phone in PDFs', template: '"{phone}" filetype:pdf', engine: 'google' },
      { label: 'Phone in Docs', template: '"{phone}" filetype:doc OR filetype:docx', engine: 'google' },
      { label: 'Phone in Spreadsheets', template: '"{phone}" filetype:xls OR filetype:xlsx OR filetype:csv', engine: 'google' },
      { label: 'Phone in Pastes', template: '"{phone}" site:pastebin.com OR site:paste.ee', engine: 'google' },
      { label: 'Phone GitHub', template: '"{phone}"', engine: 'github' },
      
      // === PUBLIC RECORDS ===
      { label: 'Phone Court Records', template: '"{phone}" court OR lawsuit OR case', engine: 'google' },
      { label: 'Phone Property Records', template: '"{phone}" property OR deed OR tax', engine: 'google' },
      { label: 'Phone Voter Records', template: '"{phone}" voter OR registration', engine: 'google' },
      { label: 'Phone License Records', template: '"{phone}" license OR permit OR registration', engine: 'google' },
      
      // === HISTORICAL ===
      { label: 'Wayback Phone', template: '"{phone}"', engine: 'wayback' },
      { label: 'Archive Phone', template: 'site:web.archive.org "{phone}"', engine: 'google' },
      
      // === REPUTATION ===
      { label: 'Phone VirusTotal', template: '{phone}', engine: 'virustotal' },
    ],
  },
  {
    id: 'username-osint',
    name: 'Username OSINT',
    icon: '🔍',
    description: 'Find the same username across 50+ platforms for cross-platform correlation',
    category: 'social',
    queries: [
      // === MAJOR SOCIAL MEDIA ===
      { label: 'Twitter/X', template: 'site:twitter.com/{username} OR site:x.com/{username}', engine: 'google' },
      { label: 'Instagram', template: 'site:instagram.com/{username}', engine: 'google' },
      { label: 'Facebook', template: 'site:facebook.com/{username}', engine: 'google' },
      { label: 'LinkedIn', template: 'site:linkedin.com/in/{username}', engine: 'google' },
      { label: 'TikTok', template: 'site:tiktok.com/@{username}', engine: 'google' },
      { label: 'YouTube', template: 'site:youtube.com/@{username} OR site:youtube.com/user/{username} OR site:youtube.com/c/{username}', engine: 'google' },
      { label: 'Pinterest', template: 'site:pinterest.com/{username}', engine: 'google' },
      { label: 'Snapchat', template: 'site:snapchat.com/add/{username}', engine: 'google' },
      { label: 'Tumblr', template: 'site:{username}.tumblr.com', engine: 'google' },
      { label: 'Reddit', template: 'site:reddit.com/user/{username}', engine: 'google' },
      
      // === DEVELOPER PLATFORMS ===
      { label: 'GitHub', template: 'user:{username}', engine: 'github' },
      { label: 'GitHub Profile', template: 'site:github.com/{username}', engine: 'google' },
      { label: 'GitLab', template: 'site:gitlab.com/{username}', engine: 'google' },
      { label: 'Bitbucket', template: 'site:bitbucket.org/{username}', engine: 'google' },
      { label: 'Stack Overflow', template: 'site:stackoverflow.com/users "{username}"', engine: 'google' },
      { label: 'Dev.to', template: 'site:dev.to/{username}', engine: 'google' },
      { label: 'Hashnode', template: 'site:hashnode.com/@{username}', engine: 'google' },
      { label: 'Medium', template: 'site:medium.com/@{username}', engine: 'google' },
      { label: 'CodePen', template: 'site:codepen.io/{username}', engine: 'google' },
      { label: 'JSFiddle', template: 'site:jsfiddle.net/user/{username}', engine: 'google' },
      { label: 'Replit', template: 'site:replit.com/@{username}', engine: 'google' },
      { label: 'Glitch', template: 'site:glitch.com/@{username}', engine: 'google' },
      { label: 'HackerRank', template: 'site:hackerrank.com/{username}', engine: 'google' },
      { label: 'LeetCode', template: 'site:leetcode.com/{username}', engine: 'google' },
      { label: 'Kaggle', template: 'site:kaggle.com/{username}', engine: 'google' },
      { label: 'HackerOne', template: 'site:hackerone.com/{username}', engine: 'google' },
      { label: 'Bugcrowd', template: 'site:bugcrowd.com/{username}', engine: 'google' },
      { label: 'npm', template: 'site:npmjs.com/~{username}', engine: 'google' },
      { label: 'PyPI', template: 'site:pypi.org/user/{username}', engine: 'google' },
      { label: 'RubyGems', template: 'site:rubygems.org/profiles/{username}', engine: 'google' },
      { label: 'Docker Hub', template: 'site:hub.docker.com/u/{username}', engine: 'google' },
      
      // === GAMING PLATFORMS ===
      { label: 'Steam', template: 'site:steamcommunity.com/id/{username}', engine: 'google' },
      { label: 'Xbox', template: 'site:xboxgamertag.com/search/{username}', engine: 'google' },
      { label: 'PSN (PlayStation)', template: 'site:psnprofiles.com/{username}', engine: 'google' },
      { label: 'Twitch', template: 'site:twitch.tv/{username}', engine: 'google' },
      { label: 'Discord', template: '"{username}" discord.gg OR discord server', engine: 'google' },
      { label: 'Epic Games', template: 'site:fortnitetracker.com/profile/all/{username}', engine: 'google' },
      { label: 'Roblox', template: 'site:roblox.com/users "{username}"', engine: 'google' },
      { label: 'Minecraft', template: 'site:namemc.com/profile/{username}', engine: 'google' },
      { label: 'League of Legends', template: 'site:op.gg/summoners "{username}"', engine: 'google' },
      { label: 'Chess.com', template: 'site:chess.com/member/{username}', engine: 'google' },
      { label: 'Lichess', template: 'site:lichess.org/@/{username}', engine: 'google' },
      { label: 'Speedrun.com', template: 'site:speedrun.com/user/{username}', engine: 'google' },
      { label: 'RetroAchievements', template: 'site:retroachievements.org/user/{username}', engine: 'google' },
      { label: 'Itch.io', template: 'site:{username}.itch.io', engine: 'google' },
      { label: 'GameJolt', template: 'site:gamejolt.com/@{username}', engine: 'google' },
      
      // === CREATIVE & DESIGN ===
      { label: 'Behance', template: 'site:behance.net/{username}', engine: 'google' },
      { label: 'Dribbble', template: 'site:dribbble.com/{username}', engine: 'google' },
      { label: 'DeviantArt', template: 'site:deviantart.com/{username}', engine: 'google' },
      { label: 'ArtStation', template: 'site:artstation.com/{username}', engine: 'google' },
      { label: 'Flickr', template: 'site:flickr.com/photos/{username}', engine: 'google' },
      { label: '500px', template: 'site:500px.com/{username}', engine: 'google' },
      { label: 'Unsplash', template: 'site:unsplash.com/@{username}', engine: 'google' },
      { label: 'Pexels', template: 'site:pexels.com/@{username}', engine: 'google' },
      { label: 'VSCO', template: 'site:vsco.co/{username}', engine: 'google' },
      { label: 'Figma', template: 'site:figma.com/@{username}', engine: 'google' },
      { label: 'Canva', template: 'site:canva.com/{username}', engine: 'google' },
      
      // === AUDIO & MUSIC ===
      { label: 'SoundCloud', template: 'site:soundcloud.com/{username}', engine: 'google' },
      { label: 'Spotify', template: 'site:open.spotify.com/user/{username}', engine: 'google' },
      { label: 'Last.fm', template: 'site:last.fm/user/{username}', engine: 'google' },
      { label: 'Bandcamp', template: 'site:{username}.bandcamp.com', engine: 'google' },
      { label: 'Mixcloud', template: 'site:mixcloud.com/{username}', engine: 'google' },
      { label: 'ReverbNation', template: 'site:reverbnation.com/{username}', engine: 'google' },
      { label: 'Deezer', template: 'site:deezer.com/profile/{username}', engine: 'google' },
      { label: 'Apple Music', template: 'site:music.apple.com "{username}"', engine: 'google' },
      
      // === VIDEO PLATFORMS ===
      { label: 'Vimeo', template: 'site:vimeo.com/{username}', engine: 'google' },
      { label: 'Dailymotion', template: 'site:dailymotion.com/{username}', engine: 'google' },
      { label: 'BitChute', template: 'site:bitchute.com/channel/{username}', engine: 'google' },
      { label: 'Rumble', template: 'site:rumble.com/user/{username}', engine: 'google' },
      { label: 'Odysee', template: 'site:odysee.com/@{username}', engine: 'google' },
      { label: 'PeerTube', template: 'site:*.peertube.* "@{username}"', engine: 'google' },
      
      // === FORUMS & COMMUNITIES ===
      { label: 'HackerNews', template: 'site:news.ycombinator.com/user?id={username}', engine: 'google' },
      { label: 'Quora', template: 'site:quora.com/profile/{username}', engine: 'google' },
      { label: 'ProductHunt', template: 'site:producthunt.com/@{username}', engine: 'google' },
      { label: 'IndieHackers', template: 'site:indiehackers.com/{username}', engine: 'google' },
      { label: 'Keybase', template: 'site:keybase.io/{username}', engine: 'google' },
      { label: 'About.me', template: 'site:about.me/{username}', engine: 'google' },
      { label: 'Linktree', template: 'site:linktr.ee/{username}', engine: 'google' },
      { label: 'Gravatar', template: 'site:gravatar.com/{username}', engine: 'google' },
      { label: 'Disqus', template: 'site:disqus.com/by/{username}', engine: 'google' },
      { label: 'Imgur', template: 'site:imgur.com/user/{username}', engine: 'google' },
      { label: 'Gfycat', template: 'site:gfycat.com/@{username}', engine: 'google' },
      { label: '9GAG', template: 'site:9gag.com/u/{username}', engine: 'google' },
      
      // === PROFESSIONAL & BUSINESS ===
      { label: 'AngelList', template: 'site:angel.co/u/{username}', engine: 'google' },
      { label: 'Crunchbase', template: 'site:crunchbase.com/person/{username}', engine: 'google' },
      { label: 'Slideshare', template: 'site:slideshare.net/{username}', engine: 'google' },
      { label: 'Speaker Deck', template: 'site:speakerdeck.com/{username}', engine: 'google' },
      { label: 'Prezi', template: 'site:prezi.com/user/{username}', engine: 'google' },
      { label: 'Scribd', template: 'site:scribd.com/{username}', engine: 'google' },
      { label: 'SlideServe', template: 'site:slideserve.com/{username}', engine: 'google' },
      
      // === FINANCE & TRADING ===
      { label: 'TradingView', template: 'site:tradingview.com/u/{username}', engine: 'google' },
      { label: 'Seeking Alpha', template: 'site:seekingalpha.com/user/{username}', engine: 'google' },
      { label: 'StockTwits', template: 'site:stocktwits.com/{username}', engine: 'google' },
      { label: 'Investopedia', template: 'site:investopedia.com/contributors "{username}"', engine: 'google' },
      
      // === BOOKING & TRAVEL ===
      { label: 'Airbnb', template: 'site:airbnb.com/users/{username}', engine: 'google' },
      { label: 'Couchsurfing', template: 'site:couchsurfing.com/people/{username}', engine: 'google' },
      { label: 'TripAdvisor', template: 'site:tripadvisor.com/members/{username}', engine: 'google' },
      
      // === DATING PROFILES ===
      { label: 'OkCupid', template: 'site:okcupid.com/profile/{username}', engine: 'google' },
      { label: 'PlentyOfFish', template: 'site:pof.com "{username}"', engine: 'google' },
      { label: 'Badoo', template: 'site:badoo.com/profile "{username}"', engine: 'google' },
      
      // === SHOPPING & REVIEWS ===
      { label: 'eBay', template: 'site:ebay.com/usr/{username}', engine: 'google' },
      { label: 'Etsy', template: 'site:etsy.com/shop/{username}', engine: 'google' },
      { label: 'Amazon', template: 'site:amazon.com/gp/profile "{username}"', engine: 'google' },
      { label: 'Fiverr', template: 'site:fiverr.com/{username}', engine: 'google' },
      { label: 'Upwork', template: 'site:upwork.com/freelancers/~{username}', engine: 'google' },
      { label: 'Patreon', template: 'site:patreon.com/{username}', engine: 'google' },
      { label: 'Ko-fi', template: 'site:ko-fi.com/{username}', engine: 'google' },
      { label: 'Buy Me a Coffee', template: 'site:buymeacoffee.com/{username}', engine: 'google' },
      { label: 'Gumroad', template: 'site:gumroad.com/{username}', engine: 'google' },
      
      // === GIG PLATFORMS ===
      { label: 'Freelancer', template: 'site:freelancer.com/u/{username}', engine: 'google' },
      { label: 'Guru', template: 'site:guru.com/freelancers/{username}', engine: 'google' },
      { label: 'PeoplePerHour', template: 'site:peopleperhour.com/freelancer/{username}', engine: 'google' },
      { label: 'Toptal', template: 'site:toptal.com/resume/{username}', engine: 'google' },
      
      // === BLOGGING PLATFORMS ===
      { label: 'WordPress', template: 'site:{username}.wordpress.com', engine: 'google' },
      { label: 'Blogger', template: 'site:{username}.blogspot.com', engine: 'google' },
      { label: 'Ghost', template: 'site:{username}.ghost.io', engine: 'google' },
      { label: 'Substack', template: 'site:{username}.substack.com', engine: 'google' },
      { label: 'Wix', template: 'site:{username}.wixsite.com', engine: 'google' },
      { label: 'Weebly', template: 'site:{username}.weebly.com', engine: 'google' },
      { label: 'Carrd', template: 'site:{username}.carrd.co', engine: 'google' },
      
      // === MESSENGER & CHAT ===
      { label: 'Telegram', template: '"{username}" t.me OR telegram', engine: 'google' },
      { label: 'Skype', template: 'site:skype.com "{username}"', engine: 'google' },
      { label: 'Wire', template: 'site:wire.com "@{username}"', engine: 'google' },
      
      // === WAYBACK & HISTORICAL ===
      { label: 'Wayback Username', template: '{username}', engine: 'wayback' },
      { label: 'Archive.org Username', template: 'site:web.archive.org "{username}"', engine: 'google' },
      
      // === CATCH-ALL SEARCHES ===
      { label: 'Username All Sites', template: '"{username}" -site:facebook.com -site:twitter.com', engine: 'google' },
      { label: 'Username Profile Pages', template: '"{username}" inurl:profile OR inurl:user OR inurl:member', engine: 'google' },
      { label: 'Username + About', template: '"{username}" "about me" OR bio OR profile', engine: 'google' },
    ],
  },
  {
    id: 'darkweb-surface',
    name: 'Dark Web Surface',
    icon: '🕵️',
    description: 'Paste sites, leaked databases, indexed forums, and dark web surface searches',
    category: 'credentials',
    queries: [
      // === MOST TARGETED (Multiple Fields) ===
      { label: 'Full Breach Search', template: '"{email}" "{domain}" "{company}" breach OR leaked', engine: 'google' },
      { label: 'Email + Domain Breach', template: '"{email}" "{domain}" breach OR dump OR leaked', engine: 'google' },
      { label: 'Company + Domain Breach', template: '"{company}" "{domain}" breach OR hacked OR leaked', engine: 'google' },
      { label: 'Email + Username Leak', template: '"{email}" "{username}" leaked OR breach OR dump', engine: 'google' },
      { label: 'Company + Email Breach', template: '"{company}" "{email}" breach OR leaked', engine: 'google' },
      { label: 'Domain + Username Leak', template: '"{domain}" "{username}" breach OR leaked OR credentials', engine: 'google' },
      { label: 'Full Identity Paste', template: '"{email}" "{username}" site:pastebin.com OR site:paste.ee', engine: 'google' },
      { label: 'Company Domain Paste', template: '"{company}" "{domain}" site:pastebin.com OR site:ghostbin.com', engine: 'google' },
      { label: 'Email Domain Stealer', template: '"{email}" "{domain}" stealer OR infostealer OR logs', engine: 'google' },
      { label: 'Company Ransomware', template: '"{company}" "{domain}" ransomware OR encrypted OR leak site', engine: 'google' },
      
      // === PASTE SITES ===
      { label: 'Pastebin', template: 'site:pastebin.com "{keyword}"', engine: 'google' },
      { label: 'Pastebin User', template: 'site:pastebin.com/u/ "{username}"', engine: 'google' },
      { label: 'Ghostbin', template: 'site:ghostbin.com "{keyword}"', engine: 'google' },
      { label: 'Paste.ee', template: 'site:paste.ee "{keyword}"', engine: 'google' },
      { label: 'JustPaste.it', template: 'site:justpaste.it "{keyword}"', engine: 'google' },
      { label: 'ControlC', template: 'site:controlc.com "{keyword}"', engine: 'google' },
      { label: 'Hastebin', template: 'site:hastebin.com "{keyword}"', engine: 'google' },
      { label: 'PasteBin.pl', template: 'site:pastebin.pl "{keyword}"', engine: 'google' },
      { label: 'Dpaste', template: 'site:dpaste.com "{keyword}"', engine: 'google' },
      { label: 'Ideone Paste', template: 'site:ideone.com "{keyword}"', engine: 'google' },
      { label: 'Rentry', template: 'site:rentry.co "{keyword}"', engine: 'google' },
      { label: 'Paste2', template: 'site:paste2.org "{keyword}"', engine: 'google' },
      { label: 'Slexy', template: 'site:slexy.org "{keyword}"', engine: 'google' },
      { label: 'Codepad', template: 'site:codepad.org "{keyword}"', engine: 'google' },
      { label: 'Termbin', template: 'site:termbin.com "{keyword}"', engine: 'google' },
      { label: 'Mozilla Pastebin', template: 'site:pastebin.mozilla.org "{keyword}"', engine: 'google' },
      { label: 'GitHub Gist', template: 'site:gist.github.com "{keyword}"', engine: 'google' },
      { label: 'GitLab Snippets', template: 'site:gitlab.com/snippets "{keyword}"', engine: 'google' },
      
      // === EMAIL BREACH LOOKUPS ===
      { label: 'Email in Pastes', template: '"{email}" site:pastebin.com OR site:paste.ee OR site:ghostbin.com', engine: 'google' },
      { label: 'Email Breach Google', template: '"{email}" breach OR leaked OR dump OR hacked', engine: 'google' },
      { label: 'Email Combo Lists', template: '"{email}" combo OR combolist OR "email:pass"', engine: 'google' },
      { label: 'Email Database Leak', template: '"{email}" database leak OR dump', engine: 'google' },
      { label: 'Email Dehashed Ref', template: '"{email}" dehashed OR "have i been pwned"', engine: 'google' },
      
      // === DOMAIN/COMPANY BREACH SEARCHES ===
      { label: 'Domain Breach', template: '"{domain}" breach OR leaked OR hacked', engine: 'google' },
      { label: 'Domain Data Dump', template: '"{domain}" dump OR database leak', engine: 'google' },
      { label: 'Domain Credentials', template: '"{domain}" credentials OR passwords leaked', engine: 'google' },
      { label: 'Company Breach News', template: '"{company}" breach OR "data leak" OR hacked', engine: 'google' },
      { label: 'Domain in Pastes', template: '"{domain}" site:pastebin.com OR site:paste.ee', engine: 'google' },
      
      // === USERNAME BREACH SEARCHES ===
      { label: 'Username in Pastes', template: '"{username}" site:pastebin.com OR site:ghostbin.com', engine: 'google' },
      { label: 'Username Leaked', template: '"{username}" leaked OR breach OR dump', engine: 'google' },
      { label: 'Username Credentials', template: '"{username}" password OR credentials', engine: 'google' },
      
      // === INDEXED FORUM SEARCHES (Surface Web Indexes of Dark Web) ===
      { label: 'Raid Forums Archive', template: '"{keyword}" "raidforums" OR "raid forums"', engine: 'google' },
      { label: 'BreachForums Ref', template: '"{keyword}" "breachforums" OR "breached.to"', engine: 'google' },
      { label: 'LeakBase Ref', template: '"{keyword}" leakbase OR "leak base"', engine: 'google' },
      { label: 'Nulled.to Ref', template: '"{keyword}" "nulled.to" OR nulled', engine: 'google' },
      { label: 'Cracked.to Ref', template: '"{keyword}" "cracked.to" OR cracked', engine: 'google' },
      { label: 'OGUsers Ref', template: '"{keyword}" ogusers OR "og users"', engine: 'google' },
      { label: 'Hackforums Ref', template: '"{keyword}" hackforums OR "hack forums"', engine: 'google' },
      { label: 'Exploit.in Ref', template: '"{keyword}" "exploit.in"', engine: 'google' },
      { label: 'XSS.is Ref', template: '"{keyword}" "xss.is"', engine: 'google' },
      { label: 'LOLZ Guru Ref', template: '"{keyword}" "lolz.guru" OR zelenka', engine: 'google' },
      { label: 'Antichat Ref', template: '"{keyword}" antichat', engine: 'google' },
      { label: 'V3rmillion Ref', template: '"{keyword}" v3rmillion', engine: 'google' },
      { label: 'Sinister.ly Ref', template: '"{keyword}" sinister.ly', engine: 'google' },
      { label: 'BlackHatWorld Ref', template: '"{keyword}" blackhatworld', engine: 'google' },
      { label: 'MPGHack Ref', template: '"{keyword}" mpgh OR "multiplayer game hacking"', engine: 'google' },
      
      // === DARK WEB INDEXES (Surface Web) ===
      { label: 'Ahmia Index', template: 'site:ahmia.fi "{keyword}"', engine: 'google' },
      { label: 'Dark.fail Mirror', template: '"{keyword}" site:dark.fail', engine: 'google' },
      { label: 'DarknetLive', template: 'site:darknetlive.com "{keyword}"', engine: 'google' },
      { label: 'DarkWebNews', template: '"{keyword}" "dark web" news OR marketplace', engine: 'google' },
      { label: 'Onion Links Ref', template: '"{keyword}" .onion list OR directory', engine: 'google' },
      { label: 'Hidden Wiki Ref', template: '"{keyword}" "hidden wiki"', engine: 'google' },
      
      // === RANSOMWARE & DATA LEAKS ===
      { label: 'Ransomware Blog Ref', template: '"{company}" ransomware OR "data leak site"', engine: 'google' },
      { label: 'LockBit Leak Ref', template: '"{company}" lockbit OR "lock bit"', engine: 'google' },
      { label: 'ALPHV/BlackCat Ref', template: '"{company}" alphv OR blackcat ransomware', engine: 'google' },
      { label: 'Cl0p Leak Ref', template: '"{company}" cl0p OR clop ransomware', engine: 'google' },
      { label: 'Ransomware News', template: '"{company}" ransomware attack OR encrypted', engine: 'google' },
      { label: 'RansomWatch Ref', template: 'site:ransomwatch.telemetry.ltd "{company}"', engine: 'google' },
      
      // === TELEGRAM LEAK CHANNELS ===
      { label: 'Telegram Leaks', template: '"{keyword}" telegram leak OR t.me', engine: 'google' },
      { label: 'Telegram Breach', template: '"{keyword}" telegram breach OR dump', engine: 'google' },
      { label: 'Telegram Combolist', template: '"{keyword}" telegram combo OR combolist', engine: 'google' },
      { label: 'Telegram Data', template: '"{domain}" telegram data OR database', engine: 'google' },
      
      // === LEAKED DATABASES REFERENCES ===
      { label: 'Database Dump', template: '"{keyword}" database dump OR "db dump"', engine: 'google' },
      { label: 'SQL Dump', template: '"{keyword}" sql dump OR ".sql" leak', engine: 'google' },
      { label: 'MongoDB Leak', template: '"{keyword}" mongodb leak OR exposed', engine: 'google' },
      { label: 'Elasticsearch Leak', template: '"{keyword}" elasticsearch leak OR exposed', engine: 'google' },
      { label: 'S3 Bucket Leak', template: '"{keyword}" s3 bucket leak OR exposed', engine: 'google' },
      { label: 'Data Exposure', template: '"{keyword}" data exposed OR misconfigured', engine: 'google' },
      
      // === CREDENTIAL DUMP PATTERNS ===
      { label: 'Combo Pattern', template: '"{domain}" "email:password" OR "user:pass"', engine: 'google' },
      { label: 'Hash Dump', template: '"{domain}" hash OR hashes leaked', engine: 'google' },
      { label: 'Plaintext Creds', template: '"{domain}" plaintext credentials OR passwords', engine: 'google' },
      { label: 'Password List', template: '"{domain}" "password list" OR wordlist', engine: 'google' },
      
      // === STEALER LOGS REFERENCES ===
      { label: 'Stealer Logs', template: '"{domain}" stealer logs OR "info stealer"', engine: 'google' },
      { label: 'RedLine Stealer', template: '"{domain}" redline stealer OR logs', engine: 'google' },
      { label: 'Raccoon Stealer', template: '"{domain}" raccoon stealer OR logs', engine: 'google' },
      { label: 'Vidar Stealer', template: '"{domain}" vidar stealer OR logs', engine: 'google' },
      { label: 'Genesis Market Ref', template: '"{domain}" genesis market OR "genesis store"', engine: 'google' },
      { label: 'Russian Market Ref', template: '"{domain}" "russian market" OR russianmarket', engine: 'google' },
      { label: '2easy Shop Ref', template: '"{domain}" 2easy shop OR logs', engine: 'google' },
      
      // === GITHUB LEAK SEARCHES ===
      { label: 'GitHub Secrets', template: '"{domain}" password OR secret OR api_key', engine: 'github' },
      { label: 'GitHub Credentials', template: '"{domain}" credentials OR token', engine: 'github' },
      { label: 'GitHub Leaked Keys', template: '"{domain}" private_key OR aws_secret', engine: 'github' },
      { label: 'GitHub Config Leaks', template: '"{domain}" filename:.env OR filename:config', engine: 'github' },
      
      // === VIRUSTOTAL LOOKUPS ===
      { label: 'Domain VT Rep', template: '{domain}', engine: 'virustotal' },
      { label: 'Email VT Rep', template: '{email}', engine: 'virustotal' },
      
      // === HISTORICAL/ARCHIVE ===
      { label: 'Wayback Pastes', template: 'pastebin.com/{keyword}', engine: 'wayback' },
      { label: 'Archive Breach News', template: '"{keyword}" breach OR leak', engine: 'wayback' },
      
      // === NEWS & REPORTS ===
      { label: 'Breach News', template: '"{company}" breach news OR reported', engine: 'google' },
      { label: 'Security Incident', template: '"{company}" security incident OR "data breach"', engine: 'google' },
      { label: 'HaveIBeenPwned Ref', template: '"{domain}" haveibeenpwned OR "have i been pwned"', engine: 'google' },
      { label: 'DataBreaches.net', template: 'site:databreaches.net "{company}"', engine: 'google' },
      { label: 'BleepingComputer', template: 'site:bleepingcomputer.com "{company}" breach', engine: 'google' },
      { label: 'ThreatPost', template: 'site:threatpost.com "{company}" breach', engine: 'google' },
      { label: 'SecurityWeek', template: 'site:securityweek.com "{company}" breach', engine: 'google' },
      { label: 'TheHackerNews', template: 'site:thehackernews.com "{company}" breach', engine: 'google' },
      { label: 'KrebsOnSecurity', template: 'site:krebsonsecurity.com "{company}"', engine: 'google' },
    ],
  },

  // === VULNERABILITY ===
  {
    id: 'vuln-scan',
    name: 'Vulnerability Scan',
    icon: '🐛',
    description: 'Comprehensive vulnerability discovery with CVE databases, PoC searches, and exploit resources',
    category: 'vulnerability',
    queries: [
      // === MOST TARGETED (Multiple Fields) ===
      { label: 'CVE + Tech + Domain', template: '"{cveId}" "{technology}" site:{domain}', engine: 'google' },
      { label: 'CVE + Product + Domain', template: '"{cveId}" "{productName}" "{domain}"', engine: 'google' },
      { label: 'CVE + Tech + Product', template: '"{cveId}" "{technology}" "{productName}"', engine: 'google' },
      { label: 'Tech + Product Vulns', template: '"{technology}" "{productName}" CVE OR vulnerability OR exploit', engine: 'google' },
      { label: 'CVE Affects Domain', template: '"{cveId}" "{domain}" affected OR vulnerable', engine: 'google' },
      { label: 'Domain Tech CVE', template: 'site:{domain} "{technology}" CVE OR vulnerability', engine: 'google' },
      { label: 'Shodan CVE + Domain', template: 'hostname:{domain} vuln:{cveId}', engine: 'shodan' },
      { label: 'Shodan Tech + Domain Vuln', template: 'hostname:{domain} product:"{technology}" vuln:', engine: 'shodan' },
      { label: 'GitHub CVE + Tech PoC', template: '{cveId} "{technology}" poc OR exploit', engine: 'github' },
      { label: 'GitHub CVE + Product', template: '{cveId} "{productName}"', engine: 'github' },
      { label: 'CVE + IP Affected', template: '"{cveId}" "{ipAddress}"', engine: 'google' },
      { label: 'Shodan IP + CVE', template: 'ip:{ipAddress} vuln:{cveId}', engine: 'shodan' },
      
      // === CVE DATABASE SEARCHES ===
      { label: 'CVE Google Search', template: '{cveId}', engine: 'google' },
      { label: 'NVD CVE Lookup', template: 'site:nvd.nist.gov "{cveId}"', engine: 'google' },
      { label: 'MITRE CVE', template: 'site:cve.mitre.org "{cveId}"', engine: 'google' },
      { label: 'CVE Details', template: 'site:cvedetails.com "{cveId}"', engine: 'google' },
      { label: 'Vulners CVE', template: 'site:vulners.com "{cveId}"', engine: 'google' },
      { label: 'VulnDB', template: 'site:vulndb.cyberriskanalytics.com "{cveId}"', engine: 'google' },
      { label: 'Snyk Vuln DB', template: 'site:snyk.io/vuln "{cveId}"', engine: 'google' },
      { label: 'SecurityFocus', template: 'site:securityfocus.com "{cveId}"', engine: 'google' },
      { label: 'Rapid7 Vulns', template: 'site:rapid7.com "{cveId}"', engine: 'google' },
      { label: 'Tenable CVE', template: 'site:tenable.com "{cveId}"', engine: 'google' },
      { label: 'AttackerKB', template: 'site:attackerkb.com "{cveId}"', engine: 'google' },
      { label: 'VulnCheck', template: 'site:vulncheck.com "{cveId}"', engine: 'google' },
      { label: 'OpenCVE', template: 'site:opencve.io "{cveId}"', engine: 'google' },
      { label: 'CIRCL CVE', template: 'site:cve.circl.lu "{cveId}"', engine: 'google' },
      
      // === EXPLOIT DATABASES ===
      { label: 'Exploit-DB', template: 'site:exploit-db.com "{cveId}"', engine: 'google' },
      { label: 'Exploit-DB Tech', template: 'site:exploit-db.com "{technology}"', engine: 'google' },
      { label: 'Exploit-DB Product', template: 'site:exploit-db.com "{productName}"', engine: 'google' },
      { label: 'PacketStorm', template: 'site:packetstormsecurity.com "{cveId}"', engine: 'google' },
      { label: 'PacketStorm Tech', template: 'site:packetstormsecurity.com "{technology}"', engine: 'google' },
      { label: '0day.today', template: 'site:0day.today "{cveId}"', engine: 'google' },
      { label: 'Sploitus', template: 'site:sploitus.com "{cveId}"', engine: 'google' },
      { label: 'Vulners Exploits', template: 'site:vulners.com "{cveId}" exploit', engine: 'google' },
      { label: 'Rapid7 Modules', template: 'site:rapid7.com/db "{cveId}"', engine: 'google' },
      { label: 'ExploitAlert', template: 'site:exploitalert.com "{cveId}"', engine: 'google' },
      { label: 'CXSecurity', template: 'site:cxsecurity.com "{cveId}"', engine: 'google' },
      { label: 'VulnHub', template: 'site:vulnhub.com "{cveId}" OR "{technology}"', engine: 'google' },
      
      // === PROOF OF CONCEPT (PoC) SEARCHES ===
      { label: 'GitHub PoC', template: '{cveId} poc OR exploit OR proof of concept', engine: 'github' },
      { label: 'GitHub CVE Repo', template: '{cveId} in:name,description', engine: 'github' },
      { label: 'GitHub Exploit Code', template: '{cveId} exploit filename:.py OR filename:.rb OR filename:.go', engine: 'github' },
      { label: 'PoC in Exp Repo', template: 'repo:offensive-security/exploitdb "{cveId}"', engine: 'github' },
      { label: 'Nuclei Templates', template: '{cveId} repo:projectdiscovery/nuclei-templates', engine: 'github' },
      { label: 'PoC Google', template: '"{cveId}" proof of concept OR poc OR exploit', engine: 'google' },
      { label: 'PoC Python', template: '"{cveId}" exploit python OR .py', engine: 'google' },
      { label: 'PoC Metasploit', template: '"{cveId}" metasploit module', engine: 'google' },
      { label: 'PoC Nmap Script', template: '"{cveId}" nmap script OR nse', engine: 'google' },
      { label: 'CVE PoC Repos', template: '"{cveId}" site:github.com "CVE-" poc', engine: 'google' },
      { label: 'ExploitDB Mirror', template: '"{cveId}" site:github.com/offensive-security', engine: 'google' },
      
      // === SHODAN VULNERABILITY SEARCHES ===
      { label: 'Shodan CVE', template: 'vuln:{cveId}', engine: 'shodan' },
      { label: 'Shodan Domain Vulns', template: 'hostname:{domain} vuln:', engine: 'shodan' },
      { label: 'Shodan Tech Vulns', template: 'product:"{technology}" vuln:', engine: 'shodan' },
      { label: 'Shodan Has Vuln', template: 'hostname:{domain} has_vuln:true', engine: 'shodan' },
      { label: 'Shodan Critical', template: 'vuln:{cveId} port:443,80,22,21,3389', engine: 'shodan' },
      { label: 'Shodan IP Vulns', template: 'ip:{ipAddress} vuln:', engine: 'shodan' },
      
      // === CENSYS VULNERABILITY SEARCHES ===
      { label: 'Censys CVE', template: 'services.software.cpe: {cveId}', engine: 'censys' },
      { label: 'Censys Domain', template: '{domain}', engine: 'censys' },
      
      // === TECHNOLOGY/PRODUCT VULNERABILITIES ===
      { label: 'Tech CVE Search', template: '"{technology}" CVE OR vulnerability', engine: 'google' },
      { label: 'Product CVE Search', template: '"{productName}" CVE OR vulnerability', engine: 'google' },
      { label: 'Tech Exploit', template: '"{technology}" exploit OR remote code execution', engine: 'google' },
      { label: 'Product Exploit', template: '"{productName}" exploit OR RCE', engine: 'google' },
      { label: 'Tech Advisory', template: '"{technology}" security advisory', engine: 'google' },
      { label: 'Product Advisory', template: '"{productName}" security advisory OR bulletin', engine: 'google' },
      { label: 'Tech NVD', template: 'site:nvd.nist.gov "{technology}"', engine: 'google' },
      { label: 'Product NVD', template: 'site:nvd.nist.gov "{productName}"', engine: 'google' },
      
      // === VENDOR SECURITY ADVISORIES ===
      { label: 'Microsoft Advisory', template: 'site:msrc.microsoft.com "{cveId}" OR "{productName}"', engine: 'google' },
      { label: 'Adobe Advisory', template: 'site:helpx.adobe.com/security "{cveId}"', engine: 'google' },
      { label: 'Oracle Advisory', template: 'site:oracle.com/security-alerts "{cveId}"', engine: 'google' },
      { label: 'Cisco Advisory', template: 'site:tools.cisco.com/security "{cveId}"', engine: 'google' },
      { label: 'VMware Advisory', template: 'site:vmware.com/security/advisories "{cveId}"', engine: 'google' },
      { label: 'Apache Advisory', template: 'site:apache.org/security "{cveId}"', engine: 'google' },
      { label: 'Red Hat Advisory', template: 'site:access.redhat.com/security "{cveId}"', engine: 'google' },
      { label: 'Ubuntu Advisory', template: 'site:ubuntu.com/security "{cveId}"', engine: 'google' },
      { label: 'Debian Advisory', template: 'site:security-tracker.debian.org "{cveId}"', engine: 'google' },
      { label: 'AWS Advisory', template: 'site:aws.amazon.com/security "{cveId}"', engine: 'google' },
      { label: 'Google Advisory', template: 'site:cloud.google.com/security "{cveId}"', engine: 'google' },
      
      // === SECURITY NEWS & ANALYSIS ===
      { label: 'TheHackerNews CVE', template: 'site:thehackernews.com "{cveId}"', engine: 'google' },
      { label: 'BleepingComputer CVE', template: 'site:bleepingcomputer.com "{cveId}"', engine: 'google' },
      { label: 'SecurityWeek CVE', template: 'site:securityweek.com "{cveId}"', engine: 'google' },
      { label: 'ThreatPost CVE', template: 'site:threatpost.com "{cveId}"', engine: 'google' },
      { label: 'DarkReading CVE', template: 'site:darkreading.com "{cveId}"', engine: 'google' },
      { label: 'Ars Technica CVE', template: 'site:arstechnica.com "{cveId}"', engine: 'google' },
      { label: 'ZDNet CVE', template: 'site:zdnet.com "{cveId}"', engine: 'google' },
      { label: 'SC Magazine CVE', template: 'site:scmagazine.com "{cveId}"', engine: 'google' },
      
      // === RESEARCH & WRITEUPS ===
      { label: 'CVE Writeup', template: '"{cveId}" writeup OR write-up OR analysis', engine: 'google' },
      { label: 'CVE Blog Post', template: '"{cveId}" blog post OR technical analysis', engine: 'google' },
      { label: 'CVE Research', template: '"{cveId}" research OR disclosure', engine: 'google' },
      { label: 'CVE Deep Dive', template: '"{cveId}" "deep dive" OR "technical deep"', engine: 'google' },
      { label: 'HackerOne Reports', template: 'site:hackerone.com/reports "{cveId}"', engine: 'google' },
      { label: 'Bugcrowd', template: 'site:bugcrowd.com "{cveId}"', engine: 'google' },
      { label: 'Project Zero', template: 'site:googleprojectzero.blogspot.com "{cveId}"', engine: 'google' },
      { label: 'ZDI Advisory', template: 'site:zerodayinitiative.com "{cveId}"', engine: 'google' },
      { label: 'Full Disclosure', template: 'site:seclists.org/fulldisclosure "{cveId}"', engine: 'google' },
      { label: 'OSS Security', template: 'site:openwall.com/lists/oss-security "{cveId}"', engine: 'google' },
      
      // === EXPLOITATION FRAMEWORKS ===
      { label: 'Metasploit Module', template: '"{cveId}" metasploit', engine: 'google' },
      { label: 'MSF GitHub', template: '{cveId} repo:rapid7/metasploit-framework', engine: 'github' },
      { label: 'Cobalt Strike', template: '"{cveId}" "cobalt strike" OR beacon', engine: 'google' },
      { label: 'Empire Module', template: '"{cveId}" empire powershell', engine: 'google' },
      { label: 'Sliver C2', template: '"{cveId}" sliver', engine: 'google' },
      
      // === PATCH & MITIGATION ===
      { label: 'CVE Patch', template: '"{cveId}" patch OR fix OR update', engine: 'google' },
      { label: 'CVE Mitigation', template: '"{cveId}" mitigation OR workaround', engine: 'google' },
      { label: 'CVE Remediation', template: '"{cveId}" remediation OR "how to fix"', engine: 'google' },
      { label: 'CVE IOCs', template: '"{cveId}" IOC OR "indicator of compromise"', engine: 'google' },
      { label: 'YARA Rules', template: '"{cveId}" YARA rule', engine: 'google' },
      { label: 'Sigma Rules', template: '"{cveId}" sigma rule detection', engine: 'google' },
      
      // === VIRUSTOTAL ===
      { label: 'CVE VT Search', template: '{cveId}', engine: 'virustotal' },
      
      // === HISTORICAL/WAYBACK ===
      { label: 'Wayback CVE', template: '{cveId}', engine: 'wayback' },
      { label: 'Archive CVE Info', template: 'site:web.archive.org "{cveId}"', engine: 'google' },
      
      // === SOCIAL DISCUSSION ===
      { label: 'Reddit CVE', template: 'site:reddit.com "{cveId}"', engine: 'google' },
      { label: 'HackerNews CVE', template: 'site:news.ycombinator.com "{cveId}"', engine: 'google' },
      { label: 'Twitter CVE', template: 'site:twitter.com "{cveId}"', engine: 'google' },
      { label: 'Mastodon CVE', template: '"{cveId}" site:infosec.exchange OR site:mastodon.social', engine: 'google' },
    ],
  },
  {
    id: 'error-debug',
    name: 'Error & Debug Info',
    icon: '⚠️',
    description: 'Find exposed error messages and debug info',
    category: 'vulnerability',
    queries: [
      { label: 'PHP Errors', template: 'site:{domain} "Fatal error" OR "Parse error" OR "Warning:"', engine: 'google' },
      { label: 'Stack Traces', template: 'site:{domain} "stack trace" OR "Traceback"', engine: 'google' },
      { label: 'SQL Errors', template: 'site:{domain} "SQL syntax" OR "mysql_fetch" OR "ORA-"', engine: 'google' },
      { label: 'ASP.NET Errors', template: 'site:{domain} "Server Error in" OR "Runtime Error"', engine: 'google' },
      { label: 'Debug Mode', template: 'site:{domain} "DEBUG = True" OR "debug mode"', engine: 'google' },
      { label: 'Error Logs', template: 'site:{domain} filetype:log error', engine: 'google' },
      { label: 'Exception Details', template: 'site:{domain} "Exception" "at line"', engine: 'google' },
      { label: 'phpinfo()', template: 'site:{domain} "phpinfo()" OR intitle:"phpinfo()"', engine: 'google' },
    ],
  },
  {
    id: 'login-panels',
    name: 'Login & Admin Panels',
    icon: '🚪',
    description: 'Discover admin panels and login pages',
    category: 'vulnerability',
    queries: [
      { label: 'Admin Pages', template: 'site:{domain} inurl:admin OR inurl:administrator', engine: 'google' },
      { label: 'Login Pages', template: 'site:{domain} inurl:login OR inurl:signin OR inurl:auth', engine: 'google' },
      { label: 'Dashboard', template: 'site:{domain} inurl:dashboard OR inurl:portal', engine: 'google' },
      { label: 'CPanel', template: 'site:{domain} inurl:cpanel OR inurl:2082 OR inurl:2083', engine: 'google' },
      { label: 'phpMyAdmin', template: 'site:{domain} inurl:phpmyadmin', engine: 'google' },
      { label: 'Webmail', template: 'site:{domain} inurl:webmail OR inurl:mail', engine: 'google' },
      { label: 'WordPress Admin', template: 'site:{domain} inurl:wp-admin OR inurl:wp-login', engine: 'google' },
      { label: 'Control Panels', template: 'hostname:{domain} http.title:"login" OR http.title:"admin"', engine: 'shodan' },
    ],
  },
  {
    id: 'sensitive-exposure',
    name: 'Sensitive Data Exposure',
    icon: '🔓',
    description: 'Find exposed sensitive information',
    category: 'vulnerability',
    queries: [
      { label: 'SSN Patterns', template: 'site:{domain} "social security" OR SSN', engine: 'google' },
      { label: 'Credit Cards', template: 'site:{domain} "credit card" OR "card number"', engine: 'google' },
      { label: 'Passwords', template: 'site:{domain} password filetype:txt OR filetype:csv', engine: 'google' },
      { label: 'Private Docs', template: 'site:{domain} confidential OR internal OR private', engine: 'google' },
      { label: 'API Docs', template: 'site:{domain} "API key" OR "api documentation" inurl:docs', engine: 'google' },
      { label: 'Swagger UI', template: 'site:{domain} inurl:swagger OR inurl:api-docs', engine: 'google' },
      { label: 'GraphQL', template: 'site:{domain} inurl:graphql OR inurl:graphiql', engine: 'google' },
      { label: 'Env Variables', template: 'site:{domain} ".env" OR "environment variables"', engine: 'google' },
    ],
  },

  // === CODE INTELLIGENCE ===
  {
    id: 'code-recon',
    name: 'Code Reconnaissance',
    icon: '💻',
    description: 'Find organization code and repositories',
    category: 'code-intel',
    queries: [
      { label: 'Org Repos', template: 'org:{company}', engine: 'github' },
      { label: 'Domain in Code', template: '"{domain}"', engine: 'github' },
      { label: 'Company Code', template: '"{company}"', engine: 'github' },
      { label: 'Tech Stack', template: 'org:{company} language:', engine: 'github' },
      { label: 'README Files', template: 'org:{company} filename:README', engine: 'github' },
      { label: 'Package.json', template: 'org:{company} filename:package.json', engine: 'github' },
      { label: 'Docker Files', template: 'org:{company} filename:Dockerfile', engine: 'github' },
      { label: 'CI/CD Configs', template: 'org:{company} filename:.gitlab-ci.yml OR filename:.github', engine: 'github' },
    ],
  },
  {
    id: 'hardcoded-secrets',
    name: 'Hardcoded Secrets',
    icon: '🕵️',
    description: 'Find hardcoded credentials in code',
    category: 'code-intel',
    queries: [
      { label: 'Hardcoded Passwords', template: '"{company}" password = OR password: OR password=', engine: 'github' },
      { label: 'Hardcoded API Keys', template: '"{company}" api_key = OR apiKey = OR API_KEY =', engine: 'github' },
      { label: 'Hardcoded Tokens', template: '"{company}" token = OR access_token = OR auth_token =', engine: 'github' },
      { label: 'Hardcoded Secrets', template: '"{company}" secret = OR secret_key = OR SECRET =', engine: 'github' },
      { label: 'Base64 Secrets', template: '"{company}" "base64" password OR secret', engine: 'github' },
      { label: 'Encrypted Values', template: '"{company}" "encrypted" OR "decrypt"', engine: 'github' },
      { label: 'Vault Secrets', template: '"{company}" vault OR hashicorp', engine: 'github' },
      { label: 'TODO Secrets', template: '"{company}" TODO password OR TODO secret', engine: 'github' },
    ],
  },
  {
    id: 'internal-docs',
    name: 'Internal Documentation',
    icon: '📚',
    description: 'Find internal wikis and documentation',
    category: 'code-intel',
    queries: [
      { label: 'Wiki Pages', template: '"{company}" wiki internal', engine: 'google' },
      { label: 'Confluence', template: 'site:*.atlassian.net "{company}"', engine: 'google' },
      { label: 'Notion Pages', template: 'site:notion.so "{company}"', engine: 'google' },
      { label: 'GitBook', template: 'site:gitbook.io "{company}"', engine: 'google' },
      { label: 'ReadTheDocs', template: 'site:readthedocs.io "{company}"', engine: 'google' },
      { label: 'GitHub Wiki', template: 'org:{company} type:wikis', engine: 'github' },
      { label: 'Internal Docs', template: '"{company}" internal documentation', engine: 'google' },
      { label: 'Architecture Docs', template: '"{company}" architecture diagram OR design doc', engine: 'google' },
    ],
  },
  {
    id: 'tech-specific',
    name: 'Technology-Specific',
    icon: '🛠️',
    description: 'Search for specific technology usage',
    category: 'code-intel',
    queries: [
      // === MOST TARGETED (Multiple Fields) ===
      { label: 'Tech + Company + Domain', template: '"{technology}" "{company}" site:{domain}', engine: 'google' },
      { label: 'Tech + Company GitHub', template: 'org:{company} "{technology}"', engine: 'github' },
      { label: 'Tech + Domain + Vuln', template: '"{technology}" site:{domain} vulnerability OR CVE OR security', engine: 'google' },
      { label: 'Shodan Tech + Domain', template: 'hostname:{domain} product:"{technology}"', engine: 'shodan' },
      { label: 'Tech + Company Configs', template: '"{company}" "{technology}" filename:config OR filename:.env', engine: 'github' },
      
      // === SINGLE FIELD QUERIES ===
      { label: 'Tech Mentions', template: '"{technology}" site:{domain}', engine: 'google' },
      { label: 'Tech in Shodan', template: 'hostname:{domain} "{technology}"', engine: 'shodan' },
      { label: 'Tech Code', template: '"{company}" "{technology}"', engine: 'github' },
      { label: 'Tech Configs', template: '"{company}" "{technology}" config OR configuration', engine: 'github' },
      { label: 'Tech Versions', template: '"{company}" "{technology}" version', engine: 'github' },
      { label: 'Tech Deps', template: '"{company}" "{technology}" filename:package.json OR filename:requirements.txt', engine: 'github' },
      { label: 'Tech Vulns', template: '"{technology}" vulnerability OR CVE', engine: 'google' },
      { label: 'Tech PoC', template: '"{technology}" exploit OR poc OR proof-of-concept', engine: 'github' },
    ],
  },
  {
    id: 'port-scan',
    name: 'Port-Specific Search',
    icon: '🔌',
    description: 'Search by specific port numbers',
    category: 'infrastructure',
    queries: [
      // === MOST TARGETED (Multiple Fields) ===
      { label: 'Domain + Port + Company', template: 'hostname:{domain} port:{port} org:"{company}"', engine: 'shodan' },
      { label: 'Port + Company Org', template: 'port:{port} org:"{company}"', engine: 'shodan' },
      { label: 'Domain + Port Config', template: '"{company}" "{domain}" port:{port} config', engine: 'github' },
      { label: 'Port Firewall Company', template: '"{company}" firewall port:{port} "{domain}"', engine: 'github' },
      { label: 'Censys Domain + Port', template: 'services.port:{port} AND dns.names:{domain}', engine: 'censys' },
      
      // === SINGLE FIELD QUERIES ===
      { label: 'Domain + Port', template: 'hostname:{domain} port:{port}', engine: 'shodan' },
      { label: 'Port Services', template: 'port:{port}', engine: 'shodan' },
      { label: 'HTTP Alt Ports', template: 'hostname:{domain} port:8080,8443,8000,3000', engine: 'shodan' },
      { label: 'Custom Port Censys', template: 'services.port: {port}', engine: 'censys' },
      { label: 'Port in Code', template: '"{domain}" port:{port} OR ":{port}"', engine: 'github' },
      { label: 'Port Docs', template: 'site:{domain} port {port}', engine: 'google' },
      { label: 'Port Config', template: '"{company}" port {port} config', engine: 'github' },
      { label: 'Firewall Rules', template: '"{company}" firewall port {port}', engine: 'github' },
    ],
  },
];

// Helper function to get presets by category
export function getPresetsByCategory(category: AttackSurfacePreset['category']): AttackSurfacePreset[] {
  return ATTACK_SURFACE_PRESETS.filter((preset) => preset.category === category);
}

// Helper function to get all preset categories
export function getPresetCategories(): AttackSurfacePreset['category'][] {
  return ['reconnaissance', 'infrastructure', 'credentials', 'social', 'vulnerability', 'code-intel'];
}

// Helper to resolve preset query with context
export function resolvePresetQuery(template: string, context: KeywordContext): string {
  let resolved = template;
  // keyword serves as both {keyword} and {domain}
  resolved = resolved.replace(/{keyword}/g, context.keyword || '');
  resolved = resolved.replace(/{domain}/g, context.keyword || '');
  resolved = resolved.replace(/{fullName}/g, context.fullName || '');
  resolved = resolved.replace(/{username}/g, context.username || '');
  resolved = resolved.replace(/{email}/g, context.email || '');
  resolved = resolved.replace(/{company}/g, context.company || '');
  resolved = resolved.replace(/{phone}/g, context.phone || '');
  resolved = resolved.replace(/{location}/g, context.location || '');
  resolved = resolved.replace(/{jobTitle}/g, context.jobTitle || '');
  resolved = resolved.replace(/{ipAddress}/g, context.ipAddress || '');
  resolved = resolved.replace(/{technology}/g, context.technology || '');
  resolved = resolved.replace(/{productName}/g, context.productName || '');
  resolved = resolved.replace(/{cveId}/g, context.cveId || '');
  resolved = resolved.replace(/{port}/g, context.port || '');
  return resolved;
}
