import { Router } from 'express';

const router = Router();

router.get('/health', (_req, res) => {
  res.json({
    status: 'ok',
    version: process.env.npm_package_version ?? '0.0.0',
    uptimeMs: Math.round(process.uptime() * 1000),
  });
});

export default router;
