/**
 * Request Tracer
 *
 * Provides request tracing with:
 * - Span creation and management
 * - Context propagation
 * - Timing information
 * - Parent-child relationships
 */

export interface SpanContext {
  trace_id: string;
  span_id: string;
  parent_span_id?: string;
}

export interface Span {
  context: SpanContext;
  operation: string;
  start_time: number;
  end_time?: number;
  duration_ms?: number;
  tags: Record<string, any>;
  logs: Array<{ timestamp: number; message: string; fields?: Record<string, any> }>;
}

export class Tracer {
  private activeSpans: Map<string, Span> = new Map();

  /**
   * Start a new span
   */
  startSpan(operation: string, parentContext?: SpanContext): Span {
    const span: Span = {
      context: {
        trace_id: parentContext?.trace_id || this.generateId(),
        span_id: this.generateId(),
        parent_span_id: parentContext?.span_id,
      },
      operation,
      start_time: Date.now(),
      tags: {},
      logs: [],
    };

    this.activeSpans.set(span.context.span_id, span);
    return span;
  }

  /**
   * Finish a span
   */
  finishSpan(span: Span): void {
    span.end_time = Date.now();
    span.duration_ms = span.end_time - span.start_time;

    // Log span completion
    console.log(JSON.stringify({
      type: 'span',
      ...span,
    }));

    this.activeSpans.delete(span.context.span_id);
  }

  /**
   * Add tag to span
   */
  setTag(span: Span, key: string, value: any): void {
    span.tags[key] = value;
  }

  /**
   * Add log entry to span
   */
  log(span: Span, message: string, fields?: Record<string, any>): void {
    span.logs.push({
      timestamp: Date.now(),
      message,
      fields,
    });
  }

  /**
   * Generate unique ID
   */
  private generateId(): string {
    return Math.random().toString(36).substring(2) + Date.now().toString(36);
  }
}

/**
 * Default tracer instance
 */
export const tracer = new Tracer();

/**
 * Helper to trace an async function
 */
export async function traced<T>(
  operation: string,
  fn: (span: Span) => Promise<T>,
  parentContext?: SpanContext
): Promise<T> {
  const span = tracer.startSpan(operation, parentContext);

  try {
    const result = await fn(span);
    tracer.finishSpan(span);
    return result;
  } catch (error) {
    tracer.setTag(span, 'error', true);
    tracer.log(span, 'Error occurred', { error: String(error) });
    tracer.finishSpan(span);
    throw error;
  }
}
