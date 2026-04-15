import express from 'express';
import pinoHttp from 'pino-http';
import { logger } from './logger.js';
import { requestId } from './middleware/requestId.js';
import { errorHandler } from './middleware/errorHandler.js';
import healthRouter from './routes/health.js';
import postsRouter from './routes/posts.js';

const app = express();
const port = Number(process.env.PORT ?? 4000);

app.use(express.json({ limit: '1mb' }));
app.use(requestId);
app.use(
  pinoHttp({
    logger,
    customProps: (req) => ({ requestId: (req as express.Request).id }),
    customLogLevel: (_req, res, err) => {
      if (err) return 'error';
      if (res.statusCode >= 500) return 'error';
      if (res.statusCode >= 400) return 'warn';
      return 'info';
    },
  }),
);

app.use('/api', healthRouter);
app.use('/api', postsRouter);

app.use(errorHandler);

app.listen(port, () => {
  logger.info({ port }, 'backend listening');
});
