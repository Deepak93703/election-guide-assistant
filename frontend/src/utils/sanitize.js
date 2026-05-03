/**
 * Input sanitization utilities to prevent XSS
 */

/**
 * Sanitize string input by escaping dangerous HTML characters
 * @param {string} str
 * @returns {string}
 */
export function sanitizeInput(str) {
  if (typeof str !== 'string') return '';
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
    .replace(/\//g, '&#x2F;')
    .trim();
}

/**
 * Validate age input
 * @param {number|string} age
 * @returns {{ valid: boolean, error?: string }}
 */
export function validateAge(age) {
  const n = parseInt(age, 10);
  if (isNaN(n)) return { valid: false, error: 'Please enter a valid age' };
  if (n < 1) return { valid: false, error: 'Age must be greater than 0' };
  if (n > 120) return { valid: false, error: 'Please enter a realistic age' };
  return { valid: true };
}

/**
 * Validate chat message input
 * @param {string} message
 * @returns {{ valid: boolean, error?: string }}
 */
export function validateChatMessage(message) {
  if (!message || !message.trim()) {
    return { valid: false, error: 'Message cannot be empty' };
  }
  if (message.length > 500) {
    return { valid: false, error: 'Message is too long (max 500 characters)' };
  }
  return { valid: true };
}
