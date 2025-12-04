/**
 * Dork Templates Data
 * Contains all Google dork template categories and their queries.
 */

export type DorkTemplate = {
  id: string;
  query: string;           // e.g. 'site:{keyword} inurl:login'
  description: string;     // human-readable explanation
};

export type DorkCategory = {
  id: string;
  label: string;
  description: string;
  templates: DorkTemplate[];
};

export const DORK_CATEGORIES: DorkCategory[] = [
  {
    id: 'login-admin',
    label: 'Login / Admin',
    description: 'Look for login pages, admin panels, sign-in screens.',
    templates: [
      {
        id: 'login-inurl',
        query: 'site:{keyword} inurl:login',
        description: 'Login pages where "login" appears in the URL.'
      },
      {
        id: 'admin-intitle',
        query: 'site:{keyword} intitle:"admin"',
        description: 'Pages with "admin" in the title on the target site.'
      },
      {
        id: 'admin-login-phrase',
        query: '"{keyword}" "admin login"',
        description: 'Search for "admin login" mentions related to the keyword.'
      },
      {
        id: 'signin-inurl',
        query: 'site:{keyword} inurl:signin OR inurl:sign-in',
        description: 'Sign-in pages on the target site.'
      },
      {
        id: 'dashboard-inurl',
        query: 'site:{keyword} inurl:dashboard',
        description: 'Dashboard pages that may require authentication.'
      },
      {
        id: 'portal-intitle',
        query: 'site:{keyword} intitle:"portal"',
        description: 'Portal pages often used for user/admin access.'
      }
    ]
  },
  {
    id: 'files-docs',
    label: 'Files & Documents',
    description: 'Find public documents like PDFs, spreadsheets, etc.',
    templates: [
      {
        id: 'pdf-files',
        query: 'site:{keyword} filetype:pdf',
        description: 'PDF documents on the site.'
      },
      {
        id: 'office-docs',
        query: 'site:{keyword} (filetype:xls OR filetype:xlsx OR filetype:doc OR filetype:docx)',
        description: 'Office documents (Excel/Word) indexed on the site.'
      },
      {
        id: 'txt-files',
        query: 'site:{keyword} filetype:txt',
        description: 'Plain text files that may contain sensitive info.'
      },
      {
        id: 'sql-files',
        query: 'site:{keyword} filetype:sql',
        description: 'SQL database dumps or scripts.'
      },
      {
        id: 'backup-files',
        query: 'site:{keyword} (filetype:bak OR filetype:backup OR filetype:old)',
        description: 'Backup files that may contain old/sensitive data.'
      },
      {
        id: 'log-files',
        query: 'site:{keyword} filetype:log',
        description: 'Log files that may expose system information.'
      }
    ]
  },
  {
    id: 'indexes',
    label: 'Indexes & Listings',
    description: 'Directory listings and index pages.',
    templates: [
      {
        id: 'index-of',
        query: 'site:{keyword} intitle:"Index of" -github',
        description: 'Basic directory listings, excluding GitHub.'
      },
      {
        id: 'parent-directory',
        query: 'site:{keyword} "parent directory"',
        description: 'Pages showing parent directory links.'
      },
      {
        id: 'directory-listing',
        query: 'site:{keyword} intitle:"directory listing"',
        description: 'Explicit directory listing pages.'
      }
    ]
  },
  {
    id: 'code',
    label: 'Code & Repositories',
    description: 'Search for code, config files, or repositories.',
    templates: [
      {
        id: 'github-mentions',
        query: '"{keyword}" site:github.com',
        description: 'GitHub pages mentioning the keyword.'
      },
      {
        id: 'gitlab-mentions',
        query: '"{keyword}" site:gitlab.com',
        description: 'GitLab pages mentioning the keyword.'
      },
      {
        id: 'env-config',
        query: '"{keyword}" (".env" OR "config.json")',
        description: 'Mentions of environment/config files tied to the keyword.'
      },
      {
        id: 'api-keys',
        query: '"{keyword}" ("api_key" OR "apikey" OR "api-key")',
        description: 'Potential API key references related to the keyword.'
      },
      {
        id: 'password-config',
        query: '"{keyword}" ("password" OR "passwd" OR "pwd") filetype:json OR filetype:xml OR filetype:yaml',
        description: 'Config files that may contain password references.'
      }
    ]
  },
  {
    id: 'errors',
    label: 'Error & Debug Info',
    description: 'Pages with potential debug/error information.',
    templates: [
      {
        id: 'php-errors',
        query: 'site:{keyword} "Notice: Undefined index"',
        description: 'Typical PHP undefined index notice messages.'
      },
      {
        id: 'stack-traces',
        query: 'site:{keyword} ("exception stack trace" OR "stack trace")',
        description: 'Pages showing stack traces.'
      },
      {
        id: 'sql-errors',
        query: 'site:{keyword} ("SQL syntax" OR "mysql_fetch" OR "mysqli_")',
        description: 'SQL error messages that may reveal database info.'
      },
      {
        id: 'debug-mode',
        query: 'site:{keyword} ("debug" OR "DEBUG=true")',
        description: 'Pages with debug mode enabled or debug references.'
      },
      {
        id: 'fatal-error',
        query: 'site:{keyword} "Fatal error"',
        description: 'Fatal error pages that expose system details.'
      }
    ]
  },
  {
    id: 'sensitive',
    label: 'Sensitive Information',
    description: 'Search for potentially sensitive exposed data.',
    templates: [
      {
        id: 'email-lists',
        query: 'site:{keyword} filetype:csv "email"',
        description: 'CSV files containing email addresses.'
      },
      {
        id: 'credentials',
        query: 'site:{keyword} ("username" AND "password") filetype:txt',
        description: 'Text files that may contain credentials.'
      },
      {
        id: 'private-keys',
        query: '"{keyword}" ("BEGIN RSA PRIVATE KEY" OR "BEGIN PRIVATE KEY")',
        description: 'Exposed private keys related to the keyword.'
      },
      {
        id: 'internal-docs',
        query: 'site:{keyword} ("confidential" OR "internal use only" OR "do not distribute")',
        description: 'Documents marked as confidential or internal.'
      }
    ]
  }
];
