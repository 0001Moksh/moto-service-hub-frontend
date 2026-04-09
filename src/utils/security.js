import DOMPurify from 'dompurify';

/**
 * Global application sanitization utility
 * Prevents XSS by rigorously stripping any unsafe executable strings
 * or hidden iframes/evals from inputs.
 */

export const sanitizeInput = (input) => {
  if (typeof input !== 'string') return input;
  
  // Standard DOMPurify config tailored against script injection
  return DOMPurify.sanitize(input, {
    ALLOWED_TAGS: [], // We expect absolute pure text in regular inputs, strips all tags
    ALLOWED_ATTR: [],
  });
};

/**
 * Use this specifically if you MUST dangerouslySetInnerHTML (e.g., Markdown renderer)
 */
export const sanitizeHtmlSafe = (htmlString) => {
  if (typeof htmlString !== 'string') return '';
  
  return DOMPurify.sanitize(htmlString, {
    USE_PROFILES: { html: true },
    ALLOWED_TAGS: ['b', 'i', 'em', 'strong', 'a', 'p', 'br', 'ul', 'ol', 'li', 'h1', 'h2', 'h3'],
    ALLOWED_ATTR: ['href', 'target', 'rel'],
  });
};
