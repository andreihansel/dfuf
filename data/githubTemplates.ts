/**
 * GitHub Search Templates for DFUF Multi-Engine OSINT Platform
 * Comprehensive collection of GitHub search patterns for security research
 */

import type { SearchEngineId } from './searchEngines';

export interface GitHubTemplate {
  id: string;
  query: string;
  description: string;
  engine: SearchEngineId;
}

export interface GitHubCategory {
  id: string;
  label: string;
  description: string;
  icon: string;
  engine: SearchEngineId;
  templates: GitHubTemplate[];
}

export const GITHUB_CATEGORIES: GitHubCategory[] = [
  // ============================================
  // CATEGORY 1: API Keys & Secrets
  // ============================================
  {
    id: 'github-api-keys',
    label: 'API Keys & Secrets',
    description: 'Find exposed API keys, tokens, and secrets in code',
    icon: '🔑',
    engine: 'github',
    templates: [
      { id: 'gh-api-1', query: '"{company}" api_key', description: 'API keys', engine: 'github' },
      { id: 'gh-api-2', query: '"{company}" apikey', description: 'API keys (alt)', engine: 'github' },
      { id: 'gh-api-3', query: '"{company}" secret_key', description: 'Secret keys', engine: 'github' },
      { id: 'gh-api-4', query: '"{company}" access_token', description: 'Access tokens', engine: 'github' },
      { id: 'gh-api-5', query: '"{company}" auth_token', description: 'Auth tokens', engine: 'github' },
      { id: 'gh-api-6', query: '"{company}" client_secret', description: 'Client secrets', engine: 'github' },
      { id: 'gh-api-7', query: '"{company}" bearer', description: 'Bearer tokens', engine: 'github' },
      { id: 'gh-api-8', query: '"{keyword}" AKIA', description: 'AWS Access Key IDs', engine: 'github' },
      { id: 'gh-api-9', query: '"{company}" aws_secret_access_key', description: 'AWS Secret Keys', engine: 'github' },
      { id: 'gh-api-10', query: '"{company}" GOOGLE_API_KEY', description: 'Google API keys', engine: 'github' },
      { id: 'gh-api-11', query: '"{company}" slack_token OR slack_webhook', description: 'Slack tokens', engine: 'github' },
      { id: 'gh-api-12', query: '"{company}" stripe_key OR stripe_secret', description: 'Stripe keys', engine: 'github' },
      { id: 'gh-api-13', query: '"{company}" twilio_sid OR twilio_token', description: 'Twilio credentials', engine: 'github' },
      { id: 'gh-api-14', query: '"{company}" sendgrid_api_key', description: 'SendGrid API keys', engine: 'github' },
      { id: 'gh-api-15', query: '"{company}" mailgun_api_key', description: 'Mailgun API keys', engine: 'github' },
    ],
  },

  // ============================================
  // CATEGORY 2: Database Credentials
  // ============================================
  {
    id: 'github-db-creds',
    label: 'Database Credentials',
    description: 'Find exposed database connection strings and credentials',
    icon: '🗄️',
    engine: 'github',
    templates: [
      { id: 'gh-db-1', query: '"{company}" password', description: 'Password mentions', engine: 'github' },
      { id: 'gh-db-2', query: '"{company}" mysql_password', description: 'MySQL passwords', engine: 'github' },
      { id: 'gh-db-3', query: '"{company}" db_password', description: 'DB passwords', engine: 'github' },
      { id: 'gh-db-4', query: '"{company}" database_url', description: 'Database URLs', engine: 'github' },
      { id: 'gh-db-5', query: '"{company}" connection_string', description: 'Connection strings', engine: 'github' },
      { id: 'gh-db-6', query: '"{company}" mongodb+srv://', description: 'MongoDB connection strings', engine: 'github' },
      { id: 'gh-db-7', query: '"{company}" postgres://', description: 'PostgreSQL connection strings', engine: 'github' },
      { id: 'gh-db-8', query: '"{company}" mysql://', description: 'MySQL connection strings', engine: 'github' },
      { id: 'gh-db-9', query: '"{company}" redis://', description: 'Redis connection strings', engine: 'github' },
      { id: 'gh-db-10', query: '"{company}" sqlalchemy', description: 'SQLAlchemy connections', engine: 'github' },
      { id: 'gh-db-11', query: '"{company}" jdbc:', description: 'JDBC connections', engine: 'github' },
      { id: 'gh-db-12', query: '"{company}" DB_HOST DB_USER', description: 'Database env vars', engine: 'github' },
    ],
  },

  // ============================================
  // CATEGORY 3: Private Keys & Certificates
  // ============================================
  {
    id: 'github-private-keys',
    label: 'Private Keys',
    description: 'Find exposed private keys, certificates, and secrets',
    icon: '🔐',
    engine: 'github',
    templates: [
      { id: 'gh-pk-1', query: '"{company}" BEGIN RSA PRIVATE KEY', description: 'RSA private keys', engine: 'github' },
      { id: 'gh-pk-2', query: '"{company}" BEGIN DSA PRIVATE KEY', description: 'DSA private keys', engine: 'github' },
      { id: 'gh-pk-3', query: '"{company}" BEGIN EC PRIVATE KEY', description: 'EC private keys', engine: 'github' },
      { id: 'gh-pk-4', query: '"{company}" BEGIN OPENSSH PRIVATE KEY', description: 'OpenSSH private keys', engine: 'github' },
      { id: 'gh-pk-5', query: '"{company}" BEGIN PGP PRIVATE KEY', description: 'PGP private keys', engine: 'github' },
      { id: 'gh-pk-6', query: '"{company}" BEGIN PRIVATE KEY', description: 'Generic private keys', engine: 'github' },
      { id: 'gh-pk-7', query: '"{keyword}" id_rsa', description: 'SSH key files', engine: 'github' },
      { id: 'gh-pk-8', query: '"{keyword}" id_ed25519', description: 'Ed25519 SSH keys', engine: 'github' },
      { id: 'gh-pk-9', query: '"{company}" .pem', description: 'PEM certificate files', engine: 'github' },
      { id: 'gh-pk-10', query: '"{company}" .p12 OR .pfx', description: 'PKCS#12 certificates', engine: 'github' },
      { id: 'gh-pk-11', query: '"{company}" ssh-rsa AAAA', description: 'SSH public keys in code', engine: 'github' },
      { id: 'gh-pk-12', query: '"{company}" putty-user-key', description: 'PuTTY private keys', engine: 'github' },
    ],
  },

  // ============================================
  // CATEGORY 4: Configuration Files
  // ============================================
  {
    id: 'github-config',
    label: 'Configuration Files',
    description: 'Find exposed config files with sensitive data',
    icon: '⚙️',
    engine: 'github',
    templates: [
      { id: 'gh-cfg-1', query: '"{company}" filename:.env', description: '.env files', engine: 'github' },
      { id: 'gh-cfg-2', query: '"{company}" filename:.env.local', description: '.env.local files', engine: 'github' },
      { id: 'gh-cfg-3', query: '"{company}" filename:.env.production', description: '.env.production files', engine: 'github' },
      { id: 'gh-cfg-4', query: '"{company}" filename:config.json', description: 'config.json files', engine: 'github' },
      { id: 'gh-cfg-5', query: '"{company}" filename:settings.py', description: 'Django settings', engine: 'github' },
      { id: 'gh-cfg-6', query: '"{company}" filename:wp-config.php', description: 'WordPress config', engine: 'github' },
      { id: 'gh-cfg-7', query: '"{company}" filename:configuration.php', description: 'Joomla config', engine: 'github' },
      { id: 'gh-cfg-8', query: '"{company}" filename:database.yml', description: 'Rails database config', engine: 'github' },
      { id: 'gh-cfg-9', query: '"{company}" filename:application.properties', description: 'Java Spring config', engine: 'github' },
      { id: 'gh-cfg-10', query: '"{company}" filename:appsettings.json', description: '.NET app settings', engine: 'github' },
      { id: 'gh-cfg-11', query: '"{company}" filename:secrets.yml', description: 'Secrets YAML files', engine: 'github' },
      { id: 'gh-cfg-12', query: '"{company}" filename:credentials.json', description: 'Credentials JSON', engine: 'github' },
      { id: 'gh-cfg-13', query: '"{company}" filename:.htpasswd', description: 'htpasswd files', engine: 'github' },
      { id: 'gh-cfg-14', query: '"{company}" filename:docker-compose.yml', description: 'Docker Compose files', engine: 'github' },
    ],
  },

  // ============================================
  // CATEGORY 5: Cloud Credentials
  // ============================================
  {
    id: 'github-cloud',
    label: 'Cloud Credentials',
    description: 'Find exposed cloud service credentials',
    icon: '☁️',
    engine: 'github',
    templates: [
      { id: 'gh-cloud-1', query: '"{company}" filename:credentials aws_access_key_id', description: 'AWS credentials file', engine: 'github' },
      { id: 'gh-cloud-2', query: '"{company}" AWS_ACCESS_KEY_ID', description: 'AWS access key env', engine: 'github' },
      { id: 'gh-cloud-3', query: '"{company}" AWS_SECRET_ACCESS_KEY', description: 'AWS secret key env', engine: 'github' },
      { id: 'gh-cloud-4', query: '"{company}" AZURE_CLIENT_SECRET', description: 'Azure client secrets', engine: 'github' },
      { id: 'gh-cloud-5', query: '"{company}" AZURE_STORAGE_KEY', description: 'Azure storage keys', engine: 'github' },
      { id: 'gh-cloud-6', query: '"{company}" GCP_SERVICE_ACCOUNT', description: 'GCP service accounts', engine: 'github' },
      { id: 'gh-cloud-7', query: '"{company}" filename:gcloud-service-key.json', description: 'GCloud service keys', engine: 'github' },
      { id: 'gh-cloud-8', query: '"{company}" DIGITALOCEAN_ACCESS_TOKEN', description: 'DigitalOcean tokens', engine: 'github' },
      { id: 'gh-cloud-9', query: '"{company}" HEROKU_API_KEY', description: 'Heroku API keys', engine: 'github' },
      { id: 'gh-cloud-10', query: '"{company}" firebase', description: 'Firebase credentials', engine: 'github' },
      { id: 'gh-cloud-11', query: '"{company}" filename:terraform.tfvars', description: 'Terraform variables', engine: 'github' },
      { id: 'gh-cloud-12', query: '"{company}" cloudflare_api_key', description: 'Cloudflare API keys', engine: 'github' },
    ],
  },

  // ============================================
  // CATEGORY 6: OAuth & JWT
  // ============================================
  {
    id: 'github-oauth-jwt',
    label: 'OAuth & JWT',
    description: 'Find exposed OAuth secrets and JWT tokens',
    icon: '🎟️',
    engine: 'github',
    templates: [
      { id: 'gh-oauth-1', query: '"{company}" oauth_token', description: 'OAuth tokens', engine: 'github' },
      { id: 'gh-oauth-2', query: '"{company}" oauth_secret', description: 'OAuth secrets', engine: 'github' },
      { id: 'gh-oauth-3', query: '"{company}" client_id client_secret', description: 'OAuth client credentials', engine: 'github' },
      { id: 'gh-oauth-4', query: '"{company}" JWT_SECRET', description: 'JWT secrets', engine: 'github' },
      { id: 'gh-oauth-5', query: '"{company}" jwt_token', description: 'JWT tokens', engine: 'github' },
      { id: 'gh-oauth-6', query: '"{company}" eyJ', description: 'JWT token patterns', engine: 'github' },
      { id: 'gh-oauth-7', query: '"{company}" GITHUB_TOKEN', description: 'GitHub tokens', engine: 'github' },
      { id: 'gh-oauth-8', query: '"{company}" ghp_', description: 'GitHub personal access tokens', engine: 'github' },
      { id: 'gh-oauth-9', query: '"{company}" gho_', description: 'GitHub OAuth tokens', engine: 'github' },
      { id: 'gh-oauth-10', query: '"{company}" refresh_token', description: 'Refresh tokens', engine: 'github' },
      { id: 'gh-oauth-11', query: '"{company}" OAUTH2_CLIENT_ID', description: 'OAuth2 client IDs', engine: 'github' },
      { id: 'gh-oauth-12', query: '"{company}" SESSION_SECRET', description: 'Session secrets', engine: 'github' },
    ],
  },

  // ============================================
  // CATEGORY 7: Internal Code & Docs
  // ============================================
  {
    id: 'github-internal',
    label: 'Internal Code',
    description: 'Find internal repositories, code, and documentation',
    icon: '📦',
    engine: 'github',
    templates: [
      { id: 'gh-int-1', query: 'org:{company}', description: 'Organization repos', engine: 'github' },
      { id: 'gh-int-2', query: '"{company}" internal', description: 'Internal mentions', engine: 'github' },
      { id: 'gh-int-3', query: '"{company}" proprietary', description: 'Proprietary code', engine: 'github' },
      { id: 'gh-int-4', query: '"{company}" confidential', description: 'Confidential docs', engine: 'github' },
      { id: 'gh-int-5', query: '"{company}" private', description: 'Private mentions', engine: 'github' },
      { id: 'gh-int-6', query: '"{company}" NOT FOR DISTRIBUTION', description: 'Restricted distribution', engine: 'github' },
      { id: 'gh-int-7', query: '"{company}" TODO FIXME', description: 'Code TODOs and FIXMEs', engine: 'github' },
      { id: 'gh-int-8', query: '"{company}" staging OR dev environment', description: 'Staging/dev environments', engine: 'github' },
      { id: 'gh-int-9', query: '"{company}" localhost', description: 'Localhost references', engine: 'github' },
      { id: 'gh-int-10', query: '"{company}" 192.168 OR 10.0 OR 172.16', description: 'Internal IP references', engine: 'github' },
      { id: 'gh-int-11', query: '"{company}" filename:README.md', description: 'README files', engine: 'github' },
      { id: 'gh-int-12', query: '"{company}" .corp OR .internal OR .local', description: 'Internal domain references', engine: 'github' },
    ],
  },

  // ============================================
  // CATEGORY 8: Email & User Data
  // ============================================
  {
    id: 'github-email-users',
    label: 'Email & Users',
    description: 'Find exposed email addresses and user information',
    icon: '📧',
    engine: 'github',
    templates: [
      { id: 'gh-email-1', query: '"{email}"', description: 'Exact email search', engine: 'github' },
      { id: 'gh-email-2', query: '"{company}" @{company}.com', description: 'Company email domain', engine: 'github' },
      { id: 'gh-email-3', query: '"{fullName}" email', description: 'Person email search', engine: 'github' },
      { id: 'gh-email-4', query: '"{username}" email', description: 'Username email search', engine: 'github' },
      { id: 'gh-email-5', query: '"{company}" admin@ OR root@', description: 'Admin email patterns', engine: 'github' },
      { id: 'gh-email-6', query: '"{company}" user_email OR email_address', description: 'User email fields', engine: 'github' },
      { id: 'gh-email-7', query: '"{company}" mailto:', description: 'Mailto links', engine: 'github' },
      { id: 'gh-email-8', query: '"{company}" SMTP_USER OR SMTP_PASSWORD', description: 'SMTP credentials', engine: 'github' },
      { id: 'gh-email-9', query: '"{company}" EMAIL_HOST_PASSWORD', description: 'Email host passwords', engine: 'github' },
      { id: 'gh-email-10', query: '"{company}" contacts.json OR users.json', description: 'User data files', engine: 'github' },
    ],
  },

  // ============================================
  // CATEGORY 9: Infrastructure & DevOps
  // ============================================
  {
    id: 'github-devops',
    label: 'Infrastructure',
    description: 'Find exposed infrastructure code and DevOps configs',
    icon: '🔧',
    engine: 'github',
    templates: [
      { id: 'gh-dev-1', query: '"{company}" filename:Dockerfile', description: 'Dockerfiles', engine: 'github' },
      { id: 'gh-dev-2', query: '"{company}" filename:docker-compose.yml', description: 'Docker Compose', engine: 'github' },
      { id: 'gh-dev-3', query: '"{company}" filename:Jenkinsfile', description: 'Jenkinsfiles', engine: 'github' },
      { id: 'gh-dev-4', query: '"{company}" filename:.gitlab-ci.yml', description: 'GitLab CI configs', engine: 'github' },
      { id: 'gh-dev-5', query: '"{company}" filename:.github/workflows', description: 'GitHub Actions', engine: 'github' },
      { id: 'gh-dev-6', query: '"{company}" filename:ansible', description: 'Ansible configs', engine: 'github' },
      { id: 'gh-dev-7', query: '"{company}" filename:terraform', description: 'Terraform configs', engine: 'github' },
      { id: 'gh-dev-8', query: '"{company}" filename:kubernetes', description: 'Kubernetes configs', engine: 'github' },
      { id: 'gh-dev-9', query: '"{company}" filename:helm', description: 'Helm charts', engine: 'github' },
      { id: 'gh-dev-10', query: '"{company}" filename:vagrant', description: 'Vagrant configs', engine: 'github' },
      { id: 'gh-dev-11', query: '"{company}" CI_CD_TOKEN OR DEPLOY_KEY', description: 'CI/CD tokens', engine: 'github' },
      { id: 'gh-dev-12', query: '"{company}" SSH_PRIVATE_KEY OR DEPLOY_SSH', description: 'Deploy SSH keys', engine: 'github' },
    ],
  },

  // ============================================
  // CATEGORY 10: Backup & Logs
  // ============================================
  {
    id: 'github-backup-logs',
    label: 'Backups & Logs',
    description: 'Find exposed backup files and log data',
    icon: '💾',
    engine: 'github',
    templates: [
      { id: 'gh-bak-1', query: '"{company}" filename:.sql', description: 'SQL dump files', engine: 'github' },
      { id: 'gh-bak-2', query: '"{company}" filename:backup', description: 'Backup files', engine: 'github' },
      { id: 'gh-bak-3', query: '"{company}" filename:dump', description: 'Dump files', engine: 'github' },
      { id: 'gh-bak-4', query: '"{company}" filename:.log', description: 'Log files', engine: 'github' },
      { id: 'gh-bak-5', query: '"{company}" filename:access.log', description: 'Access logs', engine: 'github' },
      { id: 'gh-bak-6', query: '"{company}" filename:error.log', description: 'Error logs', engine: 'github' },
      { id: 'gh-bak-7', query: '"{company}" filename:debug.log', description: 'Debug logs', engine: 'github' },
      { id: 'gh-bak-8', query: '"{company}" filename:.bak', description: '.bak files', engine: 'github' },
      { id: 'gh-bak-9', query: '"{company}" filename:.old', description: '.old files', engine: 'github' },
      { id: 'gh-bak-10', query: '"{company}" filename:history', description: 'History files', engine: 'github' },
    ],
  },
];

// Export all templates flattened
export const ALL_GITHUB_TEMPLATES = GITHUB_CATEGORIES.flatMap(cat => cat.templates);
