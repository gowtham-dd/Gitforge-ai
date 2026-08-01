import { FastifyInstance } from 'fastify';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chunkRepositoryFiles } from '../services/code-chunker.js';
import { storeRepoChunks, searchRepoChunks } from '../services/vector-store.js';
import { answerArchitectureQuestion } from '../services/architecture-qa.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export async function qaRoutes(server: FastifyInstance) {
  server.post('/api/v1/repos/:owner/:repo/index', async (request, reply) => {
    const { owner, repo } = request.params as { owner: string; repo: string };
    try {
      const rootDir = path.resolve(__dirname, '../../../');
      const chunks = await chunkRepositoryFiles(rootDir);
      const indexed = storeRepoChunks(owner, repo, chunks);
      return reply.send({
        message: 'Repository indexed successfully into vector memory',
        indexed
      });
    } catch (err: any) {
      return reply.status(500).send({
        error: 'Failed to index repository',
        details: err.message
      });
    }
  });

  server.get('/api/v1/repos/:owner/:repo/search', async (request, reply) => {
    const { owner, repo } = request.params as { owner: string; repo: string };
    const { q } = request.query as { q?: string };
    if (!q) {
      return reply.status(400).send({ error: 'Missing query parameter q' });
    }
    const results = searchRepoChunks(owner, repo, q, 5);
    return reply.send({ query: q, results });
  });

  server.post('/api/v1/repos/:owner/:repo/qa', async (request, reply) => {
    const { owner, repo } = request.params as { owner: string; repo: string };
    const body = request.body as { query?: string };
    const query = body?.query || 'Explain architecture and entry points';
    
    const rootDir = path.resolve(__dirname, '../../../');
    const chunks = await chunkRepositoryFiles(rootDir);
    storeRepoChunks(owner, repo, chunks);

    const answer = answerArchitectureQuestion(owner, repo, query);
    return reply.send(answer);
  });
}
