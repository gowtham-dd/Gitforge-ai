import { FastifyInstance } from 'fastify';
import { generateMorningDigest } from '../services/morning-digest.js';
import { reviewPullRequest } from '../services/pr-reviewer.js';
import { sendSlackNotification } from '../services/slack-notifier.js';

export async function autonomyRoutes(server: FastifyInstance) {
  server.get('/api/v1/repos/:owner/:repo/digest', async (request, reply) => {
    const { owner, repo } = request.params as { owner: string; repo: string };
    const digest = await generateMorningDigest(owner, repo);
    return reply.send(digest);
  });

  server.post('/api/v1/repos/:owner/:repo/pulls/:pullNumber/review', async (request, reply) => {
    const { owner, repo, pullNumber } = request.params as { owner: string; repo: string; pullNumber: string };
    const num = parseInt(pullNumber, 10);
    const review = await reviewPullRequest(owner, repo, num);
    
    await sendSlackNotification({
      title: `AI Code Review Completed: PR #${num}`,
      message: `Verdict: ${review.verdict} for repository ${owner}/${repo}`,
      actionUrl: `https://github.com/${owner}/${repo}/pull/${num}`
    });

    return reply.send(review);
  });

  server.post('/api/v1/notify/slack', async (request, reply) => {
    const body = request.body as { title?: string; message?: string; actionUrl?: string };
    const sent = await sendSlackNotification({
      title: body.title || 'GitForge-AI Alert',
      message: body.message || 'System operation executed.',
      actionUrl: body.actionUrl
    });
    return reply.send({ success: sent });
  });
}
