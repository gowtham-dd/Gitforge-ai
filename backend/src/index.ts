import 'dotenv/config';
import Fastify from 'fastify';
import cors from '@fastify/cors';
import fastifyStatic from '@fastify/static';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { healthRoutes } from './routes/health.js';
import { authRoutes } from './routes/auth.js';
import { githubRoutes } from './routes/github.js';
import { qaRoutes } from './routes/qa.js';
import { agentRoutes } from './routes/agent.js';
import { autonomyRoutes } from './routes/autonomy.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const server = Fastify({
  logger: true
});

await server.register(cors, {
  origin: true,
  credentials: true
});

const frontendPath = path.resolve(__dirname, '../../frontend');
await server.register(fastifyStatic, {
  root: frontendPath,
  prefix: '/'
});

await server.register(healthRoutes);
await server.register(authRoutes);
await server.register(githubRoutes);
await server.register(qaRoutes);
await server.register(agentRoutes);
await server.register(autonomyRoutes);

const port = parseInt(process.env.PORT || '3000', 10);
const host = process.env.HOST || '0.0.0.0';

try {
  await server.listen({ port, host });
  console.log(`GitForge-AI server running on http://${host}:${port}`);
} catch (err) {
  server.log.error(err);
  process.exit(1);
}
