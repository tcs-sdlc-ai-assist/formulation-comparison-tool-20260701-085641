import sanitizeHtml from 'sanitize-html';

/**
 * Sanitizes user input to prevent XSS/injection attacks.
 * Removes all HTML tags and dangerous content.
 *
 * @param input - The user input string to sanitize.
 * @returns The sanitized string.
 */
export default function sanitizeInput(input: string): string {
  if (typeof input !== 'string') return '';
  // Remove all HTML tags and dangerous attributes
  return sanitizeHtml(input, {
    allowedTags: [],
    allowedAttributes: {},
    allowedSchemes: [],
    allowedSchemesByTag: {},
    disallowedTagsMode: 'discard',
    // Optionally, trim whitespace
    textFilter: (text) => text.trim(),
  });
}