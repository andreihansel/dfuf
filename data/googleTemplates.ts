/**
 * Google Dork Templates for DFUF Multi-Engine OSINT Platform
 * Comprehensive collection of Google search operators and patterns
 */

import type { SearchEngineId } from './searchEngines';

export interface DorkTemplate {
  id: string;
  query: string;
  description: string;
  engine: SearchEngineId;
}

export interface DorkCategory {
  id: string;
  label: string;
  description: string;
  icon: string;
  engine: SearchEngineId;
  templates: DorkTemplate[];
}

export const GOOGLE_CATEGORIES: DorkCategory[] = [
  // ============================================
  // CATEGORY 1: Login & Admin Panels
  // ============================================
  {
    id: 'login-admin',
    label: 'Login & Admin Panels',
    description: 'Find login pages, admin panels, and authentication endpoints',
    icon: '🔐',
    engine: 'google',
    templates: [
      { id: 'g-login-1', query: 'site:{keyword} inurl:login', description: 'Login pages on target domain', engine: 'google' },
      { id: 'g-login-2', query: 'site:{keyword} inurl:admin', description: 'Admin pages on target domain', engine: 'google' },
      { id: 'g-login-3', query: 'site:{keyword} inurl:signin OR inurl:sign-in', description: 'Sign-in pages', engine: 'google' },
      { id: 'g-login-4', query: 'site:{keyword} intitle:"login" OR intitle:"admin"', description: 'Pages with login/admin in title', engine: 'google' },
      { id: 'g-login-5', query: 'site:{keyword} inurl:dashboard', description: 'Dashboard pages', engine: 'google' },
      { id: 'g-login-6', query: 'site:{keyword} inurl:portal', description: 'Portal pages', engine: 'google' },
      { id: 'g-login-7', query: 'site:{keyword} inurl:cpanel OR inurl:webmail', description: 'cPanel and webmail access', engine: 'google' },
      { id: 'g-login-8', query: 'site:{keyword} inurl:wp-admin OR inurl:wp-login', description: 'WordPress admin pages', engine: 'google' },
      { id: 'g-login-9', query: 'site:{keyword} inurl:phpmyadmin', description: 'phpMyAdmin interfaces', engine: 'google' },
      { id: 'g-login-10', query: 'site:{keyword} inurl:administrator', description: 'Administrator pages', engine: 'google' },
      { id: 'g-login-11', query: 'site:{keyword} inurl:auth OR inurl:authenticate', description: 'Authentication endpoints', engine: 'google' },
      { id: 'g-login-12', query: 'site:{keyword} inurl:sso OR inurl:saml', description: 'SSO/SAML endpoints', engine: 'google' },
      { id: 'g-login-13', query: 'site:{keyword} intitle:"control panel"', description: 'Control panel pages', engine: 'google' },
      { id: 'g-login-14', query: 'site:{keyword} inurl:manage OR inurl:management', description: 'Management interfaces', engine: 'google' },
      { id: 'g-login-15', query: 'site:{keyword} inurl:console', description: 'Console access pages', engine: 'google' },
    ],
  },

  // ============================================
  // CATEGORY 2: Files & Documents
  // ============================================
  {
    id: 'files-docs',
    label: 'Files & Documents',
    description: 'Discover exposed documents, PDFs, spreadsheets, and files',
    icon: '📄',
    engine: 'google',
    templates: [
      { id: 'g-files-1', query: 'site:{keyword} filetype:pdf', description: 'PDF documents', engine: 'google' },
      { id: 'g-files-2', query: 'site:{keyword} filetype:doc OR filetype:docx', description: 'Word documents', engine: 'google' },
      { id: 'g-files-3', query: 'site:{keyword} filetype:xls OR filetype:xlsx', description: 'Excel spreadsheets', engine: 'google' },
      { id: 'g-files-4', query: 'site:{keyword} filetype:ppt OR filetype:pptx', description: 'PowerPoint presentations', engine: 'google' },
      { id: 'g-files-5', query: 'site:{keyword} filetype:txt', description: 'Text files', engine: 'google' },
      { id: 'g-files-6', query: 'site:{keyword} filetype:csv', description: 'CSV data files', engine: 'google' },
      { id: 'g-files-7', query: 'site:{keyword} filetype:xml', description: 'XML files', engine: 'google' },
      { id: 'g-files-8', query: 'site:{keyword} filetype:json', description: 'JSON data files', engine: 'google' },
      { id: 'g-files-9', query: 'site:{keyword} filetype:sql', description: 'SQL database files', engine: 'google' },
      { id: 'g-files-10', query: 'site:{keyword} filetype:log', description: 'Log files', engine: 'google' },
      { id: 'g-files-11', query: 'site:{keyword} filetype:bak OR filetype:backup', description: 'Backup files', engine: 'google' },
      { id: 'g-files-12', query: 'site:{keyword} filetype:conf OR filetype:config', description: 'Configuration files', engine: 'google' },
      { id: 'g-files-13', query: 'site:{keyword} filetype:env', description: 'Environment files', engine: 'google' },
      { id: 'g-files-14', query: 'site:{keyword} filetype:key OR filetype:pem', description: 'Key/certificate files', engine: 'google' },
      { id: 'g-files-15', query: 'site:{keyword} filetype:zip OR filetype:rar OR filetype:7z', description: 'Archive files', engine: 'google' },
      { id: 'g-files-16', query: 'site:{keyword} ext:pdf "confidential" OR "internal only"', description: 'Confidential documents', engine: 'google' },
      { id: 'g-files-17', query: 'site:{keyword} ext:xls "password" OR "credentials"', description: 'Spreadsheets with credentials', engine: 'google' },
      { id: 'g-files-18', query: 'site:{keyword} filetype:rdp', description: 'Remote Desktop files', engine: 'google' },
    ],
  },

  // ============================================
  // CATEGORY 3: Directory Listings & Indexes
  // ============================================
  {
    id: 'indexes',
    label: 'Directory Listings',
    description: 'Find exposed directories and index pages',
    icon: '📂',
    engine: 'google',
    templates: [
      { id: 'g-index-1', query: 'site:{keyword} intitle:"index of"', description: 'Directory listings', engine: 'google' },
      { id: 'g-index-2', query: 'site:{keyword} intitle:"index of" "parent directory"', description: 'Parent directory listings', engine: 'google' },
      { id: 'g-index-3', query: 'site:{keyword} intitle:"index of" inurl:backup', description: 'Backup directory listings', engine: 'google' },
      { id: 'g-index-4', query: 'site:{keyword} intitle:"index of" inurl:admin', description: 'Admin directory listings', engine: 'google' },
      { id: 'g-index-5', query: 'site:{keyword} intitle:"index of" inurl:upload', description: 'Upload directory listings', engine: 'google' },
      { id: 'g-index-6', query: 'site:{keyword} intitle:"index of" "password"', description: 'Directories with password files', engine: 'google' },
      { id: 'g-index-7', query: 'site:{keyword} intitle:"index of" ".git"', description: 'Exposed .git directories', engine: 'google' },
      { id: 'g-index-8', query: 'site:{keyword} intitle:"index of" "wp-content"', description: 'WordPress content directories', engine: 'google' },
      { id: 'g-index-9', query: 'site:{keyword} intitle:"index of" ".env"', description: 'Directories with .env files', engine: 'google' },
      { id: 'g-index-10', query: 'site:{keyword} intitle:"index of" "config"', description: 'Config directory listings', engine: 'google' },
      { id: 'g-index-11', query: 'site:{keyword} intitle:"index of" "database"', description: 'Database directory listings', engine: 'google' },
      { id: 'g-index-12', query: 'site:{keyword} intitle:"index of" "logs"', description: 'Log directory listings', engine: 'google' },
    ],
  },

  // ============================================
  // CATEGORY 4: Code & Repositories
  // ============================================
  {
    id: 'code-repos',
    label: 'Code & Repositories',
    description: 'Find exposed source code, repositories, and development files',
    icon: '💻',
    engine: 'google',
    templates: [
      { id: 'g-code-1', query: 'site:{keyword} inurl:.git', description: 'Exposed .git folders', engine: 'google' },
      { id: 'g-code-2', query: 'site:{keyword} inurl:.svn', description: 'Exposed .svn folders', engine: 'google' },
      { id: 'g-code-3', query: 'site:{keyword} filetype:php', description: 'PHP source files', engine: 'google' },
      { id: 'g-code-4', query: 'site:{keyword} filetype:asp OR filetype:aspx', description: 'ASP/ASPX source files', engine: 'google' },
      { id: 'g-code-5', query: 'site:{keyword} filetype:jsp', description: 'JSP source files', engine: 'google' },
      { id: 'g-code-6', query: 'site:{keyword} inurl:composer.json', description: 'Composer dependency files', engine: 'google' },
      { id: 'g-code-7', query: 'site:{keyword} inurl:package.json', description: 'NPM package files', engine: 'google' },
      { id: 'g-code-8', query: 'site:{keyword} inurl:requirements.txt', description: 'Python requirements files', engine: 'google' },
      { id: 'g-code-9', query: 'site:{keyword} inurl:Gemfile', description: 'Ruby Gemfiles', engine: 'google' },
      { id: 'g-code-10', query: 'site:{keyword} inurl:Dockerfile', description: 'Docker configuration files', engine: 'google' },
      { id: 'g-code-11', query: 'site:{keyword} inurl:.htaccess', description: 'Apache htaccess files', engine: 'google' },
      { id: 'g-code-12', query: 'site:{keyword} inurl:web.config', description: 'IIS web.config files', engine: 'google' },
      { id: 'g-code-13', query: 'site:github.com "{keyword}"', description: 'GitHub repositories mentioning target', engine: 'google' },
      { id: 'g-code-14', query: 'site:gitlab.com "{keyword}"', description: 'GitLab repositories mentioning target', engine: 'google' },
      { id: 'g-code-15', query: 'site:bitbucket.org "{keyword}"', description: 'Bitbucket repositories mentioning target', engine: 'google' },
    ],
  },

  // ============================================
  // CATEGORY 5: Error & Debug Information
  // ============================================
  {
    id: 'errors-debug',
    label: 'Error & Debug Info',
    description: 'Find error messages, debug info, and stack traces',
    icon: '⚠️',
    engine: 'google',
    templates: [
      { id: 'g-error-1', query: 'site:{keyword} "error" OR "exception"', description: 'Error messages', engine: 'google' },
      { id: 'g-error-2', query: 'site:{keyword} "stack trace" OR "stacktrace"', description: 'Stack traces', engine: 'google' },
      { id: 'g-error-3', query: 'site:{keyword} "debug" OR "debugging"', description: 'Debug information', engine: 'google' },
      { id: 'g-error-4', query: 'site:{keyword} "SQL syntax" OR "mysql_fetch"', description: 'SQL errors', engine: 'google' },
      { id: 'g-error-5', query: 'site:{keyword} "PHP Parse error" OR "PHP Warning"', description: 'PHP errors', engine: 'google' },
      { id: 'g-error-6', query: 'site:{keyword} "Fatal error" OR "undefined index"', description: 'Fatal/undefined errors', engine: 'google' },
      { id: 'g-error-7', query: 'site:{keyword} "Warning:" filetype:php', description: 'PHP warnings', engine: 'google' },
      { id: 'g-error-8', query: 'site:{keyword} inurl:trace.axd', description: 'ASP.NET trace files', engine: 'google' },
      { id: 'g-error-9', query: 'site:{keyword} inurl:elmah.axd', description: 'ELMAH error logs', engine: 'google' },
      { id: 'g-error-10', query: 'site:{keyword} "ORA-" OR "Oracle error"', description: 'Oracle database errors', engine: 'google' },
      { id: 'g-error-11', query: 'site:{keyword} "ODBC" OR "Microsoft OLE DB"', description: 'ODBC/OLE DB errors', engine: 'google' },
      { id: 'g-error-12', query: 'site:{keyword} "500 Internal Server Error"', description: 'HTTP 500 errors', engine: 'google' },
      { id: 'g-error-13', query: 'site:{keyword} "Application Error" OR "Runtime Error"', description: 'Application runtime errors', engine: 'google' },
      { id: 'g-error-14', query: 'site:{keyword} "NullPointerException" OR "NullReferenceException"', description: 'Null pointer errors', engine: 'google' },
    ],
  },

  // ============================================
  // CATEGORY 6: Sensitive Information
  // ============================================
  {
    id: 'sensitive-info',
    label: 'Sensitive Information',
    description: 'Find exposed passwords, credentials, API keys, and secrets',
    icon: '🔑',
    engine: 'google',
    templates: [
      { id: 'g-sens-1', query: 'site:{keyword} "password" filetype:txt OR filetype:log', description: 'Password in text/log files', engine: 'google' },
      { id: 'g-sens-2', query: 'site:{keyword} "api_key" OR "apikey" OR "api-key"', description: 'API keys exposed', engine: 'google' },
      { id: 'g-sens-3', query: 'site:{keyword} "secret_key" OR "secretkey"', description: 'Secret keys exposed', engine: 'google' },
      { id: 'g-sens-4', query: 'site:{keyword} "access_token" OR "auth_token"', description: 'Access/auth tokens', engine: 'google' },
      { id: 'g-sens-5', query: 'site:{keyword} "BEGIN RSA PRIVATE KEY"', description: 'RSA private keys', engine: 'google' },
      { id: 'g-sens-6', query: 'site:{keyword} "BEGIN OPENSSH PRIVATE KEY"', description: 'SSH private keys', engine: 'google' },
      { id: 'g-sens-7', query: 'site:{keyword} inurl:credentials OR inurl:secret', description: 'Credentials/secrets in URL', engine: 'google' },
      { id: 'g-sens-8', query: 'site:{keyword} "AWS_ACCESS_KEY" OR "aws_secret"', description: 'AWS credentials', engine: 'google' },
      { id: 'g-sens-9', query: 'site:{keyword} "AZURE_" AND "KEY"', description: 'Azure credentials', engine: 'google' },
      { id: 'g-sens-10', query: 'site:{keyword} "GCP" AND ("key" OR "credentials")', description: 'GCP credentials', engine: 'google' },
      { id: 'g-sens-11', query: 'site:{keyword} "jdbc:" OR "mysql://" OR "postgres://"', description: 'Database connection strings', engine: 'google' },
      { id: 'g-sens-12', query: 'site:{keyword} "mongodb://" OR "redis://"', description: 'NoSQL connection strings', engine: 'google' },
      { id: 'g-sens-13', query: 'site:{keyword} "smtp" AND "password"', description: 'SMTP credentials', engine: 'google' },
      { id: 'g-sens-14', query: 'site:{keyword} "Authorization: Bearer"', description: 'Bearer tokens exposed', engine: 'google' },
      { id: 'g-sens-15', query: 'site:{keyword} filetype:env DB_PASSWORD', description: 'Database passwords in .env', engine: 'google' },
    ],
  },

  // ============================================
  // CATEGORY 7: API & Endpoints
  // ============================================
  {
    id: 'api-endpoints',
    label: 'API & Endpoints',
    description: 'Find API documentation, endpoints, and Swagger/OpenAPI specs',
    icon: '🔗',
    engine: 'google',
    templates: [
      { id: 'g-api-1', query: 'site:{keyword} inurl:api', description: 'API endpoints', engine: 'google' },
      { id: 'g-api-2', query: 'site:{keyword} inurl:swagger OR inurl:api-docs', description: 'Swagger documentation', engine: 'google' },
      { id: 'g-api-3', query: 'site:{keyword} intitle:"API Documentation"', description: 'API documentation pages', engine: 'google' },
      { id: 'g-api-4', query: 'site:{keyword} filetype:json inurl:openapi', description: 'OpenAPI spec files', engine: 'google' },
      { id: 'g-api-5', query: 'site:{keyword} inurl:graphql OR inurl:graphiql', description: 'GraphQL endpoints', engine: 'google' },
      { id: 'g-api-6', query: 'site:{keyword} inurl:rest OR inurl:restapi', description: 'REST API endpoints', engine: 'google' },
      { id: 'g-api-7', query: 'site:{keyword} inurl:v1 OR inurl:v2 OR inurl:v3', description: 'Versioned API endpoints', engine: 'google' },
      { id: 'g-api-8', query: 'site:{keyword} inurl:api/users OR inurl:api/admin', description: 'User/admin API endpoints', engine: 'google' },
      { id: 'g-api-9', query: 'site:{keyword} inurl:wsdl', description: 'SOAP WSDL files', engine: 'google' },
      { id: 'g-api-10', query: 'site:{keyword} "endpoints" AND "authentication"', description: 'Auth endpoint documentation', engine: 'google' },
      { id: 'g-api-11', query: 'site:{keyword} inurl:webhook', description: 'Webhook endpoints', engine: 'google' },
      { id: 'g-api-12', query: 'site:{keyword} inurl:callback', description: 'Callback URLs', engine: 'google' },
    ],
  },

  // ============================================
  // CATEGORY 8: Cloud Storage & Services
  // ============================================
  {
    id: 'cloud-storage',
    label: 'Cloud Storage',
    description: 'Find exposed cloud storage buckets and cloud service misconfigs',
    icon: '☁️',
    engine: 'google',
    templates: [
      { id: 'g-cloud-1', query: 'site:s3.amazonaws.com "{keyword}"', description: 'AWS S3 buckets mentioning target', engine: 'google' },
      { id: 'g-cloud-2', query: 'site:blob.core.windows.net "{keyword}"', description: 'Azure Blob storage', engine: 'google' },
      { id: 'g-cloud-3', query: 'site:storage.googleapis.com "{keyword}"', description: 'Google Cloud Storage', engine: 'google' },
      { id: 'g-cloud-4', query: 'site:digitaloceanspaces.com "{keyword}"', description: 'DigitalOcean Spaces', engine: 'google' },
      { id: 'g-cloud-5', query: 'site:firebasestorage.googleapis.com "{keyword}"', description: 'Firebase storage', engine: 'google' },
      { id: 'g-cloud-6', query: '"{keyword}" site:s3.amazonaws.com filetype:pdf OR filetype:xls', description: 'Documents in S3 buckets', engine: 'google' },
      { id: 'g-cloud-7', query: 'inurl:s3.amazonaws.com "{keyword}"', description: 'S3 URLs with target name', engine: 'google' },
      { id: 'g-cloud-8', query: 'site:{keyword} inurl:cloudfront.net', description: 'CloudFront distributions', engine: 'google' },
      { id: 'g-cloud-9', query: '"{keyword}" "bucket" "s3"', description: 'S3 bucket references', engine: 'google' },
      { id: 'g-cloud-10', query: 'site:amazonaws.com "{keyword}" "ListBucketResult"', description: 'Open S3 bucket listings', engine: 'google' },
    ],
  },

  // ============================================
  // CATEGORY 9: Backup & Archive Files
  // ============================================
  {
    id: 'backups',
    label: 'Backup & Archive',
    description: 'Find backup files, archives, and old versions',
    icon: '💾',
    engine: 'google',
    templates: [
      { id: 'g-backup-1', query: 'site:{keyword} filetype:bak', description: 'Backup files (.bak)', engine: 'google' },
      { id: 'g-backup-2', query: 'site:{keyword} filetype:old', description: 'Old files (.old)', engine: 'google' },
      { id: 'g-backup-3', query: 'site:{keyword} filetype:backup', description: 'Backup files (.backup)', engine: 'google' },
      { id: 'g-backup-4', query: 'site:{keyword} inurl:backup', description: 'Backup directories', engine: 'google' },
      { id: 'g-backup-5', query: 'site:{keyword} filetype:sql "INSERT INTO"', description: 'SQL dump files', engine: 'google' },
      { id: 'g-backup-6', query: 'site:{keyword} filetype:tar OR filetype:tar.gz', description: 'Tar archives', engine: 'google' },
      { id: 'g-backup-7', query: 'site:{keyword} filetype:zip "backup"', description: 'Backup zip files', engine: 'google' },
      { id: 'g-backup-8', query: 'site:{keyword} inurl:dump OR inurl:export', description: 'Dump/export files', engine: 'google' },
      { id: 'g-backup-9', query: 'site:{keyword} "db_backup" OR "database_backup"', description: 'Database backup files', engine: 'google' },
      { id: 'g-backup-10', query: 'site:{keyword} intitle:"index of" "backup" filetype:sql', description: 'SQL backups in directories', engine: 'google' },
    ],
  },

  // ============================================
  // CATEGORY 10: Configuration Files
  // ============================================
  {
    id: 'config-files',
    label: 'Configuration Files',
    description: 'Find exposed configuration and settings files',
    icon: '⚙️',
    engine: 'google',
    templates: [
      { id: 'g-config-1', query: 'site:{keyword} filetype:env', description: 'Environment files (.env)', engine: 'google' },
      { id: 'g-config-2', query: 'site:{keyword} filetype:ini', description: 'INI configuration files', engine: 'google' },
      { id: 'g-config-3', query: 'site:{keyword} filetype:yml OR filetype:yaml', description: 'YAML configuration files', engine: 'google' },
      { id: 'g-config-4', query: 'site:{keyword} filetype:toml', description: 'TOML configuration files', engine: 'google' },
      { id: 'g-config-5', query: 'site:{keyword} inurl:wp-config.php', description: 'WordPress config files', engine: 'google' },
      { id: 'g-config-6', query: 'site:{keyword} inurl:config.php OR inurl:configuration.php', description: 'PHP config files', engine: 'google' },
      { id: 'g-config-7', query: 'site:{keyword} inurl:settings.py', description: 'Django settings files', engine: 'google' },
      { id: 'g-config-8', query: 'site:{keyword} inurl:application.properties', description: 'Java application properties', engine: 'google' },
      { id: 'g-config-9', query: 'site:{keyword} inurl:appsettings.json', description: '.NET appsettings files', engine: 'google' },
      { id: 'g-config-10', query: 'site:{keyword} inurl:.htpasswd', description: 'htpasswd files', engine: 'google' },
      { id: 'g-config-11', query: 'site:{keyword} inurl:database.yml', description: 'Rails database config', engine: 'google' },
      { id: 'g-config-12', query: 'site:{keyword} "DB_HOST" OR "DB_PASSWORD"', description: 'Database credentials in files', engine: 'google' },
    ],
  },

  // ============================================
  // CATEGORY 11: CMS & Platforms
  // ============================================
  {
    id: 'cms-platforms',
    label: 'CMS & Platforms',
    description: 'Find WordPress, Drupal, Joomla, and other CMS installations',
    icon: '🌐',
    engine: 'google',
    templates: [
      { id: 'g-cms-1', query: 'site:{keyword} inurl:wp-content', description: 'WordPress installations', engine: 'google' },
      { id: 'g-cms-2', query: 'site:{keyword} inurl:wp-includes', description: 'WordPress includes directory', engine: 'google' },
      { id: 'g-cms-3', query: 'site:{keyword} inurl:/sites/default/files', description: 'Drupal file directories', engine: 'google' },
      { id: 'g-cms-4', query: 'site:{keyword} inurl:administrator index.php', description: 'Joomla admin pages', engine: 'google' },
      { id: 'g-cms-5', query: 'site:{keyword} "powered by WordPress"', description: 'WordPress powered sites', engine: 'google' },
      { id: 'g-cms-6', query: 'site:{keyword} inurl:magento', description: 'Magento installations', engine: 'google' },
      { id: 'g-cms-7', query: 'site:{keyword} inurl:shopify', description: 'Shopify stores', engine: 'google' },
      { id: 'g-cms-8', query: 'site:{keyword} "wp-content/plugins"', description: 'WordPress plugins exposed', engine: 'google' },
      { id: 'g-cms-9', query: 'site:{keyword} inurl:xmlrpc.php', description: 'WordPress XML-RPC', engine: 'google' },
      { id: 'g-cms-10', query: 'site:{keyword} inurl:readme.html "WordPress"', description: 'WordPress readme files', engine: 'google' },
    ],
  },

  // ============================================
  // CATEGORY 12: Email & Communications
  // ============================================
  {
    id: 'email-comms',
    label: 'Email & Communications',
    description: 'Find email addresses, mailing lists, and communication info',
    icon: '📧',
    engine: 'google',
    templates: [
      { id: 'g-email-1', query: 'site:{keyword} "@{keyword}" email', description: 'Email addresses on domain', engine: 'google' },
      { id: 'g-email-2', query: '"{keyword}" email filetype:xls OR filetype:csv', description: 'Email lists in spreadsheets', engine: 'google' },
      { id: 'g-email-3', query: 'site:{keyword} inurl:contact OR inurl:about', description: 'Contact pages', engine: 'google' },
      { id: 'g-email-4', query: 'site:{keyword} "email" "phone" "address"', description: 'Contact information pages', engine: 'google' },
      { id: 'g-email-5', query: '"{keyword}" "@gmail.com" OR "@yahoo.com"', description: 'Personal emails associated', engine: 'google' },
      { id: 'g-email-6', query: 'site:{keyword} inurl:newsletter OR inurl:subscribe', description: 'Newsletter/subscribe pages', engine: 'google' },
      { id: 'g-email-7', query: 'site:{keyword} inurl:unsubscribe', description: 'Unsubscribe pages (email discovery)', engine: 'google' },
      { id: 'g-email-8', query: '"{keyword}" "mailing list"', description: 'Mailing lists', engine: 'google' },
      { id: 'g-email-9', query: 'site:pastebin.com "{keyword}" email', description: 'Emails on Pastebin', engine: 'google' },
      { id: 'g-email-10', query: '"@{keyword}" filetype:pdf', description: 'Emails in PDF documents', engine: 'google' },
    ],
  },

  // ============================================
  // CATEGORY 13: Network & Infrastructure
  // ============================================
  {
    id: 'network-infra',
    label: 'Network & Infrastructure',
    description: 'Find network devices, routers, firewalls, and infrastructure info',
    icon: '🖧',
    engine: 'google',
    templates: [
      { id: 'g-net-1', query: 'site:{keyword} intitle:"router" OR intitle:"switch"', description: 'Router/switch admin pages', engine: 'google' },
      { id: 'g-net-2', query: 'site:{keyword} intitle:"firewall"', description: 'Firewall admin pages', engine: 'google' },
      { id: 'g-net-3', query: 'site:{keyword} inurl:netgear OR inurl:linksys OR inurl:cisco', description: 'Network device pages', engine: 'google' },
      { id: 'g-net-4', query: 'site:{keyword} "network topology" OR "network diagram"', description: 'Network diagrams', engine: 'google' },
      { id: 'g-net-5', query: 'site:{keyword} filetype:pcap OR filetype:cap', description: 'Packet capture files', engine: 'google' },
      { id: 'g-net-6', query: 'site:{keyword} inurl:webvpn OR inurl:sslvpn', description: 'VPN portals', engine: 'google' },
      { id: 'g-net-7', query: 'site:{keyword} inurl:fortinet OR inurl:paloalto', description: 'Security appliance pages', engine: 'google' },
      { id: 'g-net-8', query: 'site:{keyword} intitle:"SNMP" OR "community string"', description: 'SNMP information', engine: 'google' },
      { id: 'g-net-9', query: 'site:{keyword} inurl:nagios OR inurl:zabbix', description: 'Monitoring systems', engine: 'google' },
      { id: 'g-net-10', query: 'site:{keyword} "internal IP" OR "10.0." OR "192.168."', description: 'Internal IP addresses exposed', engine: 'google' },
    ],
  },

  // ============================================
  // CATEGORY 14: IoT & Cameras
  // ============================================
  {
    id: 'iot-cameras',
    label: 'IoT & Cameras',
    description: 'Find IoT devices, IP cameras, and connected devices',
    icon: '📹',
    engine: 'google',
    templates: [
      { id: 'g-iot-1', query: 'intitle:"webcam" site:{keyword}', description: 'Webcams on target domain', engine: 'google' },
      { id: 'g-iot-2', query: 'intitle:"IP Camera" OR intitle:"Network Camera"', description: 'IP camera interfaces', engine: 'google' },
      { id: 'g-iot-3', query: 'inurl:"/view/view.shtml"', description: 'Axis camera default pages', engine: 'google' },
      { id: 'g-iot-4', query: 'intitle:"DVR" login', description: 'DVR login pages', engine: 'google' },
      { id: 'g-iot-5', query: 'inurl:"ViewerFrame?Mode="', description: 'Live camera feeds', engine: 'google' },
      { id: 'g-iot-6', query: 'intitle:"Hikvision" OR intitle:"Dahua"', description: 'Hikvision/Dahua cameras', engine: 'google' },
      { id: 'g-iot-7', query: 'site:{keyword} "smart home" OR "IoT"', description: 'Smart home/IoT references', engine: 'google' },
      { id: 'g-iot-8', query: 'intitle:"printer" OR intitle:"print server" site:{keyword}', description: 'Network printers', engine: 'google' },
      { id: 'g-iot-9', query: 'site:{keyword} inurl:cgi-bin/guestimage.html', description: 'Webcam CGI pages', engine: 'google' },
      { id: 'g-iot-10', query: 'site:{keyword} "thermostat" OR "HVAC"', description: 'HVAC/thermostat systems', engine: 'google' },
    ],
  },

  // ============================================
  // CATEGORY 15: Pastebin & Leaks
  // ============================================
  {
    id: 'pastebin-leaks',
    label: 'Pastebin & Leaks',
    description: 'Find leaked data on paste sites and data dumps',
    icon: '📋',
    engine: 'google',
    templates: [
      { id: 'g-paste-1', query: 'site:pastebin.com "{keyword}"', description: 'Pastebin mentions', engine: 'google' },
      { id: 'g-paste-2', query: 'site:ghostbin.com "{keyword}"', description: 'Ghostbin mentions', engine: 'google' },
      { id: 'g-paste-3', query: 'site:hastebin.com "{keyword}"', description: 'Hastebin mentions', engine: 'google' },
      { id: 'g-paste-4', query: 'site:justpaste.it "{keyword}"', description: 'JustPaste.it mentions', engine: 'google' },
      { id: 'g-paste-5', query: 'site:pastebin.com "{keyword}" password', description: 'Passwords on Pastebin', engine: 'google' },
      { id: 'g-paste-6', query: 'site:pastebin.com "{keyword}" email', description: 'Emails on Pastebin', engine: 'google' },
      { id: 'g-paste-7', query: '"{keyword}" "leak" OR "dump" OR "breach"', description: 'Leak/breach mentions', engine: 'google' },
      { id: 'g-paste-8', query: '"{keyword}" site:riseup.net', description: 'Riseup paste mentions', engine: 'google' },
      { id: 'g-paste-9', query: '"{keyword}" "database leak"', description: 'Database leak references', engine: 'google' },
      { id: 'g-paste-10', query: '"{keyword}" "credentials" "exposed"', description: 'Exposed credentials mentions', engine: 'google' },
    ],
  },

  // ============================================
  // CATEGORY 16: Social Media & People
  // ============================================
  {
    id: 'social-people',
    label: 'Social Media & People',
    description: 'Find social media profiles and people information',
    icon: '👤',
    engine: 'google',
    templates: [
      { id: 'g-social-1', query: 'site:linkedin.com/in "{fullName}"', description: 'LinkedIn profiles', engine: 'google' },
      { id: 'g-social-2', query: 'site:twitter.com "{username}"', description: 'Twitter/X profiles', engine: 'google' },
      { id: 'g-social-3', query: 'site:facebook.com "{fullName}"', description: 'Facebook profiles', engine: 'google' },
      { id: 'g-social-4', query: 'site:instagram.com "{username}"', description: 'Instagram profiles', engine: 'google' },
      { id: 'g-social-5', query: 'site:github.com "{username}"', description: 'GitHub profiles', engine: 'google' },
      { id: 'g-social-6', query: '"{fullName}" "{company}" site:linkedin.com', description: 'LinkedIn with company', engine: 'google' },
      { id: 'g-social-7', query: '"{email}" site:linkedin.com OR site:facebook.com', description: 'Social profiles by email', engine: 'google' },
      { id: 'g-social-8', query: '"{fullName}" resume OR CV filetype:pdf', description: 'Resumes/CVs', engine: 'google' },
      { id: 'g-social-9', query: 'site:reddit.com/user "{username}"', description: 'Reddit profiles', engine: 'google' },
      { id: 'g-social-10', query: 'site:medium.com "@{username}"', description: 'Medium profiles', engine: 'google' },
      { id: 'g-social-11', query: 'site:tiktok.com "@{username}"', description: 'TikTok profiles', engine: 'google' },
      { id: 'g-social-12', query: 'site:youtube.com "{fullName}" OR "{username}"', description: 'YouTube channels', engine: 'google' },
      { id: 'g-social-13', query: '"{fullName}" "{jobTitle}" "{company}"', description: 'Employee search', engine: 'google' },
      { id: 'g-social-14', query: '"{phone}" OR "{email}"', description: 'Phone/email lookup', engine: 'google' },
      { id: 'g-social-15', query: 'site:pinterest.com "{fullName}"', description: 'Pinterest profiles', engine: 'google' },
    ],
  },

  // ============================================
  // CATEGORY 17: Subdomains & DNS
  // ============================================
  {
    id: 'subdomains-dns',
    label: 'Subdomains & DNS',
    description: 'Discover subdomains and DNS information',
    icon: '🌍',
    engine: 'google',
    templates: [
      { id: 'g-dns-1', query: 'site:*.{keyword}', description: 'All subdomains', engine: 'google' },
      { id: 'g-dns-2', query: 'site:*.*.{keyword}', description: 'Second-level subdomains', engine: 'google' },
      { id: 'g-dns-3', query: 'site:dev.{keyword} OR site:staging.{keyword}', description: 'Dev/staging subdomains', engine: 'google' },
      { id: 'g-dns-4', query: 'site:test.{keyword} OR site:uat.{keyword}', description: 'Test/UAT subdomains', engine: 'google' },
      { id: 'g-dns-5', query: 'site:api.{keyword} OR site:app.{keyword}', description: 'API/App subdomains', engine: 'google' },
      { id: 'g-dns-6', query: 'site:mail.{keyword} OR site:webmail.{keyword}', description: 'Mail subdomains', engine: 'google' },
      { id: 'g-dns-7', query: 'site:vpn.{keyword} OR site:remote.{keyword}', description: 'VPN/Remote subdomains', engine: 'google' },
      { id: 'g-dns-8', query: 'site:admin.{keyword} OR site:portal.{keyword}', description: 'Admin/Portal subdomains', engine: 'google' },
      { id: 'g-dns-9', query: 'site:cdn.{keyword} OR site:static.{keyword}', description: 'CDN/Static subdomains', engine: 'google' },
      { id: 'g-dns-10', query: 'site:blog.{keyword} OR site:news.{keyword}', description: 'Blog/News subdomains', engine: 'google' },
      { id: 'g-dns-11', query: 'site:shop.{keyword} OR site:store.{keyword}', description: 'Shop/Store subdomains', engine: 'google' },
      { id: 'g-dns-12', query: 'site:beta.{keyword} OR site:alpha.{keyword}', description: 'Beta/Alpha subdomains', engine: 'google' },
    ],
  },

  // ============================================
  // CATEGORY 18: Vulnerabilities & CVEs
  // ============================================
  {
    id: 'vulns-cves',
    label: 'Vulnerabilities & CVEs',
    description: 'Find vulnerability information and CVE references',
    icon: '🛡️',
    engine: 'google',
    templates: [
      { id: 'g-vuln-1', query: 'site:{keyword} "vulnerability" OR "CVE-"', description: 'Vulnerability mentions', engine: 'google' },
      { id: 'g-vuln-2', query: '"{keyword}" CVE site:nvd.nist.gov', description: 'NVD CVE entries', engine: 'google' },
      { id: 'g-vuln-3', query: '"{keyword}" site:cvedetails.com', description: 'CVE Details entries', engine: 'google' },
      { id: 'g-vuln-4', query: '"{keyword}" site:exploit-db.com', description: 'Exploit-DB entries', engine: 'google' },
      { id: 'g-vuln-5', query: '"{keyword}" "proof of concept" OR "PoC"', description: 'Proof of concept exploits', engine: 'google' },
      { id: 'g-vuln-6', query: '"{keyword}" "security advisory"', description: 'Security advisories', engine: 'google' },
      { id: 'g-vuln-7', query: '"{keyword}" "bug bounty" OR "responsible disclosure"', description: 'Bug bounty reports', engine: 'google' },
      { id: 'g-vuln-8', query: '"{keyword}" site:hackerone.com', description: 'HackerOne reports', engine: 'google' },
      { id: 'g-vuln-9', query: '"{keyword}" site:bugcrowd.com', description: 'Bugcrowd reports', engine: 'google' },
      { id: 'g-vuln-10', query: '"{keyword}" "remote code execution" OR "RCE"', description: 'RCE vulnerability mentions', engine: 'google' },
      { id: 'g-vuln-11', query: '"{keyword}" "SQL injection" OR "XSS"', description: 'SQLi/XSS mentions', engine: 'google' },
      { id: 'g-vuln-12', query: '"{cveId}"', description: 'Specific CVE search', engine: 'google' },
    ],
  },
];

// Export all templates flattened
export const ALL_GOOGLE_TEMPLATES = GOOGLE_CATEGORIES.flatMap(cat => cat.templates);
