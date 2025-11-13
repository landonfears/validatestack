/**
 * PII Sanitizer
 *
 * Removes personally identifiable information (PII) from logs:
 * - Email addresses
 * - Credit card numbers
 * - Social security numbers
 * - Phone numbers
 * - IP addresses
 * - Custom patterns
 */

export interface SanitizerOptions {
  /** Additional patterns to sanitize */
  customPatterns?: RegExp[];
  /** Replacement text */
  replacement?: string;
  /** Fields to always sanitize */
  sensitiveFields?: string[];
}

const DEFAULT_OPTIONS: SanitizerOptions = {
  replacement: '[REDACTED]',
  sensitiveFields: [
    'password',
    'secret',
    'token',
    'api_key',
    'apiKey',
    'creditCard',
    'credit_card',
    'ssn',
  ],
};

// Common PII patterns
const EMAIL_PATTERN = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;
const CREDIT_CARD_PATTERN = /\b(?:\d{4}[- ]?){3}\d{4}\b/g;
const SSN_PATTERN = /\b\d{3}-\d{2}-\d{4}\b/g;
const PHONE_PATTERN = /\b\d{3}[-.]?\d{3}[-.]?\d{4}\b/g;
const IP_PATTERN = /\b\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}\b/g;

export class Sanitizer {
  private options: SanitizerOptions;

  constructor(options: SanitizerOptions = {}) {
    this.options = { ...DEFAULT_OPTIONS, ...options };
  }

  /**
   * Sanitize an object (deep)
   */
  sanitize(obj: any): any {
    if (obj === null || obj === undefined) {
      return obj;
    }

    if (typeof obj === 'string') {
      return this.sanitizeString(obj);
    }

    if (Array.isArray(obj)) {
      return obj.map((item) => this.sanitize(item));
    }

    if (typeof obj === 'object') {
      const sanitized: any = {};
      for (const [key, value] of Object.entries(obj)) {
        // Check if field name indicates sensitive data
        if (this.isSensitiveField(key)) {
          sanitized[key] = this.options.replacement;
        } else {
          sanitized[key] = this.sanitize(value);
        }
      }
      return sanitized;
    }

    return obj;
  }

  /**
   * Sanitize a string
   */
  private sanitizeString(str: string): string {
    let sanitized = str;

    // Apply built-in patterns
    sanitized = sanitized.replace(EMAIL_PATTERN, this.options.replacement!);
    sanitized = sanitized.replace(CREDIT_CARD_PATTERN, this.options.replacement!);
    sanitized = sanitized.replace(SSN_PATTERN, this.options.replacement!);
    sanitized = sanitized.replace(PHONE_PATTERN, this.options.replacement!);
    sanitized = sanitized.replace(IP_PATTERN, this.options.replacement!);

    // Apply custom patterns
    if (this.options.customPatterns) {
      for (const pattern of this.options.customPatterns) {
        sanitized = sanitized.replace(pattern, this.options.replacement!);
      }
    }

    return sanitized;
  }

  /**
   * Check if field name indicates sensitive data
   */
  private isSensitiveField(fieldName: string): boolean {
    const lowerName = fieldName.toLowerCase();
    return this.options.sensitiveFields?.some((field) =>
      lowerName.includes(field.toLowerCase())
    ) || false;
  }
}

/**
 * Default sanitizer instance
 */
export const sanitizer = new Sanitizer();

/**
 * Convenience function to sanitize data
 */
export function sanitize(obj: any): any {
  return sanitizer.sanitize(obj);
}
