/**
 * Template Resolution Utilities for DFUF Multi-Engine OSINT Platform
 * Handles placeholder replacement for dork templates with multi-field support.
 */

import type { KeywordContext } from '@/data/attackSurfacePresets';

/**
 * Resolves a template query by replacing all placeholders with their values.
 * 
 * @param template - The template string with placeholders like {keyword}, {fullName}, etc.
 * @param ctx - The KeywordContext containing all field values
 * @param mode - 'domain' uses raw keyword, 'keyword' wraps it in quotes
 * @returns The resolved query string with placeholders replaced
 */
export function resolveTemplateQuery(
  template: string,
  ctx: KeywordContext,
  mode: 'domain' | 'keyword'
): string {
  const baseKeyword = ctx.keyword?.trim() || '';
  const displayKeyword =
    mode === 'domain' ? baseKeyword : baseKeyword ? `"${baseKeyword}"` : '';

  // Build a map of placeholders → values (extended for multi-engine support)
  const placeholders: Record<string, string | undefined> = {
    '{keyword}': displayKeyword,
    '{domain}': baseKeyword, // Alias for {keyword}, always raw (no quotes)
    '{fullName}': ctx.fullName?.trim(),
    '{username}': ctx.username?.trim(),
    '{email}': ctx.email?.trim(),
    '{company}': ctx.company?.trim(),
    // New fields for multi-engine OSINT
    '{phone}': ctx.phone?.trim(),
    '{location}': ctx.location?.trim(),
    '{jobTitle}': ctx.jobTitle?.trim(),
    '{ipAddress}': ctx.ipAddress?.trim(),
    '{technology}': ctx.technology?.trim(),
    '{productName}': ctx.productName?.trim(),
    '{cveId}': ctx.cveId?.trim(),
    '{port}': ctx.port?.trim(),
  };

  let query = template;

  for (const [placeholder, value] of Object.entries(placeholders)) {
    if (value) {
      query = query.split(placeholder).join(value);
    } else {
      // If value is missing, remove the placeholder gracefully
      query = query.split(placeholder).join('');
    }
  }

  // Clean up extra whitespace and return
  return query.replace(/\s+/g, ' ').trim();
}

/**
 * Checks if a template query would produce a meaningful result with the given context.
 * A query is considered valid if it doesn't have empty required parts.
 * 
 * @param template - The template string to check
 * @param ctx - The KeywordContext containing all field values
 * @returns true if the template can produce a valid query
 */
export function isTemplateValid(
  template: string,
  ctx: KeywordContext
): boolean {
  // Check which placeholders the template uses
  const usesKeyword = template.includes('{keyword}');
  const usesDomain = template.includes('{domain}'); // Alias for keyword
  const usesFullName = template.includes('{fullName}');
  const usesUsername = template.includes('{username}');
  const usesEmail = template.includes('{email}');
  const usesCompany = template.includes('{company}');
  const usesPhone = template.includes('{phone}');
  const usesLocation = template.includes('{location}');
  const usesJobTitle = template.includes('{jobTitle}');
  const usesIpAddress = template.includes('{ipAddress}');
  const usesTechnology = template.includes('{technology}');
  const usesProductName = template.includes('{productName}');
  const usesCveId = template.includes('{cveId}');
  const usesPort = template.includes('{port}');

  // At least one used placeholder must have a value
  const hasKeyword = usesKeyword && ctx.keyword?.trim();
  const hasDomain = usesDomain && ctx.keyword?.trim(); // Domain uses keyword value
  const hasFullName = usesFullName && ctx.fullName?.trim();
  const hasUsername = usesUsername && ctx.username?.trim();
  const hasEmail = usesEmail && ctx.email?.trim();
  const hasCompany = usesCompany && ctx.company?.trim();
  const hasPhone = usesPhone && ctx.phone?.trim();
  const hasLocation = usesLocation && ctx.location?.trim();
  const hasJobTitle = usesJobTitle && ctx.jobTitle?.trim();
  const hasIpAddress = usesIpAddress && ctx.ipAddress?.trim();
  const hasTechnology = usesTechnology && ctx.technology?.trim();
  const hasProductName = usesProductName && ctx.productName?.trim();
  const hasCveId = usesCveId && ctx.cveId?.trim();
  const hasPort = usesPort && ctx.port?.trim();

  // If template uses no placeholders, it's always valid (static query)
  const usesAny = usesKeyword || usesDomain || usesFullName || usesUsername || usesEmail || 
                  usesCompany || usesPhone || usesLocation || usesJobTitle || 
                  usesIpAddress || usesTechnology || usesProductName || usesCveId || usesPort;
  
  if (!usesAny) {
    return true;
  }

  // Template is valid if at least one of its placeholders has a value
  return !!(hasKeyword || hasDomain || hasFullName || hasUsername || hasEmail || hasCompany ||
            hasPhone || hasLocation || hasJobTitle || hasIpAddress || hasTechnology ||
            hasProductName || hasCveId || hasPort);
}

/**
 * Gets a list of placeholders used in a template.
 * 
 * @param template - The template string to analyze
 * @returns Array of placeholder names without braces
 */
export function getTemplatePlaceholders(template: string): string[] {
  const placeholders: string[] = [];
  
  if (template.includes('{keyword}')) placeholders.push('keyword');
  if (template.includes('{domain}')) placeholders.push('domain'); // Alias for keyword
  if (template.includes('{fullName}')) placeholders.push('fullName');
  if (template.includes('{username}')) placeholders.push('username');
  if (template.includes('{email}')) placeholders.push('email');
  if (template.includes('{company}')) placeholders.push('company');
  if (template.includes('{phone}')) placeholders.push('phone');
  if (template.includes('{location}')) placeholders.push('location');
  if (template.includes('{jobTitle}')) placeholders.push('jobTitle');
  if (template.includes('{ipAddress}')) placeholders.push('ipAddress');
  if (template.includes('{technology}')) placeholders.push('technology');
  if (template.includes('{productName}')) placeholders.push('productName');
  if (template.includes('{cveId}')) placeholders.push('cveId');
  if (template.includes('{port}')) placeholders.push('port');
  
  return placeholders;
}

/**
 * Calculates the "specificity score" of a template based on how many
 * filled placeholders it uses. Higher score = more targeted/relevant.
 * 
 * @param template - The template string to analyze
 * @param ctx - The KeywordContext containing all field values
 * @returns Number of filled placeholders used by this template
 */
export function getFilledPlaceholderCount(
  template: string,
  ctx: KeywordContext
): number {
  let count = 0;
  
  if (template.includes('{keyword}') && ctx.keyword?.trim()) count++;
  if (template.includes('{domain}') && ctx.keyword?.trim()) count++; // Domain uses keyword
  if (template.includes('{fullName}') && ctx.fullName?.trim()) count++;
  if (template.includes('{username}') && ctx.username?.trim()) count++;
  if (template.includes('{email}') && ctx.email?.trim()) count++;
  if (template.includes('{company}') && ctx.company?.trim()) count++;
  if (template.includes('{phone}') && ctx.phone?.trim()) count++;
  if (template.includes('{location}') && ctx.location?.trim()) count++;
  if (template.includes('{jobTitle}') && ctx.jobTitle?.trim()) count++;
  if (template.includes('{ipAddress}') && ctx.ipAddress?.trim()) count++;
  if (template.includes('{technology}') && ctx.technology?.trim()) count++;
  if (template.includes('{productName}') && ctx.productName?.trim()) count++;
  if (template.includes('{cveId}') && ctx.cveId?.trim()) count++;
  if (template.includes('{port}') && ctx.port?.trim()) count++;
  
  return count;
}

/**
 * Checks if all placeholders in a template have values in the context.
 * This is stricter than isTemplateValid - requires ALL placeholders to be filled.
 * 
 * @param template - The template string to check
 * @param ctx - The KeywordContext containing all field values
 * @returns true if all placeholders have values
 */
export function hasAllPlaceholdersFilled(
  template: string,
  ctx: KeywordContext
): boolean {
  const usesKeyword = template.includes('{keyword}');
  const usesDomain = template.includes('{domain}'); // Alias for keyword
  const usesFullName = template.includes('{fullName}');
  const usesUsername = template.includes('{username}');
  const usesEmail = template.includes('{email}');
  const usesCompany = template.includes('{company}');
  const usesPhone = template.includes('{phone}');
  const usesLocation = template.includes('{location}');
  const usesJobTitle = template.includes('{jobTitle}');
  const usesIpAddress = template.includes('{ipAddress}');
  const usesTechnology = template.includes('{technology}');
  const usesProductName = template.includes('{productName}');
  const usesCveId = template.includes('{cveId}');
  const usesPort = template.includes('{port}');

  if (usesKeyword && !ctx.keyword?.trim()) return false;
  if (usesDomain && !ctx.keyword?.trim()) return false; // Domain uses keyword value
  if (usesFullName && !ctx.fullName?.trim()) return false;
  if (usesUsername && !ctx.username?.trim()) return false;
  if (usesEmail && !ctx.email?.trim()) return false;
  if (usesCompany && !ctx.company?.trim()) return false;
  if (usesPhone && !ctx.phone?.trim()) return false;
  if (usesLocation && !ctx.location?.trim()) return false;
  if (usesJobTitle && !ctx.jobTitle?.trim()) return false;
  if (usesIpAddress && !ctx.ipAddress?.trim()) return false;
  if (usesTechnology && !ctx.technology?.trim()) return false;
  if (usesProductName && !ctx.productName?.trim()) return false;
  if (usesCveId && !ctx.cveId?.trim()) return false;
  if (usesPort && !ctx.port?.trim()) return false;

  return true;
}
