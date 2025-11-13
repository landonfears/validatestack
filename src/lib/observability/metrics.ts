/**
 * Metrics Collector
 *
 * Collects and reports performance metrics:
 * - Counters (increment only)
 * - Gauges (current value)
 * - Histograms (distribution of values)
 * - Timers (measure duration)
 */

export interface MetricEntry {
  type: 'counter' | 'gauge' | 'histogram' | 'timer';
  name: string;
  value: number;
  tags?: Record<string, string>;
  timestamp: number;
}

export class MetricsCollector {
  private metrics: MetricEntry[] = [];

  /**
   * Increment a counter
   */
  counter(name: string, value: number = 1, tags?: Record<string, string>): void {
    this.record({
      type: 'counter',
      name,
      value,
      tags,
      timestamp: Date.now(),
    });
  }

  /**
   * Set a gauge value
   */
  gauge(name: string, value: number, tags?: Record<string, string>): void {
    this.record({
      type: 'gauge',
      name,
      value,
      tags,
      timestamp: Date.now(),
    });
  }

  /**
   * Record a histogram value
   */
  histogram(name: string, value: number, tags?: Record<string, string>): void {
    this.record({
      type: 'histogram',
      name,
      value,
      tags,
      timestamp: Date.now(),
    });
  }

  /**
   * Record timer duration
   */
  timer(name: string, duration_ms: number, tags?: Record<string, string>): void {
    this.record({
      type: 'timer',
      name,
      value: duration_ms,
      tags,
      timestamp: Date.now(),
    });
  }

  /**
   * Time an async function
   */
  async time<T>(name: string, fn: () => Promise<T>, tags?: Record<string, string>): Promise<T> {
    const start = Date.now();
    try {
      const result = await fn();
      this.timer(name, Date.now() - start, tags);
      return result;
    } catch (error) {
      this.timer(name, Date.now() - start, { ...tags, error: 'true' });
      throw error;
    }
  }

  /**
   * Record a metric
   */
  private record(entry: MetricEntry): void {
    this.metrics.push(entry);

    // Log metric
    console.log(JSON.stringify({
      log_type: 'metric',
      ...entry,
    }));

    // Keep only last 1000 metrics in memory
    if (this.metrics.length > 1000) {
      this.metrics.shift();
    }
  }

  /**
   * Get all recorded metrics
   */
  getMetrics(): MetricEntry[] {
    return [...this.metrics];
  }

  /**
   * Clear all metrics
   */
  clear(): void {
    this.metrics = [];
  }
}

/**
 * Default metrics collector instance
 */
export const metrics = new MetricsCollector();
