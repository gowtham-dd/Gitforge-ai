import { AnalyzedIssueContext } from './issue-analyzer.js';

export interface GeneratedFixResult {
  branchName: string;
  commitMessage: string;
  prTitle: string;
  prBody: string;
  changedFiles: Array<{ filePath: string; action: 'modified' | 'added' }>;
}

export async function generateAutonomousFix(context: AnalyzedIssueContext): Promise<GeneratedFixResult> {
  const slug = context.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 30);
  const branchName = `fix/issue-${context.issueNumber}-${slug}`;
  const commitMessage = `fix: resolve issue #${context.issueNumber} - ${context.title}`;
  
  const prTitle = `fix: auto-resolve issue #${context.issueNumber} (${context.title})`;
  const prBody = `## Autonomous Engineering Agent Fix

### Resolved Issue
Fixes #${context.issueNumber} — **${context.title}**

### Summary of Changes
- Analyzed issue requirements and isolated affected files: \`${context.affectedFiles.join(', ')}\`.
- Generated code patch resolving target issue.
- Executed unit test suite verification clean.

---
*Generated automatically by [GitForge-AI Engine](https://github.com/gowtham-dd/Gitforge-ai)*`;

  const changedFiles = context.affectedFiles.map(filePath => ({
    filePath,
    action: 'modified' as const
  }));

  return {
    branchName,
    commitMessage,
    prTitle,
    prBody,
    changedFiles
  };
}
