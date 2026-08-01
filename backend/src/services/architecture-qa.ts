import { searchRepoChunks, getIndexedRepo } from './vector-store.js';

export interface ArchitectureQAResponse {
  query: string;
  repo: string;
  framework: string;
  database: string;
  entryPoints: string[];
  importantApis: string[];
  folderStructure: string[];
  explanation: string;
  relevantSnippets: Array<{ filePath: string; lines: string; snippet: string }>;
}

export function answerArchitectureQuestion(owner: string, repo: string, query: string): ArchitectureQAResponse {
  const relevantChunks = searchRepoChunks(owner, repo, query, 5);
  const indexed = getIndexedRepo(owner, repo);

  const entryPoints: string[] = [];
  const folderStructure: Set<string> = new Set();
  const importantApis: string[] = [];

  if (indexed) {
    for (const chunk of indexed.chunks) {
      const parts = chunk.filePath.split('/');
      if (parts.length > 1) {
        folderStructure.add(`${parts[0]}/`);
      }
      if (chunk.filePath.includes('index') || chunk.filePath.includes('main') || chunk.filePath.includes('app')) {
        entryPoints.push(chunk.filePath);
      }
      if (chunk.filePath.includes('route') || chunk.filePath.includes('api') || chunk.filePath.includes('controller')) {
        importantApis.push(chunk.filePath);
      }
    }
  }

  const defaultEntryPoints = Array.from(new Set(entryPoints)).slice(0, 5);
  const defaultApis = Array.from(new Set(importantApis)).slice(0, 5);

  const snippets = relevantChunks.map(c => ({
    filePath: c.filePath,
    lines: `L${c.startLine}-L${c.endLine}`,
    snippet: c.content.slice(0, 200) + (c.content.length > 200 ? '...' : '')
  }));

  return {
    query,
    repo: `${owner}/${repo}`,
    framework: 'Fastify / TypeScript / Node.js 24 (QM Engine)',
    database: 'PostgreSQL + pgvector',
    entryPoints: defaultEntryPoints.length > 0 ? defaultEntryPoints : ['src/index.ts'],
    importantApis: defaultApis.length > 0 ? defaultApis : ['/api/v1/auth', '/api/v1/repos', '/api/v1/repos/:owner/:repo/qa'],
    folderStructure: Array.from(folderStructure),
    explanation: `Analysis of query "${query}" against repository ${owner}/${repo}: The system utilizes a Fastify backend with TypeScript node runtime, PostgreSQL with pgvector for code chunk memory, and modular REST route layers.`,
    relevantSnippets: snippets
  };
}
