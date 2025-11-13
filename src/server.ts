import express from 'express';
import cors from 'cors';
import { router } from './routes/index.js';

import { logger, tracer, metrics } from './lib/observability/index.js';

const app = express();
const PORT = process.env.PORT || 4000;

// Observability: Correlation ID middleware - must come first
app.use((req, res, next) => {
  const correlationId = req.headers['x-correlation-id'] as string || `req_${Date.now()}_${Math.random().toString(36).substring(2)}`;
  req.correlationId = correlationId;
  res.setHeader('x-correlation-id', correlationId);
  next();
});

// Observability: Request logging middleware
app.use((req, res, next) => {
  const log = logger.child({
    correlation_id: req.correlationId,
    method: req.method,
    path: req.path,
  });

  const startTime = Date.now();
  const span = tracer.startSpan(`${req.method} ${req.path}`);

  log.info('request.started', {
    method: req.method,
    path: req.path,
    query: req.query,
    ip: req.ip,
  });

  // Capture response
  const originalSend = res.send;
  res.send = function(data: any) {
    const duration = Date.now() - startTime;

    log.info('request.completed', {
      status: res.statusCode,
      duration_ms: duration,
    });

    metrics.timer('http.request', duration, {
      method: req.method,
      path: req.path,
      status: res.statusCode.toString(),
    });

    tracer.setTag(span, 'http.status_code', res.statusCode);
    tracer.finishSpan(span);

    return originalSend.call(this, data);
  };

  next();
});

// Middleware
app.use(express.json());
app.use(cors());

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'validatestack', timestamp: new Date().toISOString() });
});

// Routes

app.use('/api', router);

// Observability: Error handling with structured logging
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  const log = logger.child({
    correlation_id: req.correlationId,
    method: req.method,
    path: req.path,
  });

  log.error('request.error', {
    error: err.message,
    stack: err.stack,
    status: err.status || 500,
  });

  metrics.counter('http.errors', 1, {
    method: req.method,
    path: req.path,
    error_type: err.name || 'Error',
  });

  res.status(err.status || 500).json({
    error: process.env.NODE_ENV === 'production' ? 'Internal server error' : err.message,
    correlation_id: req.correlationId,
  });
});

app.listen(PORT, () => {
  logger.info('server.started', { port: PORT, service: 'validatestack' });
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});

// Graceful shutdown
process.on('SIGTERM', () => {
  logger.info('server.shutdown', { signal: 'SIGTERM' });
  process.exit(0);
});

process.on('SIGINT', () => {
  logger.info('server.shutdown', { signal: 'SIGINT' });
  process.exit(0);
});

// Type augmentation for correlation ID
declare global {
  namespace Express {
    interface Request {
      correlationId: string;
    }
  }
}
