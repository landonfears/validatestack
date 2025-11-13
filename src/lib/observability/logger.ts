/**
 * Structured Logger
 *
 * Provides structured logging with:
 * - Correlation IDs for request tracing
 * - Log levels (debug, info, warn, error)
 * - Context propagation
 * - JSON output for easy parsing
 */

export type LogLevel = 'debug' | 'info' | 'warn' | 'error';

export interface LogContext {
  [key: string]: any;
}

export interface LogEntry {
  timestamp: string;
  level: LogLevel;
  message: string;
  context?: LogContext;
  correlation_id?: string;
  action?: string;
  error?: any;
}

export class Logger {
  private context: LogContext = {};
  private correlationId?: string;

  constructor(context: LogContext = {}) {
    this.context = context;
  }

  /**
   * Create a child logger with additional context
   */
  child(additionalContext: LogContext): Logger {
    const childLogger = new Logger({
      ...this.context,
      ...additionalContext,
    });
    childLogger.correlationId = additionalContext.correlation_id || this.correlationId;
    return childLogger;
  }

  /**
   * Set correlation ID for this logger
   */
  setCorrelationId(id: string): void {
    this.correlationId = id;
  }

  /**
   * Log at debug level
   */
  debug(message: string, context?: LogContext): void {
    this.log('debug', message, context);
  }

  /**
   * Log at info level
   */
  info(message: string, context?: LogContext): void {
    this.log('info', message, context);
  }

  /**
   * Log at warn level
   */
  warn(message: string, context?: LogContext): void {
    this.log('warn', message, context);
  }

  /**
   * Log at error level
   */
  error(message: string, context?: LogContext): void {
    this.log('error', message, context);
  }

  /**
   * Log at specified level
   */
  private log(level: LogLevel, message: string, additionalContext?: LogContext): void {
    const entry: LogEntry = {
      timestamp: new Date().toISOString(),
      level,
      message,
      context: { ...this.context, ...additionalContext },
      correlation_id: this.correlationId,
      action: this.context.action,
    };

    // Output as JSON for easy parsing
    console.log(JSON.stringify(entry));
  }
}

/**
 * Create a root logger
 */
export function createLogger(context?: LogContext): Logger {
  return new Logger(context);
}

/**
 * Default logger instance
 */
export const logger = createLogger();
