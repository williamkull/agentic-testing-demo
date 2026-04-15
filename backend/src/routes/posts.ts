import { Router } from 'express';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
import { PostSchema, CreatePostSchema, type Post } from '../models/post.js';
import { logger } from '../logger.js';

const router = Router();

const __dirname = dirname(fileURLToPath(import.meta.url));
const seedPath = resolve(__dirname, '../../data/seed.json');
const seedRaw = JSON.parse(readFileSync(seedPath, 'utf-8')) as unknown;
const seed: Post[] = PostSchema.array().parse(seedRaw);
const postsById = new Map<number, Post>(seed.map((p) => [p.id, p]));

let nextIdCounter = 101;
const nextId = (): number => nextIdCounter++;

router.get('/posts/:id', (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    logger.warn({ requestId: req.id, id: req.params.id }, 'posts.get invalid id');
    return res.status(400).json({ error: 'id must be a positive integer', requestId: req.id });
  }
  const post = postsById.get(id);
  if (!post) {
    logger.info({ requestId: req.id, id }, 'posts.get not found');
    return res.status(404).json({ error: `post ${id} not found`, requestId: req.id });
  }
  logger.info({ requestId: req.id, id }, 'posts.get ok');
  return res.status(200).json(post);
});

router.post('/posts', (req, res) => {
  const parsed = CreatePostSchema.safeParse(req.body);
  if (!parsed.success) {
    logger.warn(
      { requestId: req.id, issues: parsed.error.issues },
      'posts.post validation failed',
    );
    return res.status(400).json({
      error: 'invalid payload',
      issues: parsed.error.issues,
      requestId: req.id,
    });
  }
  const created: Post = { ...parsed.data, id: nextId() };
  postsById.set(created.id, created);
  logger.info({ requestId: req.id, id: created.id }, 'posts.post created');
  return res.status(201).json(created);
});

export default router;
