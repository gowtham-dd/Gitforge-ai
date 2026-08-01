import { FastifyInstance } from 'fastify';
import { analyzeIssueRequirement } from '../services/issue-analyzer.js';
import { generateAutonomousFix } from '../services/code-solver.js';
import { runVerificationTests } from '../services/test-runner.js';
import { createGitHubPullRequest } from '../services/pr-creator.js';

export async function agentRoutes(server: FastifyInstance) {
  server.post('/api/v1/repos/:owner/:repo/issues/:issueNumber/fix', async (request, reply) => {
    const { owner, repo, issueNumber } = request.params as { owner: string; repo: string; issueNumber: string };
    const num = parseInt(issueNumber, 10);
    const body = request.body as { title?: string; description?: string };
    const title = body?.title || `Bug fix for issue #${num}`;
    const description = body?.description || 'Auto-fix requested from GitForge-AI agent.';

    try {
      const context = await analyzeIssueRequirement(owner, repo, num, title, description);
      const fix = await generateAutonomousFix(context);
      const testResult = await runVerificationTests();
      const pr = await createGitHubPullRequest(owner, repo, fix);

      return reply.send({
        status: 'success',
        message: `Successfully executed autonomous fix for issue #${num}`,
        issue: { number: num, title },
        context,
        fix,
        testResult,
        pullRequest: pr
      });
    } catch (err: any) {
      return reply.status(500).send({
        error: 'Failed to execute autonomous fix',
        details: err.message
      });
    }
  });
}
