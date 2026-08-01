import { FastifyInstance } from 'fastify';
import { Octokit } from '@octokit/rest';

export async function githubRoutes(server: FastifyInstance) {
  const getOctokit = () => {
    const token = process.env.GITHUB_TOKEN;
    if (!token || token.trim() === '' || token.includes('your_')) {
      throw new Error('GITHUB_TOKEN is missing or unconfigured in .env');
    }
    return new Octokit({ auth: token });
  };

  server.get('/api/v1/repos', async (request, reply) => {
    try {
      const octokit = getOctokit();
      const response = await octokit.repos.listForAuthenticatedUser({
        sort: 'updated',
        per_page: 30
      });
      const repos = response.data.map(repo => ({
        id: repo.id,
        name: repo.name,
        fullName: repo.full_name,
        private: repo.private,
        htmlUrl: repo.html_url,
        description: repo.description,
        stargazersCount: repo.stargazers_count,
        openIssuesCount: repo.open_issues_count,
        defaultBranch: repo.default_branch,
        updatedAt: repo.updated_at
      }));
      return reply.send(repos);
    } catch (error: any) {
      return reply.status(401).send({
        error: 'GitHub Authentication Error',
        message: error.message
      });
    }
  });

  server.get('/api/v1/repos/:owner/:repo/issues', async (request, reply) => {
    const { owner, repo } = request.params as { owner: string; repo: string };
    try {
      const octokit = getOctokit();
      const response = await octokit.issues.listForRepo({
        owner,
        repo,
        state: 'open',
        per_page: 30
      });
      const issues = response.data
        .filter(item => !item.pull_request)
        .map(issue => ({
          id: issue.id,
          number: issue.number,
          title: issue.title,
          state: issue.state,
          author: issue.user?.login,
          avatarUrl: issue.user?.avatar_url,
          comments: issue.comments,
          createdAt: issue.created_at,
          htmlUrl: issue.html_url
        }));
      return reply.send(issues);
    } catch (error: any) {
      return reply.status(401).send({
        error: 'GitHub Issues Error',
        message: error.message
      });
    }
  });

  server.get('/api/v1/repos/:owner/:repo/pulls', async (request, reply) => {
    const { owner, repo } = request.params as { owner: string; repo: string };
    try {
      const octokit = getOctokit();
      const response = await octokit.pulls.list({
        owner,
        repo,
        state: 'all',
        per_page: 30
      });
      const pulls = response.data.map(pr => ({
        id: pr.id,
        number: pr.number,
        title: pr.title,
        state: pr.state,
        author: pr.user?.login,
        avatarUrl: pr.user?.avatar_url,
        headBranch: pr.head.ref,
        baseBranch: pr.base.ref,
        createdAt: pr.created_at,
        htmlUrl: pr.html_url
      }));
      return reply.send(pulls);
    } catch (error: any) {
      return reply.status(401).send({
        error: 'GitHub Pull Requests Error',
        message: error.message
      });
    }
  });
}
