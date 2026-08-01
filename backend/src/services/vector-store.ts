import { CodeChunk } from './code-chunker.js';

export interface IndexedRepo {
  owner: string;
  repo: string;
  indexedAt: string;
  chunksCount: number;
  chunks: CodeChunk[];
}

const memoryStore = new Map<string, IndexedRepo>();

export function storeRepoChunks(owner: string, repo: string, chunks: CodeChunk[]): IndexedRepo {
  const key = `${owner}/${repo}`;
  const indexed: IndexedRepo = {
    owner,
    repo,
    indexedAt: new Date().toISOString(),
    chunksCount: chunks.length,
    chunks
  };
  memoryStore.set(key, indexed);
  return indexed;
}

export function searchRepoChunks(owner: string, repo: string, query: string, topK: number = 5): CodeChunk[] {
  const key = `${owner}/${repo}`;
  const indexed = memoryStore.get(key);
  if (!indexed) return [];

  const lowerQuery = query.toLowerCase();
  const keywords = lowerQuery.split(/\s+/).filter(k => k.length > 2);

  const scored = indexed.chunks.map(chunk => {
    const contentLower = chunk.content.toLowerCase();
    const fileLower = chunk.filePath.toLowerCase();
    let score = 0;

    for (const keyword of keywords) {
      if (fileLower.includes(keyword)) score += 10;
      const occurrences = (contentLower.match(new RegExp(keyword, 'g')) || []).length;
      score += occurrences * 2;
    }

    return { chunk, score };
  });

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, topK).map(s => s.chunk);
}

export function getIndexedRepo(owner: string, repo: string): IndexedRepo | undefined {
  return memoryStore.get(`${owner}/${repo}`);
}
