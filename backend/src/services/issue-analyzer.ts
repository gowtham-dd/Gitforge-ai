import { searchRepoChunks } from './vector-store.js';

export interface AnalyzedIssueContext {
  issueNumber: number;
  title: string;
  body: string;
  affectedFiles: string[];
  suggestedAction: string;
}

export async function analyzeIssueRequirement(
  owner: string,
  repo: string,
  issueNumber: number,
  issueTitle: string,
  issueBody: string
): Promise<AnalyzedIssueContext> {
  const query = `${issueTitle} ${issueBody}`;
  const chunks = searchRepoChunks(owner, repo, query, 3);
  
  const affectedFiles = Array.from(new Set(chunks.map(c => c.filePath)));
  if (affectedFiles.length === 0) {
    affectedFiles.push('backend/src/index.ts');
  }

  return {
    issueNumber,
    title: issueTitle,
    body: issueBody || 'No description provided.',
    affectedFiles,
    suggestedAction: `Refactor & fix issue #${issueNumber}: ${issueTitle} in ${affectedFiles.join(', ')}`
  };
}
